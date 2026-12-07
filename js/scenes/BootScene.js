// Carrega todas as imagens e trata falhas de carregamento.
import { IMAGE_ASSETS } from '../assets.js';
import { PERSONAGENS, texturaDe } from '../data/personagens.js';
import { TEXTOS } from '../data/textos.js';
import { services } from '../services.js';
import { medirDesenho } from '../entities/Personagem.js';

export class BootScene extends Phaser.Scene {
  constructor() { super('BootScene'); }

  preload() {
    this.failed = [];
    this.load.on('progress', (p) => services.ui.setLoading(p));
    // arquivos opcionais: se não existirem, o jogo segue sem avisar
    this.optional = new Set();
    this.load.on('loaderror', (file) => {
      if (this.optional.has(file.key)) return;
      this.failed.push(file.key);
      console.error('[assets] falha ao carregar', file.src);
    });
    // personagens: só dois desenhos cada (olho aberto e olho fechado), ver js/data/personagens.js
    for (const [id, p] of Object.entries(PERSONAGENS)) {
      for (const [qual, arquivo] of Object.entries(p.desenhos)) {
        // só o olho aberto normal é obrigatório; o resto pode faltar
        if (qual !== 'olhoAberto') this.optional.add(texturaDe(id, qual));
        this.load.image(texturaDe(id, qual), arquivo);
      }
    }
    // texturas CC0 (ambientCG) convertidas em camadas de desgaste — ver CREDITS.md
    // (opcionais: se faltar uma, o cômodo só fica sem aquela camada — RoomScene._addWear)
    for (const t of ['sujeira_parede', 'veios_piso', 'manchas_piso']) {
      this.optional.add(`tex_${t}`);
      this.load.image(`tex_${t}`, `assets/textures/${t}.png`);
    }
    for (const a of IMAGE_ASSETS) this.load.image(a.key, a.url);
  }

  async create() {
    // substitui assets ausentes por uma textura discreta, para o jogo não travar
    for (const key of this.failed) {
      const a = IMAGE_ASSETS.find((x) => x.key === key) || { w: 64, h: 160 };
      const g = this.add.graphics();
      g.fillStyle(0x1a1418, 1).fillRect(0, 0, a.w, a.h);
      g.lineStyle(2, 0x5a2a2a, 1).strokeRect(1, 1, a.w - 2, a.h - 2);
      g.generateTexture(key, a.w, a.h);
      g.destroy();
    }
    if (this.failed.length) {
      services.ui.error(TEXTOS.interface.erroArquivos.replace('{arquivos}', this.failed.join(', ')));
    }

    // mede cada desenho agora (uma vez só), para não travar ao entrar num cômodo
    for (const id of Object.keys(PERSONAGENS)) medirDesenho(this, texturaDe(id, 'olhoAberto'));
    this._makeEffectTextures();

    // espera as fontes da interface para evitar "pulo" no texto
    try { await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 2500))]); } catch (e) { /* ok */ }
    this.scene.start('TitleScene');
  }

  _makeEffectTextures() {
    // gota de chuva e partícula de poeira (efeitos, não arte)
    const g = this.add.graphics();
    g.fillStyle(0xb8c8e8, 1).fillRect(0, 0, 2, 22);
    g.generateTexture('fx_rain', 2, 22);
    g.clear();
    g.fillStyle(0xffffff, 1).fillCircle(3, 3, 3);
    g.generateTexture('fx_dust', 6, 6);
    g.destroy();
    // sombra borrada embaixo dos personagens: elipses sobrepostas = borda suave
    const sg = this.add.graphics();
    const steps = 14;
    for (let i = 0; i < steps; i++) {
      const k = 1 - i / steps;
      sg.fillStyle(0x000000, 0.1);
      sg.fillEllipse(128, 32, 240 * k + 16, 56 * k + 6);
    }
    sg.generateTexture('fx_shadow', 256, 64);
    sg.destroy();
  }
}
