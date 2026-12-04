// ============================================================================
//  NOITE 3 — a última chance: a Clara abre a porta, ou o telhado.
// ============================================================================
//  RASCUNHO: reescreva à vontade. Formato de cada fala: [`quem`, `texto`]
// ============================================================================

export const TEXTOS_NOITE3 = {
  acorda: [[`pensa:worried`, `Amanhã é o último dia. Se eu não sair hoje, depois não dá mais.`]],

  // a Clara aparece (só se a confiança dela estiver alta)
  clara: {
    chega: [
      [`narr`, `A chave gira, bem devagar. Quem abre é a Clara, descalça.`],
      [`clara`, `Shhh.`],
      [`clara`, `Eu peguei as chaves do papai. Ele dorme pesado depois do remédio.`],
    ],
    pergunta: [`clara`, `Vem comigo?`],
    opcoes: [`Vou.`, `Não confio em você.`],
    recusou: [
      [`clara:stare`, `…`],
      [`clara`, `Tá. Eu deixo a porta aberta mesmo assim.`],
      [`narr`, `Ela vai embora sem fazer barulho nenhum.`],
    ],
    // ela leva ele até a porta da frente
    foram: [
      [`narr`, `Ela vai na frente, sem lanterna. Conhece cada tábua que range.`],
      [`narr`, `Três fechaduras e a corrente. Ela abre uma por uma, devagar, com as chaves do papai.`],
      [`clara`, `Vai.`],
      [`arthur:worried`, `Vem junto.`],
      [`clara`, `Não dá. Ele precisa de alguém.`],
      [`clara`, `Vai, Arthur.`],
    ],
  },

  // a Mãe no sótão (easter egg: só se ele falou com ela todos os dias)
  mae: [
    [`pensa:worried`, `…`],
    [`pensa:worried`, `Não.`],
    [`narr`, `Os pés dela não encostam no chão. Balançam, bem devagar.`],
    [`pensa:worried`, `Ela quieta. Bem quietinha.`],
  ],
  // depois de ver a Mãe, ele não consegue descer de volta
  naoVolta: [[`pensa:worried`, `Não. Não volto pra aquela cama. Agora não.`]],

  // a claraboia, com tudo
  sai: [
    [`narr`, `Os pregos saem gemendo. O vento frio entra de uma vez.`],
    [`narr`, `Ele amarra os lençóis na viga, um no outro, com nó duplo.`],
    [`pensa:worried`, `Não olha pra baixo.`],
  ],
};
