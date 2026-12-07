// Arthur: o personagem controlado pelo jogador.
// Aqui fica só o MOVIMENTO (teclado, colisão, caminhar sozinho em cenas).
// A aparência (tamanho, wiggle, piscar) é do Personagem.js, e os números
// (velocidade, tamanho…) estão em js/data/personagens.js.
import { Personagem } from './Personagem.js';
import { PERSONAGENS } from '../data/personagens.js';
import { WALK } from '../data/rooms.js';
import { services } from '../services.js';

const PROFUNDIDADE_MAIS_LENTA = 0.55; // andar "para dentro" da cena é mais lento
const PES_LARGURA = 46;               // área dos pés que esbarra nos móveis
const PES_ALTURA = 14;

export class Player {
  constructor(scene, x, y, face = 1, floor = 'wood') {
    this.scene = scene;
    this.floor = floor;
    this.moving = false;
    this.autoTarget = null;
    this.tied = false;
    this.corpo = new Personagem(scene, 'arthur', x, y, face);
    this.corpo.onPasso = () => services.audio.play(this.floor === 'wood' ? 'step_wood' : 'step_tile');
    this.sprite = this.corpo.sprite; // a câmera segue este desenho
  }

  get x() { return this.corpo.x; }
  get y() { return this.corpo.y; }
  get face() { return this.corpo.face; }
  set face(v) { this.corpo.face = v; }

  feetRect(x = this.x, y = this.y) {
    return { x1: x - PES_LARGURA / 2, y1: y - PES_ALTURA, x2: x + PES_LARGURA / 2, y2: y };
  }

  faceTo(dir) { this.corpo.face = dir < 0 ? -1 : 1; this.corpo.atualizar(0, 0); }

  /** Amarrado na cadeira: não anda e usa os desenhos da pose "amarrado". */
  setTied(on) {
    this.tied = on;
    this.corpo.setPose(on ? 'amarrado' : this.roupa || 'normal');
  }

  /** Roupa em pé: 'normal' (casaco) ou 'camisa' (camisa branca). */
  setRoupa(nome) {
    this.roupa = nome;
    if (!this.tied) this.corpo.setPose(nome);
  }

  setTint(c) { this.corpo.setTint(c); }

  _collides(rect, blocks) {
    return blocks.some((b) => rect.x1 < b.x2 && rect.x2 > b.x1 && rect.y1 < b.y2 && rect.y2 > b.y1);
  }

  /** Movimento controlado pelo jogador. input = {x:-1..1, y:-1..1, slow:boolean} */
  update(dt, input, bounds, blocks) {
    let { x: ix, y: iy } = input;
    if (this.tied) { ix = 0; iy = 0; }

    // movimento automático (cenas da história)
    if (this.autoTarget) {
      const t = this.autoTarget;
      const dx = t.x - this.x;
      const dy = t.y - this.y;
      if (Math.abs(dx) < 4 && Math.abs(dy) < 4) {
        this.autoTarget = null;
        t.resolve();
        ix = 0; iy = 0;
      } else {
        ix = Math.abs(dx) > 4 ? Math.sign(dx) : 0;
        iy = Math.abs(dy) > 4 ? Math.sign(dy) : 0;
        blocks = [];
      }
    }

    const dados = PERSONAGENS.arthur;
    const speed = input.slow ? dados.velocidadeDevagar : dados.velocidade;
    const len = Math.hypot(ix, iy) || 1;
    const vx = (ix / len) * speed * dt;
    const vy = (iy / len) * speed * PROFUNDIDADE_MAIS_LENTA * dt;

    let nx = Phaser.Math.Clamp(this.x + vx, bounds.x1, bounds.x2);
    let ny = Phaser.Math.Clamp(this.y + vy, bounds.yMin ?? WALK.yMin, bounds.yMax ?? WALK.yMax);
    // resolve cada eixo separadamente para deslizar pelas bordas
    if (this._collides(this.feetRect(nx, this.y), blocks)) nx = this.x;
    if (this._collides(this.feetRect(nx, ny), blocks)) ny = this.y;

    const andou = Math.hypot(nx - this.x, ny - this.y);
    this.corpo.x = nx;
    this.corpo.y = ny;
    if (ix !== 0) this.corpo.face = ix < 0 ? -1 : 1;
    this.moving = andou > 0.01;
    this.corpo.atualizar(dt, andou);
  }

  /** Caminha sozinho até um ponto (usado em eventos). */
  walkTo(x, y) {
    // a caminhada anterior (se tinha) termina aqui, pra ninguém ficar esperando pra sempre
    this.autoTarget?.resolve();
    return new Promise((resolve) => { this.autoTarget = { x, y, resolve }; });
  }

  stop() { this.moving = false; }
}
