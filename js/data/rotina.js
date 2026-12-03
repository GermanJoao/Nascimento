// ============================================================================
//  ROTINA — onde cada pessoa da casa está, em cada capítulo e hora do dia
// ============================================================================
//
//  Este arquivo é seu: mude à vontade e recarregue a página (F5).
//
//  Para cada capítulo de DIA há duas horas: manha e tarde.
//  (A manhã vira tarde depois de algumas interações: o número está em
//  puzzles.js → rotina.interacoesAteATarde.)
//
//  Valores possíveis (o id do cômodo):
//    'kitchen' cozinha · 'livingroom' sala · 'clara_room' quarto da Clara
//    'parents_room' quarto dos pais · 'basement' porão · 'sub_basement' sala de baixo
//    'hallway' corredor · null = não está em lugar nenhum que o Arthur possa ver
//
//  Onde exatamente a pessoa fica dentro do cômodo (x, y) está em LUGARES,
//  mais embaixo.
//
//  O Dia 1 não usa esta tabela: ele segue a demo (a Mãe na cozinha, o Pai na
//  sala até ser chamado, a Clara no quarto depois de destrancar a porta).
// ============================================================================

export const ROTINA = {
  d2: {
    manha: { mae: 'parents_room', pai: 'livingroom', clara: 'clara_room' },
    tarde: { mae: 'kitchen', pai: 'livingroom', clara: 'clara_room' },
  },
  d3: {
    // o Pai passa a manhã lá embaixo preparando a sala; à tarde volta e tranca o porão
    manha: { mae: 'kitchen', pai: 'sub_basement', clara: 'clara_room' },
    tarde: { mae: 'kitchen', pai: 'livingroom', clara: 'clara_room' },
  },
  d4: {
    manha: { mae: 'kitchen', pai: 'livingroom', clara: 'clara_room' },
    tarde: { mae: 'kitchen', pai: 'livingroom', clara: 'clara_room' },
  },
};

// Posição de cada pessoa em cada cômodo: [x, y, para onde olha (-1 esquerda, 1 direita)]
export const LUGARES = {
  mae: {
    kitchen: [690, 540, -1],
    parents_room: [940, 655, -1], // sentada do lado da cama
  },
  pai: {
    livingroom: [1250, 575, -1],
    kitchen: [300, 640, 1],
  },
  clara: {
    clara_room: [575, 596, -1],
  },
};


// ----------------------------------------------------------------------------
//  (daqui para baixo é só ajuda para o código; não precisa mexer)
// ----------------------------------------------------------------------------

/** Em que cômodo a pessoa está agora? (null = em nenhum) */
export function ondeEsta(s, quem) {
  if (s.noite()) return null;
  if (s.flag('ending')) return null;
  if (s.cap === 'd1') {
    if (quem === 'mae') return 'kitchen';
    if (quem === 'pai') return s.flag('pai_moved') ? 'kitchen' : 'livingroom';
    if (quem === 'clara') return s.flag('door_unlocked') ? 'clara_room' : null;
    return null;
  }
  const dia = ROTINA[s.cap];
  if (!dia) return null;
  // alguém pode ter sido tirado do lugar por um evento (ex.: chamado pra jantar)
  if (s.flag(`fora_${quem}`)) return null;
  return (s.num('hora') >= 1 ? dia.tarde : dia.manha)[quem] ?? null;
}

/** As pessoas que aparecem num cômodo, no formato de rooms.js (npcs). */
export function npcsDoComodo(roomId) {
  const out = [];
  for (const [quem, salas] of Object.entries(LUGARES)) {
    const p = salas[roomId];
    if (!p) continue;
    out.push({ id: quem, key: quem, x: p[0], y: p[1], face: p[2], when: (s) => ondeEsta(s, quem) === roomId });
  }
  return out;
}
