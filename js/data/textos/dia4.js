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
    `Lavou o cabelo dele com as mãos, devagar, cantarolando.`,
    `Depois vestiu nele uma roupa branca de algodão, sem botão nenhum.`,
  ],
  acorda: [
    [`mae`, `Pronto. Tá lindo.`],
    [`mae`, `Hoje é um dia bom, querido. Pode andar pela casa. A porta do quarto tá aberta.`],
    [`pensa:worried`, `A roupa tem cheiro de guardado. Como se tivesse esperado muito tempo numa gaveta.`],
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
  chamaJantar: [[`voz`, `Arthur. Tá na hora.`]],
};

// ============================================================================
//  A VIGÍLIA — na sala de baixo do porão
// ============================================================================
export const TEXTOS_VIGILIA = {
  // o Arthur acorda zonzo na mesa de pedra
  acorda: [
    [`pensa:worried`, `Minha cabeça. O que tinha na comida?`],
    [`narr`, `Velas. Muitas. Gente de branco sentada em volta, de olho fechado, cantando baixinho.`],
    [`pensa:worried`, `Não consigo mexer as pernas.`],
  ],
  pai: [
    [`pai`, `Hoje a casa fica pronta.`],
    [`pai`, `Ele esperou do lado de fora tempo demais.`],
    [`mae`, `…`],
    [`clara`, `Vocês prometeram que não iam machucar ele.`],
    [`pai`, `Ninguém vai machucar ninguém, filha.`],
  ],
  // batidas lá em cima, a porta da frente arrombada
  leoChega: [
    [`voz`, `POLÍCIA! ABRE A PORTA!`],
    [`narr`, `O canto para. Ninguém se mexe.`],
  ],
  leo: [
    [`leo`, `Arthur? Cadê o Arthur?`],
    [`leo`, `Que porra é essa…`],
    [`leo`, `Todo mundo no chão! Mão na cabeça!`],
    [`pai:stare`, `Você chegou bem na hora.`],
  ],
  // a tela apaga; só se ouve
  leoSome: [
    [`narr`, `Eles levantam todos ao mesmo tempo.`],
    [`narr`, `Alguém derruba as velas.`],
  ],
  leoEscuro: [
    `Um tiro.`,
    `Outro.`,
    `Depois, só o barulho de gente comendo.`,
  ],
  // o nascimento (tela preta)
  nascimento: [
    `Ele não lembra de ter deitado de novo na pedra.`,
    `Lembra do calor. De alguma coisa grande demais passando por um lugar pequeno demais.`,
    `Lembra de ouvir os gritos.`,
    `Os gritos duraram muito tempo.`,
  ],
  // ele acorda depois
  depois: [
    [`pensa:worried`, `…`],
    [`pensa:worried`, `Silêncio.`],
    [`pensa:worried`, `Não sobrou ninguém.`],
  ],
  saida: [[`pensa`, `A porta da frente tá aberta. Arrombada.`]],
};
