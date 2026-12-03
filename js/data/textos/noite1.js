// ============================================================================
//  NOITE 1 — a porta do quarto aparece aberta. O banheiro.
// ============================================================================
//  RASCUNHO: reescreva à vontade. Formato de cada fala: [`quem`, `texto`]
//  quem: arthur, pensa, narr, voz, mae, pai, clara (com :humor, ex.: mae:open)
// ============================================================================

export const TEXTOS_NOITE1 = {
  acorda: [
    [`pensa:worried`, `Não dá pra dormir. Essa casa faz barulho demais pra uma casa onde todo mundo dorme.`],
    [`narr`, `Um clique na fechadura.`],
    [`narr`, `A porta abre um palmo. Do outro lado, ninguém.`],
    [`pensa:worried`, `Alguém destrancou. E foi embora.`],
  ],
  avisoPorta: `A porta ficou aberta.`,

  // corredor
  banheiroAberto: [[`pensa`, `A porta do banheiro tá encostada. Escorre uma luz fraca por baixo.`]],
  alcapaoBarulho: [[`narr`, `Lá em cima, alguma coisa se arrasta. Para. Se arrasta de novo.`]],

  // banheiro (o resto do banheiro está em casa.js)
  achaGrampo: [
    [`pensa`, `Remédio. Muito remédio. Quase tudo no nome de Nathália.`],
    [`pensa`, `E um grampo de cabelo, entortado na ponta. Alguém já usou isso pra abrir alguma coisa.`],
  ],

  // a ronda: a Mãe entra no banheiro
  avisoRonda: `Passos no corredor. Se esconda.`,
  rondaPassou: [
    [`narr`, `A Mãe entra. Não acende a luz.`],
    [`narr`, `Ela senta no chão, encostada na banheira, a dois passos da cortina.`],
    [`mae`, `…`],
    [`mae`, `Semana que vem era aniversário deles. Dos dois.`],
    [`mae`, `A Clara não lembra. Era pequena demais. Melhor assim.`],
    [`mae`, `Eu lembro. Lembro do barulho que fez.`],
    [`mae`, `…`],
    [`mae`, `Às vezes eu acho que se eu ficar bem quietinha, ele me leva também. E aí acaba.`],
    [`narr`, `Ela fica ali um tempo. Depois levanta, lava o rosto sem olhar pra cima e sai.`],
  ],
  depoisDaRonda: [[`pensa:worried`, `Preciso voltar pro quarto antes que alguém perceba.`]],

  // fim da noite
  dormir: {
    pergunta: [`pensa`, `Deitar e fingir que dormiu?`],
    opcoes: [`Deitar`, `Ainda não`],
  },
  deitou: [[`pensa`, `Fechei os olhos. Não dormi.`]],
};
