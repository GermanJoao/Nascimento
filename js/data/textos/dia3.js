// ============================================================================
//  DIA 3 — faltam dois dias. A parede do porão aberta. A conversa da Clara.
// ============================================================================
//  RASCUNHO: reescreva à vontade. Formato de cada fala: [`quem`, `texto`]
// ============================================================================

export const TEXTOS_DIA3 = {
  acorda: [
    [`narr`, `Marteladas. Lá de baixo, bem lá de baixo.`],
    [`voz`, `Bom dia, querido. Hoje o papai tá ocupado, não atrapalha ele, tá?`],
    [`pensa`, `A porta ficou aberta de novo.`],
  ],
  tarde: `A luz mudou de lado. As marteladas pararam.`,
  // passou muito tempo e ele ainda não tem o pé de cabra e os lençóis
  faltaAlgo: [[`pensa:worried`, `Daqui a pouco é o jantar. Antes disso eu preciso de alguma coisa pra arrancar os pregos lá de cima. E de alguma coisa pra descer.`]],

  // porão aberto de dia
  poraoAberto: [[`pensa:worried`, `A porta do porão tá aberta. As marteladas vêm de lá.`]],
  paredeAberta: [
    [`pensa:worried`, `Quebraram a parede nova. Atrás dela tem uma escada que desce ainda mais.`],
    [`pensa`, `Era daí que vinha o zumbido.`],
  ],
  // tentou descer pelo buraco: o Pai aparece
  paiBarra: [
    [`pai:stare`, `Aí não.`],
    [`pai`, `Ainda não tá pronto. Você vai ver quando estiver.`],
    [`pai`, `Sobe.`],
  ],
  // ferramentas na prateleira: pé de cabra
  ferramentas: {
    acha: [
      [`pensa`, `As ferramentas que ele usou na parede. Martelo, talhadeira, um pé de cabra.`],
      [`pensa`, `Ele tá lá embaixo. Não vai sentir falta agora.`],
    ],
    depois: [[`pensa`, `Martelo, talhadeira. Pó de tijolo em tudo.`]],
  },
  // guarda-roupa do quarto de hóspedes: lençóis
  lencois: {
    acha: [
      [`pensa`, `Lençóis velhos na prateleira de cima. Dois. Três.`],
      [`pensa`, `Amarrando um no outro dá uma corda.`],
    ],
    depois: [[`pensa`, `Cabides vazios.`]],
  },
  chamaJantar: [[`voz`, `Jantar!`]],

  // ----------------------------------------------------- conversa: Clara
  // Se a confiança dela for alta, ela oferece ajuda (Noite 3).
  conversaClara: {
    // 1ª fala se a Clara NÃO prometeu nada no Dia 2 (troca a 1ª linha de "inicio")
    semPromessa: [`clara`, `Vem cá. Quero te mostrar uma coisa.`],
    inicio: [
      [`clara`, `Lembra que eu falei que ia te mostrar uma coisa?`],
      [`narr`, `Ela tira de baixo do travesseiro uma foto pequena, amassada. Dois bebês num berço só.`],
      [`clara`, `Essa sou eu. Esse era ele.`],
      [`clara`, `Mamãe diz que eu sempre fui a mais quieta. Que ele chorava por nós dois.`],
      [`clara`, `Aí um dia ele parou de chorar.`],
    ],
    pergunta: [`clara`, `Você acha que eu sou má?`],
    opcoes: [`Não. Você não tem culpa.`, `Não sei.`, `Acho.`],
    confianca: [1, 0, -1],
    respostas: [
      [[`clara:stare`, `…`], [`clara`, `Ninguém nunca disse isso pra mim.`]],
      [[`clara`, `Eu também não sei.`]],
      [[`clara:stare`, `…`], [`clara`, `Tá bom.`]],
    ],
    // confiança alta: ela oferece
    oferece: [
      [`clara`, `Arthur.`],
      [`clara`, `Se eu abrir a porta essa noite, você promete que não me odeia depois?`],
      [`pensa:worried`, `Ela não espera eu responder.`],
    ],
    // confiança baixa
    fria: [[`clara`, `Vai embora. Quero ficar sozinha.`]],
    depois: [[`clara`, `…`]],
  },

  // ------------------------------------------------------ conversa: Mãe
  conversaMae: {
    pergunta: [`mae`, `Você comeu, querido?`],
    opcoes: [`O que tem lá embaixo?`, `A senhora pode me ajudar?`, `Comi.`],
    respostas: [
      [[`mae:open`, `…`], [`mae`, `Lá embaixo é onde a gente espera.`], [`mae`, `Já esperei tanto que nem sei mais esperar outra coisa.`]],
      [[`mae`, `Eu?`], [`mae`, `Querido, eu não consigo ajudar nem eu mesma.`], [`narr`, `Ela ri. Não tem graça nenhuma no riso.`]],
      [[`mae`, `Que bom. Que bom.`]],
    ],
    depois: [[`mae`, `Vai descansar. Amanhã é um dia longo.`]],
  },

  conversaPai: {
    vezes: [
      [[`pai`, `Tá suado. Tá com medo?`], [`pai`, `Não precisa. O medo azeda.`]],
      [[`pai:stare`, `…`]],
    ],
  },
};
