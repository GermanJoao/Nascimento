// ============================================================================
//  MINIGAMES — as mecânicas dos puzzles, desenhadas em HTML por cima do jogo
// ============================================================================
//
//  Cada minigame abre uma caixinha na tela, cuida das teclas e devolve uma
//  Promise com o resultado:
//    'ok'        o jogador conseguiu
//    'desistiu'  apertou Esc
//    'ouvido'    fez barulho demais (só nos que fazem barulho)
//
//  Quem chama é o roteiro (story.js), por ctx.minigame('nome', {...}).
//  Os números (dificuldade, respostas) vêm de js/data/puzzles.js e os
//  textos (título, dica) de js/data/textos.js (TEXTOS_MINIGAMES).
//
//  Os minigames:
//    mira     um marcador vai e volta; aperte E quando estiver na faixa clara
//    puxar    segure E para puxar; solte antes da tensão estourar
//    relogio  acerte os ponteiros (↑↓ hora, ←→ minutos, E confirma)
//    cadeado  gire as rodinhas (←→ escolhe, ↑↓ gira, E tenta)
//    grampo   ache o ponto de cada pino (←→ move o grampo, E força)
//    respirar segure E para prender o ar; respire só quando ninguém está perto
//    sequencia veja a sequência e repita com as setas (caixinha de música…)
//    firme    mantenha o marcador dentro da faixa com ← → (mão firme)
//    quebracabeca troque os pedaços da foto até ela ficar inteira
//
//  Opções que valem para todos:
//    textos          qual texto de TEXTOS_MINIGAMES usar (padrão: o nome do minigame)
//    limiteSegundos  fecha sozinho depois desse tempo, com resultado 'tempo'
// ============================================================================

import { TEXTOS_MINIGAMES as T } from '../data/textos.js';

const $ = (id) => document.getElementById(id);

// teclas aceitas (as setas e WASD fazem a mesma coisa; E, Espaço e Enter = ação)
const ACAO = ['KeyE', 'Space', 'Enter', 'NumpadEnter'];
const CIMA = ['ArrowUp', 'KeyW'];
const BAIXO = ['ArrowDown', 'KeyS'];
const ESQUERDA = ['ArrowLeft', 'KeyA'];
const DIREITA = ['ArrowRight', 'KeyD'];

export class Minigames {
  constructor(ui) {
    this.ui = ui;
    this.ativo = null; // o minigame aberto agora (ou null)
    // a caixinha é criada aqui mesmo, dentro da interface
    const box = document.createElement('section');
    box.id = 'minigame';
    box.className = 'hidden';
    box.innerHTML = '<p class="mg-titulo"></p><div class="mg-corpo"></div><p class="mg-aviso"></p><p class="mg-dica"></p>';
    $('ui').appendChild(box);
    this.box = box;
    window.addEventListener('keyup', (e) => this.ativo?.soltou?.(e));
  }

  /** Chamado pela interface a cada tecla apertada enquanto um minigame está aberto. */
  tecla(e) {
    if (!this.ativo) return;
    // já venceu (esperando a pausinha antes de fechar): nenhuma tecla muda o resultado
    if (this.vencendo) return;
    if (e.code === 'Escape') return this._fechar('desistiu');
    this.ativo.apertou(e);
  }

  /** Abre um minigame pelo nome: mira, puxar, relogio, cadeado, grampo. */
  abrir(nome, opcoes = {}) {
    if (this.ativo) this._fechar('desistiu');
    if (typeof this[`_${nome}`] !== 'function') {
      console.warn(`[minigame] não existe: ${nome}`);
      return Promise.resolve('desistiu');
    }
    const textos = T[opcoes.textos || nome] || {};
    this.box.querySelector('.mg-titulo').textContent = textos.titulo || '';
    this.box.querySelector('.mg-dica').textContent = textos.dica || '';
    this.box.querySelector('.mg-aviso').textContent = '';
    this.corpo = this.box.querySelector('.mg-corpo');
    this.corpo.innerHTML = '';
    this.box.className = `mg-${nome}`;
    this.tx = textos; // avisos (acertou, errou…) do texto escolhido
    return new Promise((resolve) => {
      this.resolve = resolve;
      // cada abertura ganha um número: loops e timers de uma abertura velha
      // (fechada com Esc) não mexem na nova (ver _vivo)
      this.sessao = (this.sessao || 0) + 1;
      this.ativo = this[`_${nome}`](opcoes);
      clearTimeout(this.limite);
      if (opcoes.limiteSegundos) this.limite = setTimeout(() => this._fechar('tempo'), opcoes.limiteSegundos * 1000);
    });
  }

  /** Venceu: espera um pouquinho (pra ver o acerto) e fecha com 'ok'. */
  _vencer(ms) {
    this.vencendo = true;
    clearTimeout(this.limite); // o tempo-limite não vira 'tempo' depois de vencer
    this.timerVitoria = setTimeout(() => this._fechar('ok'), ms);
  }

  _fechar(resultado) {
    const a = this.ativo;
    if (!a) return;
    this.sessao = (this.sessao || 0) + 1; // a abertura que fechou para de valer (ver _vivo)
    this.vencendo = false;
    clearTimeout(this.timerVitoria);
    this.ativo = null;
    cancelAnimationFrame(this.raf);
    clearTimeout(this.limite);
    a.fim?.();
    this.box.className = 'hidden';
    this.ui.markClosed();
    this.resolve(resultado);
  }

  /** Mensagem rápida dentro da caixinha (ex.: "Rápido demais."). */
  _aviso(texto, ruim = false) {
    const el = this.box.querySelector('.mg-aviso');
    el.textContent = texto || '';
    el.classList.toggle('ruim', ruim);
  }

  /** Devolve uma função que diz se ESTA abertura do minigame ainda está aberta. */
  _vivo() {
    // (não olha this.ativo: ele só existe depois que o minigame termina de montar)
    const s = this.sessao;
    return () => this.sessao === s;
  }

  /** Loop de animação (para mira e puxar). fn(dt em segundos). */
  _animar(fn) {
    const vivo = this._vivo();
    let antes = performance.now();
    const passo = (agora) => {
      const dt = Math.min(0.05, (agora - antes) / 1000);
      antes = agora;
      if (!vivo()) return;
      fn(dt);
      this.raf = requestAnimationFrame(passo);
    };
    this.raf = requestAnimationFrame(passo);
  }

  _som(nome) { this.ui.audio?.play(nome); }

  // ==========================================================================
  //  MIRA — opções: acertos, idasPorSegundo, faixa, aoErrar() → true = ouvido
  // ==========================================================================
  _mira({ acertos = 3, idasPorSegundo = 1, faixa = 0.2, aoErrar, aoAcertar }) {
    this.corpo.innerHTML = '<div class="mg-barra"><div class="mg-faixa"></div><div class="mg-marcador"></div></div><div class="mg-contas"></div>';
    const faixaEl = this.corpo.querySelector('.mg-faixa');
    const marcador = this.corpo.querySelector('.mg-marcador');
    const contas = this.corpo.querySelector('.mg-contas');
    let fase = 0;
    let pos = 0;
    let feitos = 0;
    let inicio = 0;
    const novaFaixa = () => {
      inicio = 0.08 + Math.random() * (0.84 - faixa);
      faixaEl.style.left = `${inicio * 100}%`;
      faixaEl.style.width = `${faixa * 100}%`;
    };
    const desenharContas = () => { contas.textContent = acertos > 10 ? '●'.repeat(Math.min(feitos, 20)) : '●'.repeat(feitos) + '○'.repeat(acertos - feitos); };
    novaFaixa();
    desenharContas();
    this._animar((dt) => {
      fase += dt * idasPorSegundo;
      const f = fase % 2;
      pos = f < 1 ? f : 2 - f; // vai de 0 a 1 e volta
      marcador.style.left = `${pos * 100}%`;
    });
    return {
      apertou: (e) => {
        if (!ACAO.includes(e.code)) return;
        e.preventDefault();
        if (pos >= inicio && pos <= inicio + faixa) {
          feitos++;
          this._som('creak');
          this._aviso(this.tx.acertou ?? T.mira?.acertou ?? '');
          aoAcertar?.(feitos);
          desenharContas();
          if (feitos >= acertos) return this._fechar('ok');
          novaFaixa();
        } else {
          this._som('door_locked');
          this._aviso(this.tx.errou ?? T.mira?.errou ?? '', true);
          if (aoErrar?.()) this._fechar('ouvido');
        }
      },
    };
  }

  // ==========================================================================
  //  PUXAR — opções: segundosPuxando, tensaoSobePorSegundo,
  //          tensaoDescePorSegundo, aoEscorregar() → true = ouvido
  // ==========================================================================
  _puxar({ segundosPuxando = 3, tensaoSobePorSegundo = 0.5, tensaoDescePorSegundo = 0.8, aoEscorregar }) {
    this.corpo.innerHTML = '<p class="mg-rotulo"></p><div class="mg-barra"><div class="mg-enche mg-progresso"></div></div>'
      + '<p class="mg-rotulo"></p><div class="mg-barra"><div class="mg-enche mg-tensao"></div></div>';
    const [r1, r2] = this.corpo.querySelectorAll('.mg-rotulo');
    r1.textContent = this.tx.progresso ?? T.puxar?.progresso ?? '';
    r2.textContent = this.tx.tensao ?? T.puxar?.tensao ?? '';
    const progEl = this.corpo.querySelector('.mg-progresso');
    const tensEl = this.corpo.querySelector('.mg-tensao');
    let segurando = false;
    let progresso = 0;
    let tensao = 0;
    this._animar((dt) => {
      if (segurando) {
        progresso += dt / segundosPuxando;
        tensao += dt * tensaoSobePorSegundo;
      } else {
        tensao = Math.max(0, tensao - dt * tensaoDescePorSegundo);
      }
      if (tensao >= 1) {
        // puxou rápido demais: a chave escorrega e volta tudo
        segurando = false;
        progresso = 0;
        tensao = 0;
        this._som('door_locked');
        this._aviso(this.tx.escorregou ?? T.puxar?.escorregou ?? '', true);
        if (aoEscorregar?.()) return this._fechar('ouvido');
      }
      progEl.style.transform = `scaleX(${Math.min(1, progresso)})`;
      tensEl.style.transform = `scaleX(${Math.min(1, tensao)})`;
      tensEl.classList.toggle('alto', tensao > 0.7);
      if (progresso >= 1) this._fechar('ok');
    });
    return {
      apertou: (e) => {
        if (!ACAO.includes(e.code)) return;
        e.preventDefault();
        segurando = true;
        this._aviso('');
      },
      soltou: (e) => { if (ACAO.includes(e.code)) segurando = false; },
    };
  }

  // ==========================================================================
  //  RELÓGIO — opções: hora, minuto (resposta), comecaEm {hora, minuto},
  //            passoDosMinutos, aoErrar()
  // ==========================================================================
  _relogio({ hora, minuto, comecaEm = { hora: 3, minuto: 40 }, passoDosMinutos = 5, aoErrar }) {
    this.corpo.innerHTML = `<svg class="mg-mostrador" viewBox="-50 -50 100 100">
      <circle r="46" class="aro"/>
      ${Array.from({ length: 12 }, (_, i) => {
        const a = (i * 30 * Math.PI) / 180;
        return `<line x1="${Math.sin(a) * 38}" y1="${-Math.cos(a) * 38}" x2="${Math.sin(a) * 43}" y2="${-Math.cos(a) * 43}" class="marca"/>`;
      }).join('')}
      <line class="ponteiro-hora" x1="0" y1="4" x2="0" y2="-22"/>
      <line class="ponteiro-minuto" x1="0" y1="6" x2="0" y2="-34"/>
      <line class="ponteiro-vermelho" x1="0" y1="0" x2="20" y2="20"/>
      <circle r="2.5" class="centro"/>
    </svg>`;
    const ph = this.corpo.querySelector('.ponteiro-hora');
    const pm = this.corpo.querySelector('.ponteiro-minuto');
    let h = comecaEm.hora;
    let m = comecaEm.minuto;
    const desenhar = () => {
      ph.setAttribute('transform', `rotate(${(h % 12) * 30 + m / 2})`);
      pm.setAttribute('transform', `rotate(${m * 6})`);
    };
    desenhar();
    return {
      apertou: (e) => {
        if (CIMA.includes(e.code)) h = (h + 1) % 12;
        else if (BAIXO.includes(e.code)) h = (h + 11) % 12;
        else if (DIREITA.includes(e.code)) m = (m + passoDosMinutos) % 60;
        else if (ESQUERDA.includes(e.code)) m = (m - passoDosMinutos + 60) % 60;
        else if (ACAO.includes(e.code)) {
          e.preventDefault();
          if (h % 12 === hora % 12 && m === minuto) return this._fechar('ok');
          // texto do puzzle escolhido (se tiver) e, se o erro fez barulho demais, 'ouvido'
          this._aviso(this.tx.errou ?? T.relogio?.errou ?? '', true);
          if (aoErrar?.()) this._fechar('ouvido');
          return;
        } else return;
        e.preventDefault();
        this._aviso('');
        this._som('interact');
        desenhar();
      },
    };
  }

  // ==========================================================================
  //  CADEADO — opções: codigo [números], aoErrar()
  // ==========================================================================
  //  simbolos: em vez de números, desenhos (ex.: ['☾','✶','◉']); o código
  //  então é a posição de cada desenho na lista.
  _cadeado({ codigo = [0, 0, 0], aoErrar, simbolos = null }) {
    const valores = codigo.map(() => 0);
    const N = simbolos ? simbolos.length : 10;
    let sel = 0;
    this.corpo.innerHTML = `<div class="mg-rodas">${codigo.map(() => '<span class="mg-roda"></span>').join('')}</div>`;
    const rodas = [...this.corpo.querySelectorAll('.mg-roda')];
    const desenhar = () => rodas.forEach((r, i) => { r.textContent = simbolos ? simbolos[valores[i]] : valores[i]; r.classList.toggle('sel', i === sel); });
    desenhar();
    return {
      apertou: (e) => {
        if (ESQUERDA.includes(e.code)) sel = (sel - 1 + rodas.length) % rodas.length;
        else if (DIREITA.includes(e.code)) sel = (sel + 1) % rodas.length;
        else if (CIMA.includes(e.code)) { valores[sel] = (valores[sel] + 1) % N; this._som('interact'); }
        else if (BAIXO.includes(e.code)) { valores[sel] = (valores[sel] + N - 1) % N; this._som('interact'); }
        else if (ACAO.includes(e.code)) {
          e.preventDefault();
          if (valores.every((v, i) => v === codigo[i])) return this._fechar('ok');
          this._aviso(this.tx.errou ?? T.cadeado?.errou ?? '', true);
          if (aoErrar?.()) this._fechar('ouvido');
          return;
        } else return;
        e.preventDefault();
        this._aviso('');
        desenhar();
      },
    };
  }

  // ==========================================================================
  //  GRAMPO — opções: pinos, tolerancia, passo, entortadasMax,
  //           aoEntortar() → true = ouvido
  //  Cada pino tem um ponto escondido (0 a 1). Quanto mais perto o grampo
  //  está, mais o pino "treme" (a barra brilha). E força: no ponto, o pino
  //  sobe; fora dele, o grampo entorta. Entortou demais: 'quebrou'.
  // ==========================================================================
  _grampo({ pinos = 3, tolerancia = 0.07, passo = 0.025, entortadasMax = 4, aoEntortar }) {
    this.corpo.innerHTML = '<div class="mg-pinos"></div><div class="mg-barra mg-fechadura"><div class="mg-calor"></div><div class="mg-marcador"></div></div><div class="mg-contas"></div>';
    const pinosEl = this.corpo.querySelector('.mg-pinos');
    const calor = this.corpo.querySelector('.mg-calor');
    const marcador = this.corpo.querySelector('.mg-marcador');
    const contas = this.corpo.querySelector('.mg-contas');
    pinosEl.innerHTML = Array.from({ length: pinos }, () => '<span class="mg-pino"></span>').join('');
    const pinoEls = [...pinosEl.querySelectorAll('.mg-pino')];
    let atual = 0;
    let pos = 0.5;
    let entortadas = 0;
    let alvo = 0.1 + Math.random() * 0.8;
    const desenhar = () => {
      marcador.style.left = `${pos * 100}%`;
      const perto = Math.max(0, 1 - Math.abs(pos - alvo) / (tolerancia * 4));
      calor.style.opacity = String(perto * perto);
      calor.style.left = `${pos * 100}%`;
      pinoEls.forEach((p, i) => { p.classList.toggle('feito', i < atual); p.classList.toggle('sel', i === atual); });
      pinoEls[atual]?.style.setProperty('--tremor', `${perto * 3}px`);
      contas.textContent = '/'.repeat(entortadasMax - entortadas);
    };
    desenhar();
    return {
      apertou: (e) => {
        if (ESQUERDA.includes(e.code)) pos = Math.max(0, pos - passo);
        else if (DIREITA.includes(e.code)) pos = Math.min(1, pos + passo);
        else if (ACAO.includes(e.code)) {
          e.preventDefault();
          if (Math.abs(pos - alvo) <= tolerancia) {
            atual++;
            this._som('unlock');
            this._aviso(T.grampo?.subiu || '');
            if (atual >= pinos) return this._fechar('ok');
            alvo = 0.1 + Math.random() * 0.8;
          } else {
            entortadas++;
            this._som('door_locked');
            this._aviso(T.grampo?.entortou || '', true);
            if (aoEntortar?.()) return this._fechar('ouvido');
            if (entortadas >= entortadasMax) return this._fechar('quebrou');
          }
          desenhar();
          return;
        } else return;
        e.preventDefault();
        this._aviso('');
        desenhar();
      },
    };
  }

  // ==========================================================================
  //  RESPIRAR — segure E para prender o ar. O ar acaba; solte para respirar,
  //  mas só quando ninguém está perto (a faixa fica vermelha quando está).
  //  opções: segundos (quanto tempo aguentar), arPorSegundo (gasta segurando),
  //          recuperaPorSegundo (volta respirando), perigoACada [min, max] s,
  //          perigoDura (s), aoSerOuvido() → true = acabou ('ouvido')
  // ==========================================================================
  _respirar({ segundos = 12, arPorSegundo = 0.14, recuperaPorSegundo = 0.5, perigoACada = [2, 4], perigoDura = 2, aoSerOuvido }) {
    this.corpo.innerHTML = '<p class="mg-estado"></p><p class="mg-rotulo"></p><div class="mg-barra"><div class="mg-enche mg-ar"></div></div>'
      + '<p class="mg-rotulo"></p><div class="mg-barra"><div class="mg-enche mg-progresso"></div></div>';
    const [r1, r2] = this.corpo.querySelectorAll('.mg-rotulo');
    r1.textContent = this.tx.ar ?? 'ar';
    r2.textContent = this.tx.tempo ?? 'aguentar';
    const estado = this.corpo.querySelector('.mg-estado');
    const arEl = this.corpo.querySelector('.mg-ar');
    const progEl = this.corpo.querySelector('.mg-progresso');
    const sorteia = () => perigoACada[0] + Math.random() * (perigoACada[1] - perigoACada[0]);
    let segurando = false;
    let ar = 1;
    let tempo = 0;
    let proximo = 1.5;     // quando começa o próximo perigo
    let perigo = 0;        // quanto falta do perigo atual
    let ouvidoNestePerigo = false;
    const respirouAlto = () => {
      if (ouvidoNestePerigo) return false;
      ouvidoNestePerigo = true;
      this._som('heartbeat');
      this._aviso(this.tx.ouviu ?? '', true);
      return aoSerOuvido?.();
    };
    this._animar((dt) => {
      tempo += dt;
      if (perigo > 0) { perigo -= dt; if (perigo <= 0) proximo = sorteia(); }
      else { proximo -= dt; if (proximo <= 0) { perigo = perigoDura; ouvidoNestePerigo = false; } }
      if (segurando) ar -= arPorSegundo * dt;
      else ar = Math.min(1, ar + recuperaPorSegundo * dt);
      if (ar <= 0) { ar = 0.35; segurando = false; this._aviso(this.tx.semAr ?? '', true); if (respirouAlto()) return this._fechar('ouvido'); }
      if (perigo > 0 && !segurando && respirouAlto()) return this._fechar('ouvido');
      estado.textContent = perigo > 0 ? (this.tx.perigo ?? '!') : (this.tx.seguro ?? '');
      estado.classList.toggle('perigo', perigo > 0);
      arEl.style.transform = `scaleX(${ar})`;
      arEl.classList.toggle('alto', ar < 0.3);
      progEl.style.transform = `scaleX(${Math.min(1, tempo / segundos)})`;
      if (tempo >= segundos) this._fechar('ok');
    });
    return {
      apertou: (e) => { if (ACAO.includes(e.code)) { e.preventDefault(); segurando = true; } },
      soltou: (e) => { if (ACAO.includes(e.code)) segurando = false; },
    };
  }

  // ==========================================================================
  //  SEQUÊNCIA — o jogo mostra uma sequência; repita com as setas.
  //  opções: simbolos (4, na ordem ↑ → ↓ ←), rodadas, tamanhoInicial,
  //          msPorSimbolo, notas (true = toca a caixinha de música), aoErrar()
  // ==========================================================================
  _sequencia({ simbolos = ['↑', '→', '↓', '←'], rodadas = 3, tamanhoInicial = 3, msPorSimbolo = 650, notas = false, aoErrar }) {
    const TECLAS = [CIMA, DIREITA, BAIXO, ESQUERDA];
    this.corpo.innerHTML = `<div class="mg-simbolos">${simbolos.map((s, i) => `<span class="mg-simbolo" data-i="${i}">${s}<small>${['↑', '→', '↓', '←'][i]}</small></span>`).join('')}</div><div class="mg-contas"></div>`;
    const els = [...this.corpo.querySelectorAll('.mg-simbolo')];
    const contas = this.corpo.querySelector('.mg-contas');
    const toca = (i) => {
      if (notas && this.ui.audio?.tom) this.ui.audio.tom(i); else this._som('interact');
      els[i].classList.add('aceso');
      setTimeout(() => els[i].classList.remove('aceso'), Math.min(400, msPorSimbolo * 0.7));
    };
    const seq = [];
    while (seq.length < tamanhoInicial + rodadas - 1) seq.push(Math.floor(Math.random() * simbolos.length));
    let rodada = 0;
    let pos = 0;
    let mostrando = true;
    const desenharContas = () => { contas.textContent = '●'.repeat(rodada) + '○'.repeat(rodadas - rodada); };
    const vivo = this._vivo();
    const mostrar = async () => {
      if (!vivo()) return;
      mostrando = true;
      this._aviso(this.tx.olhe ?? '');
      await new Promise((r) => setTimeout(r, 700));
      for (let k = 0; k < tamanhoInicial + rodada; k++) {
        if (!vivo()) return;
        toca(seq[k]);
        await new Promise((r) => setTimeout(r, msPorSimbolo));
      }
      if (!vivo()) return;
      pos = 0;
      mostrando = false;
      this._aviso(this.tx.repita ?? '');
    };
    desenharContas();
    mostrar();
    return {
      apertou: (e) => {
        if (e.repeat) return;
        const i = TECLAS.findIndex((t) => t.includes(e.code));
        if (i < 0 || i >= simbolos.length) return;
        e.preventDefault();
        if (mostrando) return;
        toca(i);
        if (i !== seq[pos]) {
          this._aviso(this.tx.errou ?? '', true);
          aoErrar?.();
          setTimeout(() => vivo() && mostrar(), 500);
          mostrando = true;
          return;
        }
        pos++;
        if (pos >= tamanhoInicial + rodada) {
          rodada++;
          desenharContas();
          if (rodada >= rodadas) { this._vencer(500); mostrando = true; return; }
          this._aviso(this.tx.acertou ?? '');
          setTimeout(() => vivo() && mostrar(), 600);
          mostrando = true;
        }
      },
    };
  }

  // ==========================================================================
  //  FIRME — o marcador escorrega sozinho; segure ← → para mantê-lo na faixa.
  //  opções: segundos (tempo dentro da faixa para terminar), faixa (largura),
  //          forca (quanto ele escorrega), velocidade (das suas mãos),
  //          errosMax, aoSair() → true = ouvido
  // ==========================================================================
  _firme({ segundos = 6, faixa = 0.3, forca = 0.5, velocidade = 0.9, errosMax = 3, aoSair }) {
    this.corpo.innerHTML = '<div class="mg-barra mg-firme"><div class="mg-faixa"></div><div class="mg-marcador"></div></div>'
      + '<p class="mg-rotulo"></p><div class="mg-barra"><div class="mg-enche mg-progresso"></div></div><div class="mg-contas"></div>';
    this.corpo.querySelector('.mg-rotulo').textContent = this.tx.progresso ?? '';
    const faixaEl = this.corpo.querySelector('.mg-faixa');
    const marcador = this.corpo.querySelector('.mg-marcador');
    const progEl = this.corpo.querySelector('.mg-progresso');
    const contas = this.corpo.querySelector('.mg-contas');
    faixaEl.style.left = `${(0.5 - faixa / 2) * 100}%`;
    faixaEl.style.width = `${faixa * 100}%`;
    let pos = 0.5;
    let vel = 0;
    let alvoVel = 0;
    let troca = 0;
    let dir = 0;
    let dentro = 0;
    let erros = 0;
    let fora = false;
    const teclas = new Set();
    const desenharContas = () => { contas.textContent = '/'.repeat(Math.max(0, errosMax - erros)); };
    desenharContas();
    this._animar((dt) => {
      troca -= dt;
      if (troca <= 0) { alvoVel = (Math.random() * 2 - 1) * forca; troca = 0.6 + Math.random() * 0.9; }
      vel += (alvoVel - vel) * Math.min(1, dt * 3);
      pos += (vel + dir * velocidade) * dt;
      pos = Math.max(0, Math.min(1, pos));
      const ok = Math.abs(pos - 0.5) <= faixa / 2;
      if (ok) { dentro += dt; fora = false; }
      else if (!fora) {
        fora = true;
        erros++;
        desenharContas();
        this._som('door_locked');
        this._aviso(this.tx.errou ?? '', true);
        if (aoSair?.()) return this._fechar('ouvido');
        if (erros >= errosMax) return this._fechar('caiu');
      }
      marcador.style.left = `${pos * 100}%`;
      faixaEl.classList.toggle('fora', !ok);
      progEl.style.transform = `scaleX(${Math.min(1, dentro / segundos)})`;
      if (dentro >= segundos) this._fechar('ok');
    });
    const atualizaDir = () => { dir = (teclas.has('d') ? 1 : 0) - (teclas.has('e') ? 1 : 0); };
    return {
      apertou: (e) => {
        if (ESQUERDA.includes(e.code)) teclas.add('e');
        else if (DIREITA.includes(e.code)) teclas.add('d');
        else return;
        e.preventDefault();
        this._aviso('');
        atualizaDir();
      },
      soltou: (e) => {
        if (ESQUERDA.includes(e.code)) teclas.delete('e');
        else if (DIREITA.includes(e.code)) teclas.delete('d');
        atualizaDir();
      },
    };
  }

  // ==========================================================================
  //  QUEBRA-CABEÇA — a foto rasgada em pedaços embaralhados.
  //  Setas escolhem, E pega um pedaço, E de novo troca com outro.
  //  opções: imagem (caminho), lado (2 = 2×2, 3 = 3×3)
  // ==========================================================================
  _quebracabeca({ imagem, lado = 3 }) {
    const n = lado * lado;
    let ordem = [...Array(n).keys()];
    do { ordem.sort(() => Math.random() - 0.5); } while (ordem.every((v, i) => v === i));
    let sel = 0;
    let pego = -1;
    this.corpo.innerHTML = `<div class="mg-foto" style="grid-template-columns: repeat(${lado}, 1fr)">${ordem.map(() => '<span class="mg-pedaco"></span>').join('')}</div>`;
    const pedacos = [...this.corpo.querySelectorAll('.mg-pedaco')];
    const desenhar = () => pedacos.forEach((p, i) => {
      const k = ordem[i];
      p.style.backgroundImage = `url("${imagem}")`;
      p.style.backgroundSize = `${lado * 100}% ${lado * 100}%`;
      p.style.backgroundPosition = `${(k % lado) * (100 / (lado - 1))}% ${Math.floor(k / lado) * (100 / (lado - 1))}%`;
      p.classList.toggle('sel', i === sel);
      p.classList.toggle('pego', i === pego);
      p.classList.toggle('certo', k === i);
    });
    desenhar();
    return {
      apertou: (e) => {
        if (e.repeat) return;
        const x = sel % lado;
        const y = Math.floor(sel / lado);
        if (ESQUERDA.includes(e.code)) sel = y * lado + (x + lado - 1) % lado;
        else if (DIREITA.includes(e.code)) sel = y * lado + (x + 1) % lado;
        else if (CIMA.includes(e.code)) sel = ((y + lado - 1) % lado) * lado + x;
        else if (BAIXO.includes(e.code)) sel = ((y + 1) % lado) * lado + x;
        else if (ACAO.includes(e.code)) {
          if (pego < 0) pego = sel;
          else {
            [ordem[pego], ordem[sel]] = [ordem[sel], ordem[pego]];
            pego = -1;
            this._som('page');
            if (ordem.every((v, i) => v === i)) { desenhar(); this._vencer(600); this._aviso(this.tx.acertou ?? ''); return; }
          }
        } else return;
        e.preventDefault();
        desenhar();
      },
    };
  }
}
