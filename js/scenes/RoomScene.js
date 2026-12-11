// Cena de jogo: monta um cômodo a partir de js/data/rooms.js, controla o
// Arthur, a profundidade, as luzes, as interações e os eventos da história.
import { ROOMS, WALK } from '../data/rooms.js';
import { refScale } from '../assets.js';
import { DOCS, EVENTS, INTERACTIONS, NPC_TALK, PARANOIA, afterInteraction, roteiroDoCapitulo } from '../data/story.js';
import { PUZZLES } from '../data/puzzles.js';
import { PARANOIA_POR_CAPITULO } from '../data/paranoia.js';
import { Player } from '../entities/Player.js';
import { Npc } from '../entities/Npc.js';
import { ROUPA_BRANCA } from '../data/personagens.js';
import { TEXTOS } from '../data/textos.js';
import { services } from '../services.js';

const DEPTH = { bg: -1000, light: 4000, dark: 4500, breu: 4600, fg: 5000, vignette: 5500, flash: 5800, prompt: 6000 };
const INTERACT_RADIUS = 95;
// barulho por segundo andando normalmente (Shift = silencioso)
const NOISE_RATE = { wood: 0.11, tile: 0.15, concrete: 0.08 };
const NOISE_DECAY = 0.07;

export class RoomScene extends Phaser.Scene {
  constructor() { super('RoomScene'); }

  init(data) {
    this.roomId = data.room || 'guestroom';
    this.spawn = data.spawn || null;
    this.runIntro = !!data.intro;
  }

  create() {
    const { state, audio, ui } = services;
    // cômodo que não existe (save antigo, erro de digitação em rooms.js): cai no quarto
    if (!ROOMS[this.roomId]) { console.warn('cômodo inexistente:', this.roomId); this.roomId = 'guestroom'; this.spawn = null; }
    const base = ROOMS[this.roomId];
    // noite = furtivo (barra de barulho). fase1 fica como apelido antigo.
    this.noite = state.noite();
    this.fase1 = this.noite;
    // furtivo = barra de barulho ligada (a flag sem_barulho desliga, ex.: depois da vigília)
    this.furtivo = this.noite && !state.flag('sem_barulho');
    // de noite a versão "noite" substitui luz, som e NPCs; "porCap" ajusta por capítulo
    let room = this.noite && base.noite ? { ...base, ...base.noite } : base;
    if (base.porCap?.[state.cap]) room = { ...room, ...base.porCap[state.cap] };
    this.room = room;
    this.noise = 0;
    this.catching = false;
    this.locked = 0;
    // a cena é reaproveitada a cada cômodo: a "geração" diz de qual entrada é
    // cada roteiro (ver runScript)
    this.geracao = (this.geracao || 0) + 1;
    this.npcs = {};
    this.blocks = [];
    this.current = null;
    this.leaving = false;
    this.escondido = null;
    this.ronda = null;
    // a cena é reaproveitada a cada cômodo: limpa o que era do cômodo anterior
    this.breu = null;
    this.breuAntes = 0;
    this.telaPreta = null;
    this.ropes = null;

    // ---------------------------------------------------------- cenário
    this._addBackground(room);
    for (const p of room.props || []) {
      if (p.when && !p.when(state)) continue;
      const img = this.add.image(p.x, p.y, p.key).setOrigin(0.5, 1).setDepth(p.depth ?? p.y).setScale((p.scale || 1) * refScale(this, p.key));
      if (p.flip) img.setFlipX(true);
      // balanco: graus que balança pra cada lado, preso pelo alto (ex.: a Mãe no sótão)
      if (p.balanco) {
        img.setOrigin(0.5, 0).setY(p.y - img.displayHeight);
        img.setAngle(-p.balanco);
        this.tweens.add({ targets: img, angle: p.balanco, duration: 2800, ease: 'Sine.InOut', yoyo: true, repeat: -1 });
      }
      if (p.block) {
        const [w, h] = p.block;
        this.blocks.push({ x1: p.x - w / 2, y1: p.y - h, x2: p.x + w / 2, y2: p.y });
      }
    }
    for (const f of room.foreground || []) {
      this.add.image(f.x, f.y, f.key).setOrigin(0.5, 1).setScrollFactor(f.scroll || 1.2, 1).setScale(refScale(this, f.key))
        .setDepth(DEPTH.fg).setFlipX(!!f.flip);
    }

    // --------------------------------------------------------- iluminação
    // sombra geral translúcida (funciona em WebGL e Canvas) + luzes aditivas
    this.ambient = this.add.rectangle(0, 0, room.width, 720, 0x06030a).setOrigin(0)
      .setAlpha(room.shade ?? 0.3).setDepth(DEPTH.light);
    this.lights = (room.lights || []).map((l) => this._makeLight(l));
    this.darkness = this.add.rectangle(0, 0, room.width, 720, 0x000000).setOrigin(0).setAlpha(0).setDepth(DEPTH.dark);
    this.add.image(640, 360, 'vignette').setScrollFactor(0).setDepth(DEPTH.vignette).setDisplaySize(1280, 720);

    // poeira flutuando na luz (desligada no modo leve)
    if (!services.leve) this.add.particles(0, 0, 'fx_dust', {
      x: { min: 0, max: room.width },
      y: { min: 80, max: 600 },
      lifespan: 9000,
      speedX: { min: -6, max: 6 },
      speedY: { min: -4, max: 4 },
      scale: { min: 0.2, max: 0.6 },
      alpha: { start: 0, end: 0.25, ease: 'Sine.easeInOut', yoyo: true },
      quantity: 1,
      frequency: 400,
    }).setDepth(DEPTH.light + 1).setBlendMode(Phaser.BlendModes.ADD);

    // ------------------------------------------------------------ Arthur
    const sp = this.spawn || room.start || { x: 640, y: 600, face: 1 };
    this.player = new Player(this, sp.x, sp.y, sp.face || 1, room.floor);
    this.player.setTint(room.ambient);
    // de camisa branca do banho do Dia 4 em diante (personagens.js → ROUPA_BRANCA)
    // (no começo do Dia 4 ele ainda não tomou banho: a abertura veste ele — d4.js)
    const camisa = ROUPA_BRANCA.includes(state.cap) && !(this.runIntro && state.cap === 'd4');
    this.player.setRoupa(camisa ? 'camisa' : 'normal');
    services.ui.roupaArthur = camisa ? 'camisa' : null;
    // Arthur amarrado na cadeira do porão
    // (pose "amarrado" de personagens.js + as cordas por cima)
    if (this.roomId === 'basement' && state.flag('amarrado')) {
      this.player.setTied(true);
      this.ropes = this.add.image(sp.x, sp.y + 4, 'cordas').setOrigin(0.5, 1).setScale(0.62 * refScale(this, 'cordas')).setDepth(sp.y + 2).setTint(room.ambient);
    }
    // faixa onde dá pra andar: x pelo tamanho do cômodo; y pelo walk do cômodo
    // (rooms.js: walk: { yMin, yMax }) ou, sem ele, pelo WALK de sempre
    this.bounds = { x1: 60, x2: room.width - 60, yMin: room.walk?.yMin ?? WALK.yMin, yMax: room.walk?.yMax ?? WALK.yMax };

    // --------------------------------------------------------------- NPCs
    for (const n of this.noite ? (room.npcs || []).filter((q) => q.fase1 || q.noite) : (room.npcs || []).filter((q) => !q.noite)) {
      if (!n.when || n.when(state)) this.spawnNpc(n.id, n.key, n.x, n.y, n.face);
    }

    // ------------------------------------------------- indicador de interação
    this.prompt = this.add.container(0, 0).setDepth(DEPTH.prompt).setAlpha(0);
    this.promptIcon = this.add.image(0, 0, 'key_e').setScale(0.7 * refScale(this, 'key_e'));
    this.promptText = this.add.text(22, 0, '', {
      fontFamily: '"Special Elite", "Courier New", monospace',
      fontSize: '17px',
      color: '#e6dcc8',
      stroke: '#000000',
      strokeThickness: 4,
    }).setOrigin(0, 0.5);
    this.prompt.add([this.promptIcon, this.promptText]);
    this.tweens.add({ targets: this.promptIcon, y: -4, yoyo: true, repeat: -1, duration: 700, ease: 'Sine.easeInOut' });

    // ------------------------------------------------------------ câmera
    const cam = this.cameras.main;
    cam.setBounds(0, 0, room.width, 720);
    cam.startFollow(this.player.sprite, true, 0.07, 0.07);
    cam.fadeIn(700, 0, 0, 0);

    // ----------------------------------------------------------- controles
    this.keys = this.input.keyboard.addKeys('W,A,S,D,E,UP,DOWN,LEFT,RIGHT,SHIFT,SPACE');

    // ------------------------------------------------------ áudio e estado
    audio.setAmbience(room.ambience || []);
    state.room = this.roomId;
    state.pos = { x: sp.x, y: sp.y, face: sp.face || 1 };
    state.save();
    ui.fade(0, 400);
    ui.setInventory(state.items, this.noite || state.items.length > 0);
    ui.setNoise(0, this.furtivo);
    this._scheduleParanoia();
    if (room.escuro) this._criarBreu();
    if (!this.runIntro) ui.toast(room.name, 1800);

    this.ctx = this.makeContext();
    if (this.runIntro) this.runScript(EVENTS.intro);
    else {
      const ao = roteiroDoCapitulo(state.cap)?.aoEntrar;
      if (ao) this.runScript((ctx) => ao(ctx, this.roomId));
      // prólogo/Dia 1 salvos no meio da abertura: roda ela de novo
      else if (EVENTS.introPendente(state)) this.runScript(EVENTS.intro);
    }
  }

  // ===================================================================
  // ESCURIDÃO (sótão): só enxerga em volta do Arthur, com fósforo aceso
  // ===================================================================
  _criarBreu() {
    this.breu = this.add.renderTexture(0, 0, 1280, 720).setOrigin(0).setScrollFactor(0).setDepth(DEPTH.breu);
    this.carimboLuz = this.make.image({ key: 'glow', add: false });
    this.fosforoAte = 0;
    this._acenderFosforo(true);
  }

  /** Acende um fósforo se tiver (automático ao entrar e quando o anterior apaga). */
  _acenderFosforo(entrando = false) {
    const { state, ui, audio } = services;
    const P = PUZZLES.escuro;
    if (state.num('fosforos') <= 0) {
      if (!entrando) ui.toast(TEXTOS.interface.escuro.acabou);
      this.fosforoAte = 0;
      return;
    }
    state.add('fosforos', -1);
    audio.play('fosforo');
    this.fosforoAte = this.time.now + P.segundosPorFosforo * 1000;
    ui.toast(TEXTOS.interface.escuro.acendeu.replace('{n}', state.num('fosforos')), 1600);
    if (state.num('fosforos') <= 0) { state.take('fosforos'); ui.setInventory(state.items, true); }
  }

  _atualizarBreu() {
    const P = PUZZLES.escuro;
    // o fósforo não queima enquanto o jogador lê ou conversa
    const agora = this.time.now;
    if (this.fosforoAte && services.ui.isBusy()) this.fosforoAte += agora - (this.breuAntes || agora);
    this.breuAntes = agora;
    const resta = this.fosforoAte - this.time.now;
    if (this.fosforoAte && resta <= 0) this._acenderFosforo();
    const aceso = this.fosforoAte > this.time.now;
    // o fósforo treme e diminui no fim
    let raio = aceso ? P.raioComFosforo * (resta < 2500 ? 0.55 + 0.45 * (resta / 2500) : 1) : P.raioNoEscuro;
    if (aceso) raio *= 0.94 + Math.random() * 0.06;
    this.lit = aceso;
    const cam = this.cameras.main;
    this.breu.clear();
    this.breu.fill(0x000000, P.escuridao);
    this.carimboLuz.setScale((raio * 2) / 256);
    for (let i = 0; i < 3; i++) this.breu.erase(this.carimboLuz, this.player.x - cam.scrollX, this.player.y - cam.scrollY - 140);
  }

  /**
   * Fundo + camadas de sujeira são desenhados UMA vez numa textura só.
   * Antes eram 4 camadas do tamanho da tela misturadas a cada quadro,
   * o que pesava muito em placa de vídeo fraca. O visual é o mesmo.
   */
  _addBackground(room) {
    const bg = this.add.image(0, 0, room.bg).setOrigin(0, 0).setScale(refScale(this, room.bg));
    const layers = [bg, ...(services.leve ? [] : this._addWear(room))];
    try {
      const rt = this.add.renderTexture(0, 0, room.width, 720).setOrigin(0, 0).setDepth(DEPTH.bg);
      rt.draw(layers);
      layers.forEach((l) => l.destroy());
    } catch (e) {
      // se a placa não suportar, fica do jeito antigo (camadas separadas)
      console.warn('[cenário] não foi possível juntar as camadas', e);
      bg.setDepth(DEPTH.bg);
    }
  }

  /** Camadas de sujeira/desgaste sobre parede e piso (texturas fotográficas CC0). */
  _addWear(room) {
    const out = [];
    const wear = room.wear || {};
    const W = room.width;
    if (this.textures.exists('tex_sujeira_parede')) {
      out.push(this.add.tileSprite(0, 0, W, 446, 'tex_sujeira_parede').setOrigin(0)
        .setAlpha(wear.wall ?? 0.5).setDepth(DEPTH.bg + 1).setTilePosition(W * 0.37, 90));
    }
    if (room.floor === 'wood' && this.textures.exists('tex_veios_piso')) {
      out.push(this.add.tileSprite(0, 466, W, 254, 'tex_veios_piso').setOrigin(0)
        .setTileScale(1.2, 0.55).setAlpha(wear.floor ?? 0.4).setDepth(DEPTH.bg + 1));
    }
    if (this.textures.exists('tex_manchas_piso')) {
      out.push(this.add.tileSprite(0, 466, W, 254, 'tex_manchas_piso').setOrigin(0)
        .setTileScale(1, 0.6).setAlpha(wear.stains ?? 0.55).setDepth(DEPTH.bg + 1));
    }
    return out;
  }

  _makeLight(l) {
    const img = this.add.image(l.x, l.y, 'glow').setTint(l.color).setAlpha(l.alpha)
      .setScale(((l.r * 2) / 256) * refScale(this, 'glow')).setBlendMode(Phaser.BlendModes.ADD).setDepth(DEPTH.light + 2);
    img.base = l.alpha;
    if (l.flicker) {
      // tremulação irregular (lâmpada velha, vela, televisão)
      this.time.addEvent({
        delay: 120,
        loop: true,
        callback: () => {
          if (Math.random() < l.flicker * 0.15) {
            img.setAlpha(img.base * Phaser.Math.FloatBetween(0.2, 0.7));
            this.time.delayedCall(Phaser.Math.Between(40, 140), () => img.setAlpha(img.base));
          }
        },
      });
    }
    if (l.pulse) {
      this.tweens.add({ targets: img, alpha: l.alpha * 0.4, yoyo: true, repeat: -1, duration: 2200, ease: 'Sine.easeInOut' });
    }
    return img;
  }

  // ===================================================================
  // LOOP
  // ===================================================================
  update(time, delta) {
    const dt = Math.min(delta, 50) / 1000;
    const { ui } = services;
    const busy = ui.isBusy() || this.locked > 0;
    const k = this.keys;

    let input = { x: 0, y: 0, slow: false };
    if (!busy && !this.escondido) {
      input = {
        x: (k.D.isDown || k.RIGHT.isDown ? 1 : 0) - (k.A.isDown || k.LEFT.isDown ? 1 : 0),
        y: (k.S.isDown || k.DOWN.isDown ? 1 : 0) - (k.W.isDown || k.UP.isDown ? 1 : 0),
        slow: k.SHIFT.isDown,
      };
    }
    const blocks = this.blocks.concat(Object.values(this.npcs).map((n) => n.blockRect()));
    this.player.update(dt, input, this.bounds, blocks);
    if (this.furtivo && !busy) this._updateNoise(dt, input);
    for (const n of Object.values(this.npcs)) n.update(dt, this.player);
    if (this.breu) this._atualizarBreu();

    // interação mais próxima
    const target = busy ? null : this._nearest();
    this._showPrompt(target);
    if (target && Phaser.Input.Keyboard.JustDown(k.E) && !ui.recentlyClosed()) {
      this.interact(target);
    } else if (busy) {
      Phaser.Input.Keyboard.JustDown(k.E); // consome o toque
    }
  }

  _nearest() {
    const px = this.player.x;
    const py = this.player.y;
    let best = null;
    let bestD = Infinity;
    const consider = (item) => {
      const dx = px - item.x;
      const dy = (py - item.y) * 1.6;
      const d = Math.hypot(dx, dy) * (item.npc ? 0.7 : 1); // pessoas têm prioridade
      if (d < (item.r || INTERACT_RADIUS) && d < bestD) { best = item; bestD = d; }
    };
    // escondido: a única coisa possível é sair do esconderijo
    if (this.escondido) return { ...this.escondido, label: TEXTOS.interface.sairDoEsconderijo };
    for (const it of this.room.interactables || []) {
      // no escuro (sem fósforo) só as portas aparecem (e o que tiver noEscuro: true)
      if (this.breu && !this.lit && !it.door && !it.noEscuro) continue;
      if (this._active(it)) consider(it);
    }
    for (const n of Object.values(this.npcs)) {
      if (!NPC_TALK[n.id] || n.walking || n.mudo) continue;
      consider({ id: NPC_TALK[n.id], x: n.x, y: n.y, r: 110, label: TEXTOS.interface.falarCom[n.id] || n.id, npc: n });
    }
    return best;
  }

  /** Tranco da cadeira no minigame das cordas (forte = errou o ritmo). */
  jolt(strong) {
    const ang = (strong ? 2.6 : 1.2) * (Math.random() < 0.5 ? -1 : 1);
    const dx = strong ? 5 : 2;
    // o corpo do Arthur e as cordas balançam juntos e voltam ao lugar
    this.tweens.add({ targets: this.player.corpo.tranco, angulo: ang, x: dx, duration: 70, yoyo: true, ease: 'Sine.easeOut' });
    if (this.ropes) this.tweens.add({ targets: this.ropes, angle: ang, x: `+=${dx}`, duration: 70, yoyo: true, ease: 'Sine.easeOut' });
    if (strong) this.cameras.main.shake(120, 0.003);
  }

  /**
   * A interação existe agora?
   *   caps: ['n1','d2']   só nesses capítulos
   *   fase: 1             só no prólogo (noite do porão)
   *   fase: 2             só de dia
   *   fases: [1, 2]       de dia e de noite
   *   (nada)              de dia; de noite só se for porta
   */
  _active(it) {
    const st = services.state;
    if (it.when && !it.when(st)) return false;
    if (it.caps) return it.caps.includes(st.cap);
    if (it.fase === 1) return st.cap === 'prologo';
    if (it.fase === 2) return !this.noite;
    if (it.fases) return this.noite ? it.fases.includes(1) : it.fases.includes(2);
    return !this.noite || !!it.door;
  }

  // ------------------------------------------------------------ barulho
  _updateNoise(dt, input) {
    if (this.escondido) { this.noise = Math.max(0, this.noise - NOISE_DECAY * 2 * dt); services.ui.setNoise(this.noise, true); return; }
    const moving = this.player.moving && !this.player.tied;
    if (moving && !input.slow) this.noise += (NOISE_RATE[this.room.floor] || 0.1) * dt;
    else this.noise = Math.max(0, this.noise - NOISE_DECAY * dt);
    services.ui.setNoise(this.noise, true);
    if (this.noise >= 1 && !this.catching) this.caught();
  }

  addNoise(v) {
    if (!services.state.noite() || services.state.flag('sem_barulho')) return false;
    this.noise = Math.max(0, Math.min(1.2, this.noise + v));
    services.ui.setNoise(this.noise, true);
    if (this.noise >= 1 && !this.catching && !this.player.tied) { this.caught(); return true; }
    return this.noise >= 1;
  }

  caught(by) {
    if (this.catching) return;
    this.catching = true;
    if (this.ronda) { this.ronda.timer?.remove(); this.ronda.passos?.remove(); this.ronda = null; }
    const who = by || this.room.vigia || 'mae';
    const cap = services.state.cap;
    const pego = roteiroDoCapitulo(cap)?.pego;
    this.runScript((ctx) => (pego ? pego(ctx, who, this.roomId) : EVENTS.caught(ctx, who, this.roomId)));
  }

  // ===================================================================
  // ESCONDER e RONDA
  // ===================================================================
  /** Entra ou sai de um esconderijo (interação com esconderijo: true). */
  alternarEsconderijo(alvo) {
    const { audio, ui } = services;
    audio.play('creak');
    if (this.escondido) {
      this.escondido = null;
      this.tweens.add({ targets: this.player.sprite, alpha: 1, duration: 200 });
      return;
    }
    this.escondido = alvo;
    this.player.stop();
    this.tweens.add({ targets: this.player.sprite, alpha: 0.18, duration: 200 });
    ui.toast(TEXTOS.interface.escondido, 1600);
  }

  /**
   * Alguém vem vindo. O jogador tem alguns segundos para se esconder.
   * opcoes: { segundos, aviso, chega(ctx), passou(ctx), achou(ctx) }
   *   chega   o que acontece quando a pessoa entra (antes de saber se achou)
   *   passou  ele estava escondido
   *   achou   não estava escondido
   */
  iniciarRonda(opcoes) {
    const { ui, audio } = services;
    const seg = opcoes.segundos ?? PUZZLES.ronda.segundosParaEsconder;
    ui.toast(opcoes.aviso || TEXTOS.interface.alguemVindo, seg * 1000);
    const passos = this.time.addEvent({ delay: 520, repeat: Math.floor((seg * 1000) / 520) - 1, callback: () => audio.play('step_wood') });
    this.ronda = { opcoes, passos };
    const chegar = () => {
      if (!this.ronda) return;
      // no meio de um minigame, fala ou outro roteiro: ela espera um pouquinho
      // (dois roteiros com diálogo ao mesmo tempo travam a cena)
      if (services.ui.isBusy() || this.locked > 0) { this.ronda.timer = this.time.delayedCall(200, chegar); return; }
      this.ronda = null;
      this.runScript(async (ctx) => {
        if (opcoes.chega) await opcoes.chega(ctx);
        if (this.escondido) await opcoes.passou?.(ctx);
        else await opcoes.achou?.(ctx);
      });
    };
    this.ronda.timer = this.time.delayedCall(seg * 1000, chegar);
  }

  // ----------------------------------------------------------- paranoia
  _scheduleParanoia() {
    const st = services.state;
    // de quanto em quanto tempo: depende do capítulo (js/data/paranoia.js)
    const cfg = PARANOIA_POR_CAPITULO[st.cap] || PARANOIA_POR_CAPITULO.d1;
    const base = (this.noite ? cfg.segundosNoite : cfg.segundosDia) * 1000;
    const intensity = Math.min(1, (st.seen.paranoia || 0) / 8);
    const delay = Phaser.Math.Between(base * (1 - intensity * 0.5), base * 1.6 * (1 - intensity * 0.4));
    this.paranoiaTimer = this.time.delayedCall(delay, async () => {
      if (!services.ui.isBusy() && this.locked === 0 && !this.leaving && !this.ronda && !this.room.semParanoia) {
        st.touch('paranoia');
        try { await PARANOIA(this.ctx, this.roomId, this.noite); } catch (e) { console.error(e); }
      }
      this._scheduleParanoia();
    });
  }

  _showPrompt(target) {
    const key = target ? `${target.id}|${target.label}` : null;
    if (key === this.promptKey) {
      if (target && target.npc) this.prompt.setPosition(target.npc.x - 20, target.npc.topY() - 26);
      return;
    }
    this.promptKey = key;
    this.tweens.killTweensOf(this.prompt);
    if (!target) {
      this.tweens.add({ targets: this.prompt, alpha: 0, duration: 150 });
      return;
    }
    this.promptText.setText(target.label || '');
    const [ix, iy] = target.npc ? [target.npc.x - 20, target.npc.topY() - 26] : target.icon || [target.x, target.y - 200];
    this.prompt.setPosition(ix - this.promptText.width / 2, iy);
    this.tweens.add({ targets: this.prompt, alpha: 1, duration: 180 });
  }

  async interact(target) {
    this.current = target;
    services.audio.play('interact');
    if (target.npc) {
      target.npc.face = this.player.x < target.npc.x ? -1 : 1;
      this.player.faceTo(target.npc.x - this.player.x);
    } else if (Math.abs(target.x - this.player.x) > 10) {
      this.player.faceTo(target.x - this.player.x);
    }
    if (target.esconderijo) { this.alternarEsconderijo(target); return; }
    const handler = roteiroDoCapitulo(services.state.cap)?.interacoes?.[target.id] || INTERACTIONS[target.id];
    if (handler) {
      await this.runScript(handler);
    } else if (target.door) {
      await this.runScript(() => this.ctx.useDoor());
    }
    if (!this.leaving) await this.runScript((ctx) => afterInteraction(ctx, this.roomId));
  }

  // Se o cômodo trocar no meio de um roteiro (goto), os timers e tweens da
  // cena antiga somem e o roteiro antigo fica parado de propósito (não pode
  // continuar mexendo no cômodo novo). O cômodo novo começa com locked = 0, e
  // um roteiro antigo que ainda termine não destrava o cômodo novo.
  async runScript(fn) {
    const geracao = this.geracao;
    this.locked++;
    this.player.stop();
    try {
      await fn(this.ctx);
    } catch (e) {
      console.error('[história] erro no evento', e);
      services.ui.error(TEXTOS.interface.erroEvento.replace('{erro}', e.message));
    } finally {
      if (geracao === this.geracao) this.locked = Math.max(0, this.locked - 1);
    }
  }

  // ===================================================================
  // NPCs
  // ===================================================================
  spawnNpc(id, type, x, y, face) {
    if (this.npcs[id]) this.npcs[id].destroy();
    this.npcs[id] = new Npc(this, id, type, x, y, face);
    this.npcs[id].setTint(this.room.ambient);
    this.npcs[id].sprite.setAlpha(0);
    this.tweens.add({ targets: this.npcs[id].sprite, alpha: 1, duration: 400 });
    return this.npcs[id];
  }

  removeNpc(id) {
    const n = this.npcs[id];
    if (!n) return;
    delete this.npcs[id];
    this.tweens.add({ targets: n.sprite, alpha: 0, duration: 300, onComplete: () => n.destroy() });
  }

  // ===================================================================
  // API usada pelos roteiros (story.js)
  // ===================================================================
  makeContext() {
    const scene = this;
    const { ui, audio, state } = services;
    return {
      state,
      say: (who, text) => ui.dialogue.say(who, text),
      talk: async (list) => { for (const [w, t] of list) await ui.dialogue.say(w, t); },
      choose: (who, text, options) => ui.dialogue.choose(who, text, options),
      read: async (id) => {
        if (!DOCS[id]) { console.warn(`[documento] não existe: ${id}`); return; }
        state.markDoc(id);
        await ui.reader.open(DOCS[id]);
      },
      wait: (ms) => new Promise((r) => scene.time.delayedCall(ms, r)),
      sfx: (name) => audio.play(name),
      toast: (text) => ui.toast(text),
      hint: (show) => ui.controlsHint(show),
      save: () => {
        state.pos = { x: scene.player.x, y: scene.player.y, face: scene.player.face };
        state.save();
      },
      npc: (id) => scene.npcs[id] || null,
      spawnNpc: (id, type, x, y, face) => scene.spawnNpc(id, type, x, y, face),
      removeNpc: (id) => scene.removeNpc(id),
      walkNpc: (id, x, y, speed) => scene.npcs[id]?.walkTo(x, y, speed) ?? Promise.resolve(),
      walkPlayer: (x, y) => scene.player.walkTo(x, y),
      playerX: () => scene.player.x,
      facePlayerTo: (x) => scene.player.faceTo(x - scene.player.x),
      give: (item) => { state.give(item); ui.setInventory(state.items, true); },
      take: (item) => { state.take(item); ui.setInventory(state.items, scene.noite || state.items.length > 0); },
      cap: () => state.cap,
      /** Nome do item para o aviso (textos.js → TEXTOS_ITENS). */
      textoItem: (id) => TEXTOS.itens[id] || id,
      noite: () => state.noite(),
      /** Alguém vem vindo: o jogador tem alguns segundos para se esconder (ver iniciarRonda). */
      ronda: (opcoes) => scene.iniciarRonda(opcoes),
      escondido: () => !!scene.escondido,
      sairDoEsconderijo: () => { if (scene.escondido) scene.alternarEsconderijo(); },
      /** Hora do dia: 0 manhã, 1 tarde (a rotina da casa em js/data/rotina.js). */
      hora: () => state.num('hora'),
      /** Quadro de tela cheia por cima de tudo (aparição, sangue). Some sozinho. */
      flash: (key, { ms = 220, alpha = 1, fundoPreto = false } = {}) => new Promise((r) => {
        const objs = [];
        if (fundoPreto) objs.push(scene.add.rectangle(640, 360, 1280, 720, 0x000000).setScrollFactor(0).setDepth(DEPTH.flash));
        const img = scene.add.image(640, 360, key).setScrollFactor(0).setDepth(DEPTH.flash + 1).setDisplaySize(1280, 720).setAlpha(alpha);
        objs.push(img);
        scene.time.delayedCall(ms, () => { objs.forEach((o) => o.destroy()); r(); });
      }),
      /** Tela preta por cima de tudo (para cenas no escuro); tela(false) tira. */
      tela: (ligada, ms = 600) => new Promise((r) => {
        if (!scene.telaPreta) scene.telaPreta = scene.add.rectangle(640, 360, 1280, 720, 0x000000).setScrollFactor(0).setDepth(DEPTH.flash - 1).setAlpha(0);
        scene.tweens.add({ targets: scene.telaPreta, alpha: ligada ? 1 : 0, duration: ms, onComplete: r });
      }),
      /**
       * Texto no meio da tela preta, uma linha por vez (sem sair do cômodo).
       * voltar: true = depois o cômodo reaparece (senão a tela fica preta,
       * como antes de trocar de capítulo).
       */
      cartela: async (linhas, voltar = false) => { await ui.cartela(linhas); if (voltar) await ui.fade(0, 900); },
      shake: (ms = 300, forca = 0.006) => scene.cameras.main.shake(ms, forca),
      /**
       * Põe uma imagem no cenário (ex.: sangue na parede). Devolve o objeto.
       * tint escurece a imagem (o padrão deixa o sangue seco, quase marrom).
       */
      decal: (key, x, y, { scale = 1, alpha = 1, depth = -900, flip = false, tint = 0x6e4a44 } = {}) =>
        scene.add.image(x, y, key).setScale(scale * refScale(scene, key)).setAlpha(alpha).setDepth(depth).setFlipX(flip).setTint(tint),
      /** Faz uma imagem aparecer devagar e sumir (alucinação). Apaga ela no fim. */
      fantasma: (img, { alpha = 0.8, entra = 500, fica = 900, sai = 900 } = {}) => new Promise((r) => {
        img.setAlpha(0);
        // aparece (entra), fica parado (fica) e some (sai)
        scene.tweens.add({ targets: img, alpha, duration: entra, onComplete: () => {
          scene.tweens.add({ targets: img, alpha: 0, delay: fica, duration: sai, onComplete: () => { img.destroy(); r(); } });
        } });
      }),
      spawnNpcMudo: (id, type, x, y, face) => { const n = scene.spawnNpc(id, type, x, y, face); n.mudo = true; return n; },
      travar: (sim) => { scene.locked += sim ? 1 : -1; },
      noise: (v) => scene.addNoise(v),
      whisper: (text, ms) => ui.whisper(text, ms),
      struggle: (opts) => ui.struggle(opts),
      // puzzles: 'mira', 'puxar', 'relogio', 'cadeado' (ver js/ui/minigames.js)
      minigame: (nome, opcoes) => ui.minigames.abrir(nome, opcoes),
      roomId: () => scene.roomId,
      freePlayer: async () => {
        // corte rápido no escuro: as cordas caem e ele aparece de pé ao lado da cadeira
        await new Promise((r) => scene.tweens.add({ targets: scene.darkness, alpha: 1, duration: 350, onComplete: r }));
        if (scene.ropes) { scene.ropes.destroy(); scene.ropes = null; }
        const cx = scene.player.x;
        const cy = scene.player.y;
        scene.player.setTied(false);
        scene.player.corpo.x += 80;
        scene.add.image(cx + 20, cy, 'cordas_chao').setOrigin(0.5, 1).setScale(refScale(scene, 'cordas_chao')).setDepth(cy - 1).setTint(scene.room.ambient);
        await new Promise((r) => scene.time.delayedCall(250, r));
        await new Promise((r) => scene.tweens.add({ targets: scene.darkness, alpha: 0, duration: 500, onComplete: r }));
      },
      jolt: (strong) => scene.jolt(strong),
      /** Troca a roupa do Arthur ('camisa' ou 'normal'), sprite e retrato. */
      vestir: (nome) => { scene.player.setRoupa(nome); ui.roupaArthur = nome === 'camisa' ? 'camisa' : null; },
      /** Mostra/esconde o Arthur (ex.: na vigília ele está deitado na pedra, fora de vista). */
      arthurVisivel: (sim) => { scene.player.corpo.setVisible(sim); },
      vulto: (x, y = 530, dir = 1) => new Promise((r) => {
        const v = scene.add.image(x, y, 'vulto').setOrigin(0.5, 1).setDepth(y - 30).setAlpha(0).setScale(0.62 * refScale(scene, 'vulto'));
        scene.tweens.add({ targets: v, alpha: 0.85, duration: 120, yoyo: true, hold: 260 });
        scene.tweens.add({ targets: v, x: x + dir * 260, duration: 520, onComplete: () => { v.destroy(); r(); } });
      }),
      setCap: (cap) => { state.setCap(cap); scene.noite = state.noite(); scene.fase1 = scene.noite; scene.furtivo = scene.noite && !state.flag('sem_barulho'); ui.setNoise(0, scene.furtivo); },
      /** Liga/desliga a barra de barulho no meio da cena. */
      /** Tem um fósforo aceso agora (cômodo escuro)? O último fósforo some do inventário ao acender. */
      fosforoAceso: () => !!scene.breu && scene.fosforoAte > scene.time.now,
      furtivo: (sim) => { state.set('sem_barulho', !sim); scene.furtivo = sim && scene.noite; scene.noise = 0; ui.setNoise(0, scene.furtivo); },
      flicker: async (times = 3) => {
        for (let i = 0; i < times; i++) {
          audio.play('flicker');
          scene.darkness.setAlpha(0.85);
          scene.lights.forEach((l) => l.setAlpha(0));
          await new Promise((r) => scene.time.delayedCall(Phaser.Math.Between(60, 180), r));
          scene.darkness.setAlpha(0);
          scene.lights.forEach((l) => l.setAlpha(l.base));
          await new Promise((r) => scene.time.delayedCall(Phaser.Math.Between(80, 400), r));
        }
      },
      darken: (alpha, ms = 800) => new Promise((r) => scene.tweens.add({ targets: scene.darkness, alpha, duration: ms, onComplete: r })),
      useDoor: async () => {
        const door = scene.current?.door;
        if (!door) return;
        // o barulho da própria porta encheu a barra: o pego já começou, ele não sai
        if (scene.catching) return;
        // alguém vem vindo (ronda): sair pela porta é dar de cara com a pessoa
        if (scene.ronda) {
          const { opcoes } = scene.ronda;
          scene.ronda.timer?.remove(); scene.ronda.passos?.remove(); scene.ronda = null;
          if (opcoes.chega) await opcoes.chega(scene.ctx);
          if (opcoes.achou) return opcoes.achou(scene.ctx);
          return scene.caught();
        }
        const isArch = /arch/.test(scene.current.id);
        if (!isArch) audio.play('door_open');
        // a porta fecha quando a tela termina de escurecer (sem timer solto do navegador)
        await scene.ctx.goto(door.to, door.spawn, { porta: !isArch });
      },
      goto: async (room, spawn, opts = {}) => {
        scene.leaving = true;
        scene.locked++;
        await ui.fade(1, opts.intro ? 1200 : 450);
        if (opts.porta) audio.play('door_close');
        scene.scene.start('RoomScene', { room, spawn, intro: !!opts.intro });
      },
      ending: async (lines, nomeDoFinal) => {
        scene.leaving = true; // (a pausa não abre durante o final)
        await ui.fade(1, 1800);
        audio.setAmbience(['amb_rain']);
        services.state.acabou = true;
        services.state.constructor.clearSave();
        scene.scene.pause();
        await ui.ending(lines, nomeDoFinal);
      },
    };
  }
}
