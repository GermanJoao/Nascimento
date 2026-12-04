// ============================================================================
//  DIA 4 — falta um dia. O banho, a roupa branca. A vigília.
// ============================================================================
//  RASCUNHO: reescreva à vontade. Formato de cada fala: [`quem`, `texto`]
//  As linhas soltas (sem quem) aparecem na tela preta, uma por vez.
// ============================================================================

export const TEXTOS_DIA4 = {
  // tela preta (banho)
  banho: [
    `A Mãe encheu a banheira de manhã.`,
    `Lavou o cabelo dele com as mãos, devagar.`,
    `Depois vestiu nele uma roupa branca de algodão.`,
  ],
  acorda: [
    [`mae`, `Pronto.`],
    [`mae`, `Hoje vai ser um bom dia. Pode andar pela casa.`],
    [`pensa:worried`, `A roupa tem cheiro de guardado. Como se tivesse esperado numa gaveta.`],
  ],

  // as últimas conversas
  conversaClara: [
    [`clara`, `Você tá bonito.`],
    [`clara:stare`, `…`],
    [`clara`, `Eu vou estar lá. Do seu lado. Prometo.`],
  ],
  conversaMae: [
    [`mae`, `Eu tirei a roupa da gaveta hoje de manhã. Fazia tanto tempo.`],
    [`mae`, `Ficou um pouquinho grande. Ele ia crescer, sabe.`],
  ],
  conversaPai: [
    [`pai`, `Hoje às nove.`],
    [`pai`, `Come alguma coisa antes. Ou não. Tanto faz agora.`],
  ],
  // da 2ª vez em diante
  conversaClaraDepois: [[`clara:stare`, `…`], [`clara`, `Não me olha assim.`]],
  conversaMaeDepois: [[`mae`, `Deixa eu arrumar sua gola.`], [`narr`, `Ela arruma. Não tinha nada torto.`]],
  conversaPaiDepois: [[`pai`, `Nove horas, Arthur.`]],
  portaDaFrente: [[`pensa`, `Três fechaduras e a corrente. Todas fechadas. Hoje mais do que nunca.`]],
  mesa: [[`pensa`, `A mesa já tá posta. Cinco pratos.`]],
  chamaJantar: [[`voz`, `Tá na hora.`]],
};

// ============================================================================
//  A VIGÍLIA — na sala de baixo do porão
// ============================================================================
export const TEXTOS_VIGILIA = {
  // o Arthur acorda zonzo na mesa de pedra
  acorda: [
    [`pensa:worried`, `Minha cabeça.`],
    [`narr`, `Velas.`],
    [`pensa:worried`, `Não consigo mexer as pernas.`],
  ],
  pai: [
    [`pai`, `Hoje a casa fica pronta.`],
    [`pai`, `Ele esperou tempo demais.`],
    [`mae`, `…`],
    [`clara`, `Vai machucar ele.`],
    [`pai`, `Ninguém vai machucar ninguém.`],
  ],
  // batidas lá em cima, a porta da frente arrombada
  leoChega: [
    [`voz`, `POLÍCIA! ABRE A PORTA!`],
    [`narr`, `Ninguém se mexe.`],
  ],
  leo: [
    [`leo`, `Arthur? Cadê o Arthur?`],
    [`leo`, `Que porra é essa…`],
    [`leo`, `Todo mundo no chão!`],
    [`pai:stare`, `E quem é você? meu deus... tirem esse cara daqui.`],
  ],
  // a tela apaga; só se ouve
  leoSome: [
    [`narr`, `Eles vão todos ao mesmo tempo.`],
    [`narr`, `Alguém derruba as velas.`],
  ],
  leoEscuro: [
    `Um tiro.`,
    `Outro.`,
    `carne rasgando.`,
  ],
  // o nascimento (tela preta)
  nascimento: [
    `Ele não lembra de ter deitado de novo na pedra.`,
    `Lembra do calor. De alguma coisa grande demais passando por um lugar pequeno demais. De alguma coisa grande demais passando por um lugar pequeno demais.`,
    `Lembra de ouvir os gritos.`,
    `Os gritos duraram muito tempo.`,
  ],
  // ele acorda depois
  depois: [
    [`pensa:worried`, `…`],
    [`pensa:worried`, `Silêncio.`],
    [`pensa:worried`, `Meu deus.`],
  ],
  saida: [[`pensa`, `A porta da frente tá arrombada.`]],
};
