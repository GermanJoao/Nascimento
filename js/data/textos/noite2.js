// ============================================================================
//  NOITE 2 — a porta trancada, o grampo, o alçapão e o sótão no escuro.
// ============================================================================
//  RASCUNHO: reescreva à vontade. Formato de cada fala: [`quem`, `texto`]
// ============================================================================

export const TEXTOS_NOITE2 = {
  // a 2ª fala só aparece se ele pegou o grampo na Noite 1; senão, acordaSemGrampo
  acorda: [
    [`pensa`, `Hoje ninguém destrancou nada.`],
    [`pensa`, `Mas eu ainda tenho o grampo.`],
  ],
  acordaSemGrampo: [[`pensa`, `Preciso de alguma coisa fina pra mexer na fechadura.`]],

  // porta do quarto (também vale pra Noite 3, se a Clara não abrir)
  porta: {
    semGrampo: [[`pensa`, `Trancada. Se eu tivesse alguma coisa fina, tipo um grampo…`]],
    tenta: [[`pensa`, `Devagar. Um pino de cada vez.`]],
    abriu: [[`narr`, `Clique.`], [`pensa`, `Abriu.`]],
    desistiu: [[`pensa`, `Não. Calma. Tenta de novo.`]],
    quebrou: [[`pensa:worried`, `O grampo entortou de vez. Desentorto com o dente e tento de novo depois.`]],
  },
  // reserva: grampo no criado-mudo (se ele não pegou no banheiro)
  criadoMudo: {
    acha: [[`pensa`, `Na gaveta do criado-mudo, um grampo de cabelo. Comprido, da Mãe.`]],
    vazio: [[`pensa`, `Um copo d’água. Os comprimidos eu escondi debaixo do colchão.`]],
  },
  // reserva: fósforos no fogão (se ele não pegou de dia)
  fogao: [[`pensa`, `Uma caixa de fósforos do lado do fogão. Vai comigo.`]],

  // sótão
  sotaoEntra: [
    [`narr`, `Cheiro de poeira e de alguma outra coisa. Doce. Podre.`],
    [`pensa:worried`, `Preciso ser rápido. Os fósforos não duram.`],
  ],
  // (vale pra Noite 3 também)
  semFosforos: [[`pensa:worried`, `Escuro total. Sem luz eu não acho nada aqui.`], [`pensa`, `Tinha uma caixa de fósforos perto do fogão…`]],
  // depois de mexer na viga: alguma coisa responde
  carneResponde: [
    [`narr`, `Do outro lado do sótão, no escuro, alguma coisa se mexe. Grande.`],
    [`pensa:worried`, `Não olha. Não olha. Não olha.`],
  ],
  // os registros dentro do baú (documento "registros")
  registros: [[`pensa:worried`, `Eles já fizeram isso antes. Várias vezes.`]],
  voltar: [[`pensa:worried`, `Já vi o suficiente. Volta pra cama, Arthur.`]],
};
