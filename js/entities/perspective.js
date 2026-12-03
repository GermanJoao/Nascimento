// Perspectiva: quanto mais ao fundo do cômodo, menor o personagem.
// Os números ficam em js/data/personagens.js (PERSPECTIVA).
import { WALK } from '../data/rooms.js';
import { PERSPECTIVA } from '../data/personagens.js';

/** Multiplicador de tamanho conforme a linha do chão (y). 1 = tamanho normal. */
export function escalaPelaProfundidade(y) {
  // t = 0 no fundo do chão, 1 na frente
  const t = Phaser.Math.Clamp((y - WALK.yMin) / (WALK.yMax - WALK.yMin), 0, 1);
  return Phaser.Math.Linear(PERSPECTIVA.fundo, PERSPECTIVA.frente, t);
}
