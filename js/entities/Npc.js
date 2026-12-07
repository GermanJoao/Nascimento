// Personagens não jogáveis (Clara, Mãe, Pai): andam quando o roteiro manda
// e viram para o Arthur quando ele chega perto.
// A aparência (tamanho, wiggle, piscar) é do Personagem.js, e os números
// estão em js/data/personagens.js.
import { Personagem } from './Personagem.js';
import { PERSONAGENS } from '../data/personagens.js';

const OLHA_PRO_ARTHUR_A = 520; // distância (px) em que começa a olhar para ele

export class Npc {
  constructor(scene, id, type, x, y, face = -1) {
    this.scene = scene;
    this.id = id;
    this.type = type;
    this.corpo = new Personagem(scene, type, x, y, face);
    this.sprite = this.corpo.sprite;
    this.walking = null;
    this.lookAtPlayer = true;
  }

  get x() { return this.corpo.x; }
  get y() { return this.corpo.y; }
  get face() { return this.corpo.face; }
  set face(v) { this.corpo.face = v; }

  /** Área sólida no chão (o Arthur contorna). */
  blockRect() {
    return { x1: this.x - 24, y1: this.y - 12, x2: this.x + 24, y2: this.y };
  }

  setTint(c) { this.corpo.setTint(c); return this; }

  /** Topo da cabeça na tela (para o ícone de interação). */
  topY() { return this.corpo.topY(); }

  update(dt, player) {
    let andou = 0;
    if (this.walking) {
      const w = this.walking;
      const dx = w.x - this.x;
      const dy = w.y - this.y;
      const dist = Math.hypot(dx, dy);
      const step = w.speed * dt;
      if (dist <= step) {
        this.corpo.x = w.x;
        this.corpo.y = w.y;
        andou = dist;
        this.walking = null;
        w.resolve();
      } else {
        this.corpo.x += (dx / dist) * step;
        this.corpo.y += (dy / dist) * step;
        andou = step;
        if (Math.abs(dx) > 1) this.face = dx < 0 ? -1 : 1;
      }
    } else if (this.lookAtPlayer && player && Math.hypot(player.x - this.x, (player.y - this.y) * 1.6) < OLHA_PRO_ARTHUR_A) {
      // vira para o Arthur quando ele se aproxima
      const want = player.x < this.x ? -1 : 1;
      if (want !== this.face && Math.abs(player.x - this.x) > 30) this.face = want;
    }
    this.corpo.atualizar(dt, andou);
  }

  /** Anda até (x, y). Sem velocidade, usa a do personagem em personagens.js. */
  walkTo(x, y, speed) {
    // se já estava andando, a caminhada anterior termina aqui (senão o roteiro
    // que esperava por ela ficaria parado pra sempre)
    this.walking?.resolve();
    return new Promise((resolve) => {
      this.walking = { x, y, speed: speed || PERSONAGENS[this.type]?.velocidade || 120, resolve };
    });
  }

  destroy() { this.corpo.destroy(); }
}
