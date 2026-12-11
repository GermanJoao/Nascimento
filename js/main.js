// Ponto de entrada: cria o jogo Phaser e conecta interface, áudio e estado.
import { pegar } from './ui/dom.js';
import { BootScene } from './scenes/BootScene.js';
import { TitleScene } from './scenes/TitleScene.js';
import { RoomScene } from './scenes/RoomScene.js';
import { AudioManager } from './systems/audio.js';
import { GameState } from './systems/state.js';
import { UI } from './ui/ui.js';
import { DOCS, DOC_TITLES } from './data/story.js';
import { ROOMS } from './data/rooms.js';
import { pularPara, CAPITULOS } from './data/capitulos.js';
import { services } from './services.js';
import { setupTouch, isTouchDevice } from './ui/touch.js';
import { TEXTOS_INTERFACE as TI } from './data/textos.js';

// Textos do HTML (index.html) que têm data-texto="caminho" vêm de textos.js
const textoEm = (caminho) => caminho.split('.').reduce((o, k) => o?.[k], TI);
for (const el of document.querySelectorAll('[data-texto]')) {
  const t = textoEm(el.dataset.texto);
  if (typeof t === 'string') el.textContent = t;
}
for (const el of document.querySelectorAll('[data-texto-html]')) {
  const t = textoEm(el.dataset.textoHtml);
  if (typeof t === 'string') el.innerHTML = t;
}

if (!window.Phaser) {
  pegar('loading-text').textContent = TI.erroPhaser;
  throw new Error('Phaser ausente');
}

const audio = new AudioManager();
const settings = GameState.loadSettings();
audio.setVolume(settings.volume);
const ui = new UI(audio);
ui.setVolumeSlider(settings.volume);
const state = new GameState();

// ?renderer=canvas força o renderizador Canvas (útil em máquinas sem WebGL)
// Modo leve (botão na tela inicial, fica salvo): sem efeitos decorativos e limitado a 30 FPS.
// ?leve=1 / ?leve=0 no endereço força ligado/desligado, ignorando o que está salvo.
// ?debug=1 (ou F3 durante o jogo) mostra FPS e a placa de vídeo usada
const params = new URLSearchParams(location.search);
// MODO TESTE: ?cap= e os atalhos do console (window.__apocrifo, __irParaCapitulo)
// só existem rodando no próprio computador (localhost) ou com ?teste=1 no
// endereço (as páginas tools/testar_*.html já abrem o jogo assim). No itch e
// no GitHub Pages, sem ?teste=1, o jogador não pula capítulo nem mexe no estado.
const modoTeste = params.get('teste') === '1' || ['localhost', '127.0.0.1', '[::1]', ''].includes(location.hostname);
const forceCanvas = params.get('renderer') === 'canvas';
const leve = params.has('leve') ? params.get('leve') === '1' : !!settings.leve;
pegar('btn-leve').textContent = leve ? TI.titulo.modoLeveLigado : TI.titulo.modoLeveDesligado;
services.leve = leve;
if (leve) document.body.classList.add('leve');

const game = new Phaser.Game({
  type: forceCanvas ? Phaser.CANVAS : Phaser.AUTO,
  parent: 'game',
  width: 1280,
  height: 720,
  backgroundColor: '#050407',
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
  // high-performance: em notebook com duas placas de vídeo, pede a mais forte
  // antialiasGL (MSAA) desligado: quase não muda o visual de sprites e pesa muito em placa fraca
  render: { antialias: true, antialiasGL: false, pixelArt: false, powerPreference: 'high-performance' },
  fps: leve ? { target: 30, limit: 30 } : {},
  scene: [BootScene, TitleScene, RoomScene],
});

// ------------------------------------------------------- medidor (F3)
const perfBox = document.createElement('div');
perfBox.id = 'perf';
perfBox.hidden = params.get('debug') !== '1';
document.body.appendChild(perfBox);
let gpuName = null;
function gpuInfo() {
  if (gpuName) return gpuName;
  const r = game.renderer;
  if (!r) return '…';
  if (r.type !== Phaser.WEBGL) return (gpuName = 'Canvas (sem WebGL)');
  try {
    const gl = r.gl;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    gpuName = `WebGL · ${ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)}`;
  } catch (e) { gpuName = 'WebGL · (desconhecida)'; }
  return gpuName;
}
setInterval(() => {
  if (perfBox.hidden) return;
  const fps = Math.round(game.loop.actualFps);
  const c = game.canvas;
  perfBox.textContent = `${fps} FPS${leve ? ' (modo leve)' : ''}\n${gpuInfo()}\ncanvas ${c?.width}×${c?.height} · tela ${innerWidth}×${innerHeight} · dpr ${devicePixelRatio}`;
}, 500);
window.addEventListener('keydown', (e) => { if (e.code === 'F3') { e.preventDefault(); perfBox.hidden = !perfBox.hidden; } });

Object.assign(services, { game, audio, ui, state });
if (modoTeste) window.__apocrifo = services; // útil para depuração no console (só no modo teste)

// ------------------------------------------------------------ navegação
function startRoom(room, spawn, intro = false) {
  ui.hide('title');
  ui.hide('ending');
  ui.closePause();
  game.scene.stop('TitleScene');
  game.scene.start('RoomScene', { room, spawn, intro });
}

function goToTitle() {
  ui.closePause();
  ui.controlsHint(false);
  game.scene.stop('RoomScene');
  game.scene.start('TitleScene');
}

function roomScene() {
  const s = game.scene.getScene('RoomScene');
  return s && (s.scene.isActive() || s.scene.isPaused()) ? s : null;
}

// Começar/Continuar: um clique só vale (durante o escurecer da tela os botões
// ainda estão lá; ui.iniciando trava até o título aparecer de novo)
ui.on('new', async () => {
  if (ui.iniciando) return;
  ui.iniciando = true;
  audio.unlock();
  GameState.clearSave();
  state.reset();
  // Prólogo (noite): acorda amarrado no porão
  state.setCap('prologo');
  state.set('amarrado');
  await ui.fade(1, 700);
  startRoom('basement', ROOMS.basement.start, true);
});

// TESTE: pula direto para um capítulo (?cap=n2, opcional &clara=2 &mae=1).
// Usado por tools/testar_puzzles.html e tools/testar_finais.html.
// Não apaga nada além do jogo salvo.
//   lugar (opcional): { room, spawn, intro, ajustar(state) } começa num ponto
//   específico do capítulo em vez do começo (ex.: já no sótão com tudo).
async function irParaCapitulo(cap, extras = {}, lugar = null) {
  if (!CAPITULOS[cap]) { console.warn(`[teste] capítulo não existe: ${cap}`); return; }
  audio.unlock();
  GameState.clearSave();
  const c = pularPara(state, cap, extras);
  lugar?.ajustar?.(state);
  await ui.fade(1, 300);
  if (lugar) startRoom(lugar.room, lugar.spawn, !!lugar.intro);
  else startRoom(c.room, c.spawn, true);
}
if (modoTeste) window.__irParaCapitulo = irParaCapitulo;
// ?cap= só vale com um capítulo que existe; depois de usado sai da barra de
// endereço (assim o F5 não pula de novo e não apaga o progresso)
if (modoTeste && params.get('cap') && CAPITULOS[params.get('cap')]) {
  const cap = params.get('cap');
  const extras = { clara: params.get('clara') ?? undefined, mae: params.get('mae') === '1' };
  const resto = new URLSearchParams(location.search);
  for (const k of ['cap', 'clara', 'mae']) resto.delete(k);
  history.replaceState(null, '', location.pathname + (resto.toString() ? `?${resto}` : ''));
  let tentativas = 0;
  const esperar = setInterval(() => {
    if (++tentativas > 300) { clearInterval(esperar); return; } // ~1 min sem título: desiste
    if (!game.scene.isActive('TitleScene')) return;
    clearInterval(esperar);
    irParaCapitulo(cap, extras);
  }, 200);
}

ui.on('continue', async () => {
  if (ui.iniciando) return;
  ui.iniciando = true;
  audio.unlock();
  // save que não abre, ou com capítulo/cômodo que não existe: avisa e apaga
  if (!state.load() || !CAPITULOS[state.cap] || !ROOMS[state.room]) {
    GameState.clearSave();
    state.reset();
    ui.toast(TI.saveInvalido, 3500);
    ui.showTitle(false);
    return;
  }
  await ui.fade(1, 700);
  startRoom(state.room, state.pos);
});

ui.on('fullscreen', () => {
  const el = pegar('stage');
  if (document.fullscreenElement) document.exitFullscreen?.();
  else el.requestFullscreen?.().catch(() => {});
});

ui.on('escape', () => {
  const rs = roomScene();
  // no meio de uma troca de cômodo/capítulo ou de um final não abre a pausa
  // (senão "Voltar ao título" seria desfeito pela transição que continua).
  // Nem durante a cartela de capítulo, que corre por timer próprio.
  if (!rs || rs.leaving || ui.dialogue.active || ui.reader.active || ui.cartelaAberta) return;
  if (ui.pauseOpen) {
    ui.closePause();
    rs.scene.resume();
  } else if (!ui.screenOpen) {
    rs.scene.pause();
    ui.openPause(state.docs, DOC_TITLES);
  }
});

ui.on('resume', () => {
  ui.closePause();
  roomScene()?.scene.resume();
});

ui.on('docs', () => ui.toggleDocList());
ui.on('leonardo', () => window.open('https://leonardo.germanojoao.workers.dev/', '_blank', 'noopener'));
ui.on('readDoc', (id) => DOCS[id] && ui.reader.open(DOCS[id]));
ui.on('title', goToTitle);
ui.on('volume', (v) => {
  audio.setVolume(v);
  settings.volume = v;
  GameState.saveSettings(settings);
});
// controles de toque: liga/desliga na hora e fica salvo (padrão: ligado em celular/tablet)
const showTouch = setupTouch();
let touchOn = settings.touch ?? isTouchDevice();
function applyTouch() {
  showTouch(touchOn);
  pegar('btn-touch').textContent = touchOn ? TI.titulo.toqueLigado : TI.titulo.toqueDesligado;
}
applyTouch();
ui.on('touch', () => {
  touchOn = !touchOn;
  settings.touch = touchOn;
  GameState.saveSettings(settings);
  applyTouch();
});

// troca o modo leve: salva e recarrega (o limite de FPS só muda ao iniciar o jogo)
ui.on('leve', () => {
  settings.leve = !leve;
  GameState.saveSettings(settings);
  const p = new URLSearchParams(location.search);
  p.delete('leve');
  const q = p.toString();
  location.replace(location.pathname + (q ? `?${q}` : ''));
});

// erros inesperados aparecem discretamente na tela em vez de travar em silêncio
window.addEventListener('error', (e) => ui.error(TI.erro.replace('{erro}', e.message)));
window.addEventListener('unhandledrejection', (e) => ui.error(TI.erro.replace('{erro}', e.reason?.message || e.reason)));
