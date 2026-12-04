// ============================================================================
//  CAPÍTULOS — o que aparece na tela preta entre um capítulo e outro
// ============================================================================
//
//  Este arquivo é seu: mude à vontade e recarregue a página (F5).
//  Cada linha aparece sozinha, uma depois da outra.
//
//  JANTARES: as linhas do fim de cada dia (antes da noite começar).
//  VIRADAS: o título do capítulo que vai começar.
//  PEGO: quando alguém pega o Arthur de noite (Noites 1, 2 e 3).
//    A noite acaba ali mesmo e o dia seguinte começa.
// ============================================================================

export const VIRADAS = {
  n1: [`Primeira noite.`],
  d2: [`Faltam três dias.`],
  n2: [`Segunda noite.`],
  d3: [`Faltam dois dias.`],
  n3: [`Terceira noite.`],
  d4: [`Falta um dia.`],
  vigilia: [`Nove horas.`],
};

// O jantar do Dia 1 continua em textos.js (TEXTOS_FASE2.final.linhas).
export const JANTARES = {
  d2: [
    `O jantar foi servido às nove.`,
    `A Mãe não comeu nada.`,
    `O Pai comeu o prato dela também.`,
  ],
  d3: [
    `O jantar foi servido às nove.`,
    `Ninguém falou.`,
    `Lá embaixo, alguma coisa raspava a parede.`,
  ],
  d4: [
    `O jantar foi servido às nove.`,
    `Só ele comeu. Os outros ficaram olhando.`,
    `A comida tinha um gosto amargo no fundo.`,
  ],
};

// Pego de noite (Noites 1, 2, 3). "apagou" é a linha depois que a tela escurece.
export const PEGO = {
  mae: [
    [`mae:open`, `…Arthur.`],
    [`mae`, `Não era pra você estar aqui, querido.`],
    [`mae`, `Volta pra cama. Eu não conto pra ninguém.`],
    [`narr`, `Ela leva ele de volta pelo braço. A mão dela tá gelada.`],
  ],
  pai: [
    [`pai:stare`, `De novo.`],
    [`arthur:worried`, `Eu só ia no banheiro.`],
    [`pai`, `Eu não perguntei nada.`],
    [`narr`, `Ele arrasta o Arthur de volta pro quarto. Não aperta. Não precisa.`],
  ],
  // (pai) 1ª fala quando é a primeira vez que o Pai pega ele; a resposta do
  // Arthur fora do banheiro. O jogo troca sozinho.
  paiPrimeiraVez: [`pai:stare`, `Onde você pensa que vai?`],
  paiDesculpaForaDoBanheiro: [`arthur:worried`, `Eu só tava com sede.`],
  clara: [
    [`clara:stare`, `Eu sabia que você ia sair.`],
    [`clara`, `Volta. Se o papai te vê, ele fica bravo comigo também.`],
    [`narr`, `Ela leva ele de volta, fecha a porta do quarto dele e fica do lado de fora. Dá pra ouvir ela respirando.`],
  ],
  apagou: [[`pensa`, `Ouvi a chave girar duas vezes.`]],
};
