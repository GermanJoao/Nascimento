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
      [`narr`, `Clara abre a porta.`],
      [`clara`, `Shhh.`],
      [`clara`, `Eu peguei as chaves do papai. Ele dorme pesado depois do remédio.`],
    ],
    pergunta: [`clara`, `Vem comigo?`],
    opcoes: [`Vou.`, `Não confio em você.`],
    recusou: [
      [`clara:stare`, `…`],
      [`clara`, `Tá. Eu deixo a porta aberta mesmo assim.`],
      [`narr`, `Ela vai embora.`],
    ],
    // ela leva ele até a porta da frente
    foram: [
      [`narr`, `Ela vai na frente.`],
      [`narr`, `Três fechaduras e a corrente. Ela abre cada uma, devagar.`],
      [`clara`, `Vai.`],
      [`arthur:worried`, `Vem junto.`],
      [`clara`, `Não dá.`],
      [`clara`, `Vai, Arthur.`],
    ],
  },

  // a Mãe no sótão (easter egg: só se ele falou com ela todos os dias)
  mae: [
    [`pensa:worried`, `…`],
    [`pensa:worried`, `Não.`],
    [`narr`, `Ela não sofre mais.`],
    [`pensa:worried`, `Bem Quieta.`],
  ],
  // depois de ver a Mãe, ele não consegue descer de volta
  naoVolta: [[`pensa:worried`, `Não. Agora não.`]],

  // a claraboia, com tudo
  sai: [
    [`narr`, `Os pregos saem. O vento frio entra de uma vez.`],
    [`narr`, `Ele amarra os lençóis na viga, um no outro, com nó duplo.`],
    [`pensa:worried`, `Não olha pra baixo.`],
  ],
};
