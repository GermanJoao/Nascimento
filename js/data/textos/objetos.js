// ============================================================================
//  OBJETOS DA CASA — o que o Arthur pensa deles DEPOIS do Dia 1
// ============================================================================
//  RASCUNHO: reescreva à vontade. Formato de cada fala: [`quem`, `texto`]
//
//  No prólogo e no Dia 1 os objetos usam os textos de sempre (textos.js,
//  TEXTOS_FASE2). Daqui pra frente, se o objeto estiver nesta lista, o jogo
//  procura nesta ordem:
//    1. o capítulo exato     (n1, d2, n2, d3, n3, d4, vigilia)
//    2. 'noite' ou 'dia'     (vale pra todas as noites / todos os dias)
//    3. nada achado → o texto do Dia 1 de novo
//
//  ler: 'documento'  abre o documento antes das falas (como no Dia 1)
//
//  Objeto que não está aqui (janela, bordado, potes, geladeira…) continua com o
//  texto do Dia 1 em todo o jogo, porque ele vale pra qualquer dia.
//  Fogão, cadeira e criado-mudo só dá pra usar de dia (rooms.js), então não
//  precisam de texto de noite.
// ============================================================================

export const TEXTOS_OBJETOS = {
  // calendário da cozinha: a contagem anda
  kt_calendar: {
    ler: 'calendar',
    n1: [[`pensa:worried`, `Alguém já riscou o dia de hoje. Faltam três dias.`]],
    d2: [[`pensa:worried`, `Mais um risco. Faltam três dias.`]],
    n2: [[`pensa:worried`, `O dia de hoje já tá riscado. Faltam dois.`]],
    d3: [[`pensa:worried`, `Faltam dois dias. O risco de hoje tá mais forte, quase rasgou o papel.`]],
    n3: [[`pensa:worried`, `Só sobrou um quadradinho sem risco.`]],
    d4: [[`pensa:worried`, `Não sobrou nenhum quadradinho. Hoje é o dia.`]],
  },

  // mesa da cozinha: de noite está tirada
  kt_table: {
    noite: [[`pensa`, `A mesa tá limpa. As cinco cadeiras no lugar, empurradas certinho.`]],
  },

  // cadeira do quarto com a roupa branca e o bilhete
  gr_chair: {
    dia: [[`pensa`, `A roupa branca continua dobrada na cadeira, com o bilhete em cima. Ninguém mexeu.`]],
    d4: [[`pensa:worried`, `A cadeira tá vazia. A roupa branca tá em mim agora.`]],
  },

  // criado-mudo: os comprimidos (de noite quem responde é o gr_criado_noite, Noites 2 e 3)
  gr_nightstand: {
    dia: [[`pensa`, `Um copo d’água e dois comprimidos. Toda manhã aparecem de novo.`]],
  },
};
