// ============================================================================
//  Personagem — o desenho de um personagem na tela.
// ============================================================================
//
//  Usado por todo mundo (Arthur, Clara, Mãe, Pai). Cuida só da APARÊNCIA:
//    • coloca o desenho com os pés no chão e na altura certa;
//    • diminui no fundo do cômodo e aumenta na frente (perspectiva);
//    • faz o micro wiggle quando anda e a respiração quando está parado;
//    • pisca de vez em quando (troca para o desenho de olho fechado);
//    • desenha a sombra nos pés.
//
//  QUEM decide para onde o personagem vai é o Player.js (teclado) ou o
//  Npc.js (roteiro). Eles só mudam "x" e "y" e chamam atualizar() todo quadro.
//
//  Todos os números (tamanho, balanço, piscada…) vêm de js/data/personagens.js.
// ============================================================================

import { PERSONAGENS, alturaDe, texturaDe } from '../data/personagens.js';
import { escalaPelaProfundidade } from './perspective.js';

// Medidas de cada desenho, calculadas uma vez só (ver medirDesenho).
const MEDIDAS = new Map();

/**
 * Descobre onde o desenho está dentro do PNG, ignorando a parte transparente.
 * Devolve, em pixels do PNG:
 *   topo, base (pés), esquerda, direita, centroX, altura, largura
 *   e o tamanho total do PNG (larguraTela, alturaTela).
 */
export function medirDesenho(scene, chave) {
  if (MEDIDAS.has(chave)) return MEDIDAS.get(chave);
  const img = scene.textures.get(chave).getSourceImage();
  const W = img.width;
  const H = img.height;
  let medida = { topo: 0, base: H, esquerda: 0, direita: W };
  try {
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const c2d = canvas.getContext('2d', { willReadFrequently: true });
    c2d.drawImage(img, 0, 0);
    const pixels = c2d.getImageData(0, 0, W, H).data;
    let topo = H, base = -1, esquerda = W, direita = -1;
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        if (pixels[(y * W + x) * 4 + 3] > 16) { // pixel visível (não transparente)
          if (y < topo) topo = y;
          if (y > base) base = y;
          if (x < esquerda) esquerda = x;
          if (x > direita) direita = x;
        }
      }
    }
    if (base >= 0) medida = { topo, base: base + 1, esquerda, direita: direita + 1 };
  } catch (e) {
    console.warn(`[personagem] não deu para medir "${chave}", usando o PNG inteiro`, e);
  }
  medida.altura = medida.base - medida.topo;
  medida.largura = medida.direita - medida.esquerda;
  medida.centroX = (medida.esquerda + medida.direita) / 2;
  medida.larguraTela = W;
  medida.alturaTela = H;
  MEDIDAS.set(chave, medida);
  return medida;
}

export class Personagem {
  /**
   * @param scene  a cena do Phaser
   * @param id     'arthur', 'clara', 'mae' ou 'pai' (as chaves de PERSONAGENS)
   * @param x, y   posição dos pés no chão
   * @param face   1 = olhando para a direita, -1 = para a esquerda
   */
  constructor(scene, id, x, y, face = 1) {
    // personagem que não existe em personagens.js: avisa no console e usa a
    // silhueta do cultista, em vez de quebrar a cena
    if (!PERSONAGENS[id]) { console.warn('personagem inexistente:', id); id = 'cultista'; }
    this.scene = scene;
    this.id = id;
    this.dados = PERSONAGENS[id];
    this.x = x;
    this.y = y;
    this.face = face;
    this.andando = false;
    this.tranco = { angulo: 0, x: 0 }; // empurrão extra (ex.: forçando as cordas)
    this.onPasso = null;      // função chamada a cada passo (som de passo)
    this.perspectivaY = null; // se tiver número, usa este y para a perspectiva (página de verificação)

    // tamanho: mede o desenho normal de olho aberto e calcula a escala para
    // chegar na altura da categoria. Outras poses (ex.: amarrado) usam a MESMA
    // escala, por isso precisam ser desenhadas na mesma tela e no mesmo tamanho.
    this.medida = medirDesenho(scene, texturaDe(id, 'olhoAberto'));
    this.escalaBase = alturaDe(id) / this.medida.altura;

    this.sombra = scene.add.image(x, y, 'fx_shadow').setOrigin(0.5, 0.5);
    this.sprite = scene.add.image(x, y, texturaDe(id, 'olhoAberto'));
    this.setPose('normal');

    // relógios internos
    this.tempo = Math.random() * 10;   // para a respiração não ficar igual em todos
    this.passo = 0;                    // avança conforme anda (cada π = um passo)
    this.intensidade = 0;              // 0 = parado, 1 = andando (suaviza a troca)
    this.olhoFechadoAte = 0;
    this.proximaPiscada = this._sortearPiscada();

    this.atualizar(0, 0);
  }

  /** Escala do desenho agora (já com a perspectiva). */
  escala() { return this.escalaBase * escalaPelaProfundidade(this.perspectivaY ?? this.y); }

  /** Altura do topo da cabeça na tela (para o ícone de "Falar com…"). */
  topY() { return this.y - this.medidaPose.altura * this.escala(); }

  /**
   * Troca a pose: 'normal' (em pé) ou outra que exista em personagens.js,
   * como 'amarrado' (usa os desenhos amarradoOlhoAberto e amarradoOlhoFechado).
   */
  setPose(nome) {
    const prefixo = nome === 'normal' ? '' : nome;
    const chave = (olho) => (prefixo ? `${prefixo}${olho[0].toUpperCase()}${olho.slice(1)}` : olho);
    let aberto = texturaDe(this.id, chave('olhoAberto'));
    if (!this.scene.textures.exists(aberto)) {
      console.warn(`[personagem] ${this.id}: não tem desenho para a pose "${nome}", ficando em pé`);
      nome = 'normal';
      aberto = texturaDe(this.id, 'olhoAberto');
    }
    const fechado = texturaDe(this.id, nome === 'normal' ? 'olhoFechado' : chave('olhoFechado'));
    this.pose = nome;
    this.texAberto = aberto;
    this.texFechado = this.scene.textures.exists(fechado) ? fechado : aberto; // sem olho fechado: não pisca
    // ponto de apoio = meio dos pés deste desenho (ele gira e cresce a partir dali)
    this.medidaPose = medirDesenho(this.scene, aberto);
    this.sprite.setTexture(aberto).setOrigin(
      this.medidaPose.centroX / this.medidaPose.larguraTela,
      this.medidaPose.base / this.medidaPose.alturaTela,
    );
  }

  setTint(cor) { this.sprite.setTint(cor); return this; }
  setVisible(v) { this.sprite.setVisible(v); this.sombra.setVisible(v); return this; }

  /**
   * Chamar todo quadro.
   * @param dt        segundos desde o último quadro
   * @param andou     quantos pixels o personagem andou neste quadro
   */
  atualizar(dt, andou = 0) {
    const d = this.dados;
    const jeito = d.jeitoDeAndar;
    this.tempo += dt;
    this.andando = andou > 0.01;

    // 0 → 1 suave ao começar a andar, 1 → 0 suave ao parar
    const alvo = this.andando ? 1 : 0;
    this.intensidade += (alvo - this.intensidade) * Math.min(1, dt * 10);

    // ---- micro wiggle: o passo avança conforme a distância andada
    if (this.andando) {
      const antes = Math.floor(this.passo / Math.PI);
      this.passo += (andou / jeito.tamanhoDoPasso) * Math.PI;
      if (Math.floor(this.passo / Math.PI) !== antes && this.onPasso) this.onPasso();
    }
    const onda = Math.sin(this.passo);                  // -1..1: tomba de um lado pro outro
    const noAr = Math.abs(onda);                         // 0 = pé no chão, 1 = meio do passo
    const k = this.intensidade;
    const angulo = jeito.balanco * onda * k;
    const pulinho = jeito.pulinho * noAr * k;
    const amassa = jeito.amassado * (1 - noAr) * (1 - noAr) * k;

    // ---- respiração (só quando está parado)
    const resp = d.parado.respiracao * Math.sin(this.tempo * Math.PI * 2 * d.parado.respiracoesPorSegundo) * (1 - k);

    // ---- piscar
    if (this.tempo >= this.proximaPiscada) {
      this.olhoFechadoAte = this.tempo + d.piscar.duracao;
      this.proximaPiscada = this.tempo + this._sortearPiscada();
    }
    const tex = this.tempo < this.olhoFechadoAte ? this.texFechado : this.texAberto;
    if (this.sprite.texture.key !== tex) this.sprite.setTexture(tex);

    // ---- aplica tudo no desenho
    const s = this.escala();
    const desenhoOlhaPraDireita = d.olhandoPara !== 'esquerda';
    this.sprite
      .setPosition(this.x + this.tranco.x, this.y - pulinho)
      .setFlipX(desenhoOlhaPraDireita ? this.face < 0 : this.face > 0)
      .setAngle(angulo + this.tranco.angulo)
      .setScale(s * (1 + amassa * 0.6), s * (1 - amassa + resp))
      .setDepth(this.y);

    // ---- sombra: fica no chão e encolhe um pouquinho quando o corpo sobe
    const larguraSombra = this.medidaPose.largura * s * 1.6 * (d.sombra || 1) / 256;
    const encolhe = 1 - (pulinho / 40);
    this.sombra
      .setPosition(this.x, this.y - 2)
      .setScale(larguraSombra * encolhe, larguraSombra * 1.06 * encolhe)
      .setDepth(this.y - 3)
      .setAlpha(0.9 * this.sprite.alpha);
  }

  _sortearPiscada() {
    const p = this.dados.piscar;
    return p.min + Math.random() * (p.max - p.min);
  }

  destroy() { this.sprite.destroy(); this.sombra.destroy(); }
}
