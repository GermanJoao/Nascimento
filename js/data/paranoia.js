// ============================================================================
//  PARANOIA — as coisas que o Arthur vê e ouve e que talvez não existam
// ============================================================================
//
//  Este arquivo é seu: mude à vontade e recarregue a página (F5).
//
//  Quanto mais tempo ele passa na casa, pior fica: cada capítulo tem
//    segundosDia / segundosNoite   de quanto em quanto tempo acontece algo
//                                  (média; varia um pouco pra não ficar previsível)
//    eventos                       o que pode acontecer (sorteado da lista).
//                                  Repetir um nome na lista = ele sai mais vezes.
//
//  Dentro do mesmo capítulo também vai ficando mais frequente aos poucos
//  (até 50% mais rápido depois de uns 8 acontecimentos).
//
//  OS EVENTOS
//    rangido        a casa range
//    luz            a luz pisca
//    sussurro       um sussurro baixinho (textos.js → TEXTOS_SUSSURROS.aleatorios)
//    passos         passos que ninguém deu
//    batidas        batidas numa porta
//    tv             a televisão chia (só na sala)
//    vulto          um vulto passa rápido
//    coracao        o coração dispara e a tela treme de leve
//    sussurroForte  sussurros piores (TEXTOS_SUSSURROS.fortes)
//    chamado        alguém chama o nome dele, uma fala que ninguém disse
//    sangue         uma mancha de sangue aparece na parede e some
//    pessoa         alguém da família parado olhando, longe; pisca e some
//    respiracao     uma respiração bem perto do ouvido
//    aparicao       um relance do Adão, rapidíssimo
//    tremor         a casa inteira treme, como se algo grande se mexesse embaixo
// ============================================================================

export const PARANOIA_POR_CAPITULO = {
  // a demo: no prólogo e no Dia 1 os eventos continuam como na demo
  // (cada cômodo tem os seus); aqui só o tempo vale para esses dois.
  prologo: { segundosDia: 70, segundosNoite: 22, eventos: ['passos', 'sussurro', 'luz', 'batidas', 'rangido', 'vulto'] },
  d1: { segundosDia: 70, segundosNoite: 22, eventos: ['rangido', 'luz', 'sussurro', 'rangido', 'tv'] },

  // primeira noite: coisas que ele ainda acha que imaginou
  n1: { segundosDia: 60, segundosNoite: 20, eventos: ['passos', 'sussurro', 'luz', 'rangido', 'vulto', 'batidas', 'coracao'] },
  d2: { segundosDia: 55, segundosNoite: 20, eventos: ['rangido', 'luz', 'sussurro', 'vulto', 'tv', 'coracao', 'chamado'] },

  // segunda noite: começa a ver coisas
  n2: { segundosDia: 45, segundosNoite: 17, eventos: ['passos', 'sussurro', 'sussurroForte', 'vulto', 'luz', 'coracao', 'chamado', 'sangue', 'respiracao'] },
  d3: { segundosDia: 40, segundosNoite: 17, eventos: ['vulto', 'sussurroForte', 'luz', 'coracao', 'chamado', 'sangue', 'pessoa', 'tv'] },

  // última noite: ele já não sabe o que é real
  n3: { segundosDia: 35, segundosNoite: 13, eventos: ['sussurroForte', 'sussurroForte', 'vulto', 'chamado', 'sangue', 'pessoa', 'respiracao', 'coracao', 'tremor', 'aparicao'] },
  d4: { segundosDia: 25, segundosNoite: 13, eventos: ['sussurroForte', 'pessoa', 'pessoa', 'sangue', 'chamado', 'respiracao', 'tremor', 'aparicao', 'vulto', 'luz'] },

  // depois da vigília: silêncio total
  vigilia: { segundosDia: 9999, segundosNoite: 9999, eventos: [] },
};
