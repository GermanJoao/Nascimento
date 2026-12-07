// ============================================================================
//  CAPÍTULOS — a ordem do jogo e onde cada capítulo começa
// ============================================================================
//
//  prologo  noite   acorda amarrado no porão (a demo)
//  d1       dia     faltam quatro dias (a demo, até o caderno)
//  n1       noite   a porta aparece aberta; o banheiro
//  d2       dia     faltam três; o quarto dos pais
//  n2       noite   o grampo, o alçapão, o sótão no escuro
//  d3       dia     faltam dois; a parede do porão aberta
//  n3       noite   terceira noite, a última chance de fugir: Clara ou telhado
//  d4       dia     falta um; o banho, a roupa branca
//  vigilia  noite   a sala de baixo
//
//  Os textos das telas pretas entre capítulos ficam em textos/capitulos.js.
//  O que acontece em cada capítulo fica em js/data/roteiro/.
// ============================================================================

import { PUZZLES } from './puzzles.js';

const QUARTO = { room: 'guestroom', spawn: { x: 720, y: 660, face: 1 } };

export const ORDEM = ['prologo', 'd1', 'n1', 'd2', 'n2', 'd3', 'n3', 'd4', 'vigilia'];

export const CAPITULOS = {
  prologo: { comeco: { room: 'basement', spawn: { x: 620, y: 640, face: -1 } } },
  d1: { comeco: QUARTO },
  n1: { comeco: QUARTO },
  d2: { comeco: QUARTO },
  n2: { comeco: QUARTO },
  d3: { comeco: QUARTO },
  n3: { comeco: QUARTO },
  d4: { comeco: QUARTO },
  vigilia: { comeco: { room: 'sub_basement', spawn: { x: 750, y: 660, face: 1 } } },
};

/**
 * Arruma o estado para o começo de um capítulo (chamado na virada).
 * Zera o que é "do dia" e mantém o que o Arthur carrega e o que ele já sabe.
 */
export function prepararCapitulo(s, cap) {
  s.setCap(cap);
  // fosforos_fogao: a caixa reserva do fogão volta a cada noite
  // sem_barulho: quem desliga a barra (sótão da Mãe, vigília) liga de novo no capítulo seguinte
  for (const f of ['ending', 'pai_moved', 'fora_mae', 'fora_pai', 'fora_clara', 'alcapao_aberto', 'porta_quarto_aberta', 'claraboia_aberta', 'fosforos_fogao', 'sem_barulho']) delete s.flags[f];
  // a paranoia acelera dentro de cada capítulo (paranoia.js); a conta recomeça aqui
  s.seen.paranoia = 0;
  // a chave de dar corda é só do Dia 1
  if (cap !== 'd1') s.take('key');
  // Dia 4: o banho é a primeira coisa do dia (abertura do d4); com a roupa
  // branca, o kit de fuga fica pra trás.
  // (Nada no Dia 4 nem na vigília usa item, então não trava nada.)
  if (cap === 'd4' || cap === 'vigilia') s.items = [];
  s.flags.hora = 0;
  s.flags.interacoes_dia = 0;
  // de dia a porta do quarto fica destrancada; de noite, trancada
  s.flags.door_unlocked = !s.noite();
  // a partir do Dia 3 a parede do porão está aberta
  if (['d3', 'n3', 'd4', 'vigilia'].includes(cap)) s.flags.parede_aberta = true;
}

/**
 * Só para testes (tools/testar_puzzles.html e ?cap= na barra de endereço):
 * dá ao Arthur o que um jogador normal teria ao chegar no capítulo.
 *   extras.clara = confiança da Clara · extras.mae = falou com a Mãe todo dia
 */
export function pularPara(s, cap, extras = {}) {
  s.reset();
  const i = ORDEM.indexOf(cap);
  const passou = (c) => ORDEM.indexOf(c) < i;
  if (cap === 'prologo') { s.setCap('prologo'); s.set('amarrado'); return CAPITULOS.prologo.comeco; }
  s.set('pego_por', 'mae');
  if (passou('d1')) Object.assign(s.flags, { notebook_found: true, relogio_aberto: true, intro_done: true });
  if (passou('n1')) s.give('grampo');
  if (passou('d2')) { s.give('fosforos'); s.flags.fosforos = 8; s.give('vara'); }
  if (passou('d3')) { s.give('pe_de_cabra'); s.give('lencois'); }
  if (extras.clara !== undefined) s.flags.confianca_clara = Number(extras.clara);
  if (passou('d3') && s.num('confianca_clara') >= PUZZLES.finais.confiancaDaClara) s.set('clara_oferta');
  if (extras.mae) for (const d of ['d1', 'd2', 'd3']) if (passou(d)) s.set(`falou_mae_${d}`);
  prepararCapitulo(s, cap);
  return CAPITULOS[cap].comeco;
}
