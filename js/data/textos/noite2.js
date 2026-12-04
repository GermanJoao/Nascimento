// ============================================================================
//  NOITE 2 — a porta trancada, o grampo, o alçapão e o sótão no escuro.
// ============================================================================
//  RASCUNHO: reescreva à vontade. Formato de cada fala: [`quem`, `texto`]
// ============================================================================

export const TEXTOS_NOITE2 = {
  // a 2ª fala só aparece se ele pegou o grampo na Noite 1; senão, acordaSemGrampo
  acorda: [
    [`pensa`, `Hoje ninguém destrancou nada.`],
    [`pensa`, `Dou meu jeito.`],
  ],
  acordaSemGrampo: [[`pensa`, `Preciso de alguma coisa fina pra mexer na fechadura.`]],

  // porta do quarto (também vale pra Noite 3, se a Clara não abrir)
  porta: {
    semGrampo: [[`pensa`, `Trancada. Se eu tivesse alguma coisa fina…`]],
    tenta: [[`pensa`, `Devagar.`]],
    abriu: [[`narr`, `Clique.`], [`pensa`, `Abriu.`]],
    desistiu: [[`pensa`, `Não. Calma.`]],
    quebrou: [[`pensa:worried`, `O grampo entortou de vez. Desentorto com o dente e tento de novo depois.`]],
  },
  // reserva: grampo no criado-mudo (se ele não pegou no banheiro)
  criadoMudo: {
    acha: [[`pensa`, `Um grampo de cabelo.`]],
    vazio: [[`pensa`, `Um copo d’água. Escondi os comprimidos.`]],
  },
  // reserva: fósforos no fogão (se ele não pegou de dia)
  fogao: [[`pensa`, `Uma caixa de fósforos.`]],

  // sótão
  sotaoEntra: [
    [`narr`, `Cheiro de poeira e de alguma coisa podre.`],
    [`pensa:worried`, `Os fósforos não duram muito.`],
  ],
  // (vale pra Noite 3 também)
  semFosforos: [[`pensa:worried`, `Escuro total. Sem luz eu não acho nada aqui.`], [`pensa`, `Vi uma caixa de fósforos perto do fogão…`]],
  // depois de mexer na viga: alguma coisa responde
  carneResponde: [
    [`narr`, `Do outro lado, no escuro, alguma coisa se mexe.`],
    [`pensa:worried`, `Não olha.`],
  ],
  // os registros dentro do baú (documento "registros")
  registros: [[`pensa:worried`, `Eles já fizeram isso antes.`]],
  voltar: [[`pensa:worried`, `Já vi o suficiente.`]],
};
