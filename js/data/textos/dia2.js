// ============================================================================
//  DIA 2 — faltam três dias. A Mãe no quarto dela. O berço.
// ============================================================================
//  RASCUNHO: reescreva à vontade. Formato de cada fala: [`quem`, `texto`]
//  Escolhas: pergunta = [quem, texto]; opcoes = os botões, NA MESMA ORDEM das
//  respostas logo abaixo (a 1ª opção leva à 1ª resposta e assim por diante).
// ============================================================================

export const TEXTOS_DIA2 = {
  acorda: [
    [`narr`, `A chave gira. A porta abre sozinha.`],
    [`voz`, `Bom dia, o café tá na mesa.`],
    [`pensa`, `Ninguém entra.`],
  ],
  // muda da manhã pra tarde (depois de algumas coisas feitas)
  tarde: `A luz mudou de lado. Já é de tarde.`,
  // passou muito tempo e ele ainda não pegou a vara
  faltaAlgo: [[`pensa:worried`, `O alçapão é alto demais. Preciso de alguma coisa comprida pra puxar a cordinha.`]],

  // gaveta da cozinha: fósforos (de manhã, a Mãe está no quarto dela)
  fosforos: {
    acha: [[`pensa`, `Uma caixa de fósforos, quase cheia.`]],
    comAMaeOlhando: [[`pensa`, `Não com a mãe aqui.`]],
    depois: [[`pensa`, `Talher, pano de prato, elástico de dinheiro.`]],
  },

  // guarda-roupa dos pais: a vara (só quando a Mãe sai do quarto, de tarde)
  vara: {
    comAMae: [[`pensa`, `Não com ela aqui.`]],
    acha: [
      [`pensa`, `No fundo do guarda-roupa, atrás dos casacos, uma vara comprida com um gancho na ponta.`],
      [`pensa`, `É a vara do alçapão.`],
    ],
  },
  // levou a vara pro quarto: esconde e logo é hora do jantar
  escondeVara: [[`pensa`, `Debaixo do colchão.`]],
  chamaJantar: [[`voz`, `Arthur! Jantar!`]],

  // as pulseirinhas do berço (documento)
  pulseiras: [[`pensa:worried`, `Ela teve dois.`]],

  // ------------------------------------------------------ conversa: Mãe
  // (no quarto dela, de manhã)
  conversaMae: {
    inicio: [
      [`mae`, `…Ah. É você.`],
      [`mae`, `Desculpa, eu não levantei hoje. Tem dia que não da.`],
    ],
    pergunta: [`mae`, `Você precisa de alguma coisa, querido?`],
    opcoes: [`De quem é o berço?`, `A senhora tá bem?`, `Nada.`],
    respostas: [
      [
        [`mae:open`, `…`],
        [`mae`, `Era deles. Eu comprei um só, achei que eles iam gostar de dormir juntos.`],
        [`mae`, `E gostavam. Gostavam tanto…`],
        [`mae`, `Deixa. Deixa isso.`],
      ],
      [
        [`mae`, `Ninguém nunca me pergunta isso.`],
        [`mae`, `Faz muito tempo que eu não tô.`],
        [`mae`, `Mas daqui a três dias passa.`],
      ],
      [[`mae`, `Tá bom. Fecha a porta quando sair, tá?`]],
    ],
    depois: [[`mae`, `Vai brincar com a Clara, vai. Ela gosta de você.`]],
    naCozinha: [[`mae`, `Tô fazendo a janta. Hoje vai ter carne.`]],
  },

  // ----------------------------------------------------- conversa: Clara
  // A escolha mexe na confiança dela (escondida). Ver puzzles.js → finais.
  conversaClara: {
    inicio: [
      [`clara`, `Você veio!`],
      [`clara`, `Só a mamãe vem aqui no quarto.`],
    ],
    pergunta: [`clara`, `Você gosta de mim? Um pouquinho?`],
    // a confiança: +1, 0, -1 (mesma ordem das opções)
    opcoes: [`Gosto.`, `nem te conheço, mano.`, `Vocês me sequestraram.`],
    confianca: [1, 0, -1],
    respostas: [
      [[`clara:stare`, `…`], [`clara`, `Ninguém nunca falou isso.`], [`pensa`, `Ela fica vermelha até a orelha.`]],
      [[`clara`, `Mas eu te conheço. conheço sim.`], [`clara`, `Dá no mesmo.`]],
      [[`clara:stare`, `A gente te *salvou*.`], [`clara`, `Você vai entender.`]],
    ],
    depois: [[`clara`, `Amanhã eu te mostro uma coisa. Se você for legal.`]],
  },

  // ------------------------------------------------------- conversa: Pai
  conversaPai: {
    vezes: [
      [[`pai`, `Dormiu bem?`], [`arthur:worried`, `Não.`], [`pai`, `Vai dormir menos ainda. Aproveita.`]],
      [[`pai:stare`, `…`]],
    ],
  },
};
