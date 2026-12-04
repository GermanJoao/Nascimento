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
    [`voz`, `Bom dia, querido. O café tá na mesa.`],
    [`pensa`, `Ninguém entra. Os passos vão embora pelo corredor.`],
  ],
  // muda da manhã pra tarde (depois de algumas coisas feitas)
  tarde: `A luz mudou de lado. Já é de tarde.`,
  // passou muito tempo e ele ainda não pegou a vara
  faltaAlgo: [[`pensa:worried`, `O alçapão do corredor é alto demais. Preciso de alguma coisa comprida pra puxar a cordinha. Antes do jantar.`]],

  // gaveta da cozinha: fósforos (de manhã, a Mãe está no quarto dela)
  fosforos: {
    acha: [[`pensa`, `Uma caixa de fósforos, quase cheia. Ninguém vai sentir falta.`]],
    comAMaeOlhando: [[`pensa`, `Com a Mãe aqui do lado, não dá.`]],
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
  escondeVara: [[`pensa`, `Debaixo do colchão. Ninguém olha ali.`]],
  chamaJantar: [[`voz`, `Arthur! Jantar!`]],

  // as pulseirinhas do berço (documento)
  pulseiras: [[`pensa:worried`, `Dois bebês. Ela teve dois.`]],

  // ------------------------------------------------------ conversa: Mãe
  // (no quarto dela, de manhã)
  conversaMae: {
    inicio: [
      [`mae`, `…Ah. É você.`],
      [`mae`, `Desculpa, eu não levantei hoje. Tem dia que o corpo não obedece.`],
    ],
    pergunta: [`mae`, `Você precisa de alguma coisa, querido?`],
    opcoes: [`De quem é o berço?`, `A senhora tá bem?`, `Nada.`],
    respostas: [
      [
        [`mae:open`, `…`],
        [`mae`, `Era deles. Dos dois. Eu comprei um só porque achei que eles iam gostar de dormir juntinhos.`],
        [`mae`, `E gostavam. Gostavam tanto que…`],
        [`mae`, `Deixa. Deixa isso.`],
      ],
      [
        [`mae`, `Ninguém nunca me pergunta isso.`],
        [`mae`, `Não. Não tô. Faz muito tempo que eu não tô.`],
        [`mae`, `Mas daqui a três dias passa. Ele disse que passa.`],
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
      [`clara`, `Ninguém nunca vem no meu quarto. Só a mamãe, pra ver se eu tô dormindo.`],
    ],
    pergunta: [`clara`, `Você gosta de mim? Um pouquinho?`],
    // a confiança: +1, 0, -1 (mesma ordem das opções)
    opcoes: [`Gosto.`, `Eu nem te conheço.`, `Vocês me sequestraram.`],
    confianca: [1, 0, -1],
    respostas: [
      [[`clara:stare`, `…`], [`clara`, `Ninguém nunca falou isso.`], [`pensa`, `Ela fica vermelha até a orelha.`]],
      [[`clara`, `Mas eu te conheço. Eu sei tudo de você.`], [`clara`, `Dá no mesmo.`]],
      [[`clara:stare`, `A gente te *salvou*.`], [`clara`, `Você vai entender. Papai disse que você vai entender.`]],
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
