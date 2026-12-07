// ============================================================================
//  PERSONAGENS — tamanho, desenhos e jeito de cada um
// ============================================================================
//
//  Este arquivo é seu: mude os números à vontade e recarregue a página (F5).
//  Nada aqui é código complicado, são só valores com nome.
//
//  COMO O PERSONAGEM É DESENHADO NO JOGO
//  -------------------------------------
//  Cada personagem tem só DOIS desenhos:
//    • olho aberto   (o normal)
//    • olho fechado  (aparece por um instante quando ele pisca)
//
//  Os dois precisam estar no MESMO tamanho de tela (ex.: os dois 1080×1080)
//  e com o corpo na MESMA posição, só mudando os olhos. Pose casual, parado.
//
//  O jogo sozinho:
//    1. mede onde o desenho começa e termina (ignora a parte transparente);
//    2. põe os pés exatamente no chão;
//    3. aumenta ou diminui o desenho até ficar com a altura da categoria
//       de tamanho do personagem (veja TAMANHOS logo abaixo).
//  Então você pode desenhar em qualquer resolução: não precisa acertar o
//  tamanho na mão.
//
//  O "andar" não é animação desenhada: o código balança o desenho de leve
//  (um micro wiggle), como um boneco de papel. Os números de "jeitoDeAndar"
//  controlam esse balanço.
// ============================================================================


// ----------------------------------------------------------------------------
//  TAMANHOS — altura de cada categoria, em pixels do jogo
// ----------------------------------------------------------------------------
//  A tela do jogo tem 720 px de altura. A altura vale para o personagem
//  parado no MEIO do chão (nem no fundo, nem na frente do cômodo).
//  Para todo mundo ficar maior ou menor, mude estes números.
export const TAMANHOS = {
  'criança': 200,
  'jovem': 265,
  'jovem adulto': 290,
  'adulto': 315,
  'adulto grande': 340,
};


// ----------------------------------------------------------------------------
//  PERSPECTIVA — quanto o personagem encolhe no fundo do cômodo
// ----------------------------------------------------------------------------
//  1 = tamanho normal (o de TAMANHOS).
//  fundo:  multiplicador quando ele está encostado na parede do fundo.
//  frente: multiplicador quando ele está bem na frente da tela.
//  Exemplo: fundo 0.9 = 10% menor lá atrás.
export const PERSPECTIVA = {
  fundo: 0.92,
  frente: 1.06,
};


// ----------------------------------------------------------------------------
//  OS PERSONAGENS
// ----------------------------------------------------------------------------
//  Explicação de cada campo (vale para todos):
//
//  nome           nome que aparece na caixa de diálogo.
//  tamanho        uma das categorias de TAMANHOS (escreva igualzinho).
//  ajusteAltura   ajuste fino só deste personagem (1 = normal, 1.05 = 5% maior).
//  desenhos       caminho dos PNGs. Obrigatórios: olhoAberto e olhoFechado.
//                 Poses extras (opcionais) seguem o mesmo padrão com um nome na
//                 frente: amarradoOlhoAberto / amarradoOlhoFechado = pose "amarrado".
//                 Pose extra precisa estar na mesma tela e no mesmo tamanho do
//                 desenho normal (o jogo usa a mesma escala para as duas).
//  olhandoPara    para que lado o desenho está virado: 'esquerda' ou 'direita'.
//                 (desenho de frente: use 'direita'.) O jogo espelha sozinho
//                 quando o personagem anda para o outro lado.
//  velocidade     pixels por segundo andando.
//  velocidadeDevagar  (só o Arthur) andando com Shift, em silêncio.
//
//  jeitoDeAndar   o micro wiggle:
//    tamanhoDoPasso  quantos pixels ele anda a cada passo (passo maior = balança mais devagar)
//    balanco         quantos graus o corpo tomba para cada lado a cada passo
//    pulinho         quantos pixels o corpo sobe a cada passo
//    amassado        quanto o corpo achata quando o pé bate no chão (0.03 = 3%)
//
//  parado         quando está parado:
//    respiracao      quanto o corpo "incha" ao respirar (0.01 = 1%)
//    respiracoesPorSegundo  ritmo da respiração (0.3 = uma a cada ~3 s)
//
//  piscar         de quanto em quanto tempo pisca (sorteado entre min e max),
//                 em segundos, e quanto tempo o olho fica fechado.
//
//  sombra         tamanho da sombra nos pés (1 = normal).
//
//  retratos       imagem do rosto na caixa de diálogo. "normal" é o padrão;
//                 os outros são os humores usados em textos.js
//                 (ex.: 'mae:open' usa retratos.open da Mãe).
//                 Para um humor ainda sem desenho, repita o mesmo arquivo.
// ----------------------------------------------------------------------------
export const PERSONAGENS = {

  // ------------------------------------------------------------------ Arthur
  arthur: {
    nome: 'Arthur',
    tamanho: 'jovem',
    ajusteAltura: 1,
    desenhos: {
      olhoAberto: 'assets/characters/arthur/Arthur_OlhoAberto.png',
      olhoFechado: 'assets/characters/arthur/Arthur_OlhoFechado.png',
      // sentado e amarrado na cadeira do porão (começo do jogo). Provisório:
      // montado a partir das peças antigas dele. Troque pelo seu desenho.
      amarradoOlhoAberto: 'assets/characters/arthur/Arthur_Amarrado_OlhoAberto.png',
      amarradoOlhoFechado: 'assets/characters/arthur/Arthur_Amarrado_OlhoFechado.png',
      // de camisa branca: do banho do Dia 4 em diante (vigília incluída).
      // Os capítulos ficam em ROUPA_BRANCA (logo abaixo de PERSONAGENS).
      camisaOlhoAberto: 'assets/characters/arthur/arthur_camisa_branca_OlhoAberto.png',
      camisaOlhoFechado: 'assets/characters/arthur/arthur_camisa_branca_OlhoFechado.png',
    },
    olhandoPara: 'esquerda',
    velocidade: 205,
    velocidadeDevagar: 105,
    jeitoDeAndar: { tamanhoDoPasso: 46, balanco: 2.5, pulinho: 5, amassado: 0.025 },
    parado: { respiracao: 0.012, respiracoesPorSegundo: 0.35 },
    piscar: { min: 2.5, max: 6, duracao: 0.14 },
    sombra: 1,
    retratos: {
      normal: 'assets/characters/arthur/arthur_busto.png',
      worried: 'assets/characters/arthur/arthur_busto.png', // preocupado (ainda sem desenho próprio)
      // de camisa branca (substitui o retrato nos capítulos de ROUPA_BRANCA)
      camisa: 'assets/characters/arthur/arthur_camisa_branca_portrait.png',
    },
  },

  // ------------------------------------------------------------------- Clara
  clara: {
    nome: 'Clara',
    tamanho: 'jovem',
    ajusteAltura: 0.97,
    desenhos: {
      // provisórios: montados a partir das peças antigas dela. Troque pelos seus.
      olhoAberto: 'assets/characters/daughter/Clara_OlhoAberto.png',
      olhoFechado: 'assets/characters/daughter/Clara_OlhoFechado.png',
    },
    olhandoPara: 'esquerda',
    velocidade: 120,
    jeitoDeAndar: { tamanhoDoPasso: 40, balanco: 3.5, pulinho: 6, amassado: 0.03 },
    parado: { respiracao: 0.012, respiracoesPorSegundo: 0.4 },
    piscar: { min: 2, max: 5, duracao: 0.13 },
    sombra: 1,
    retratos: {
      normal: 'assets/characters/daughter/clara_busto.png',
      stare: 'assets/characters/daughter/clara_busto_stare.png', // olhar fixo
    },
  },

  // --------------------------------------------------------------------- Mãe
  mae: {
    nome: 'Mãe',
    tamanho: 'adulto',
    ajusteAltura: 1,
    desenhos: {
      olhoAberto: 'assets/characters/parents/mae_OlhoAberto.png',
      olhoFechado: 'assets/characters/parents/mae_OlhoFechado.png',
    },
    olhandoPara: 'direita',
    velocidade: 120,
    // depressiva: passo curto e arrastado, quase sem pulinho
    jeitoDeAndar: { tamanhoDoPasso: 38, balanco: 1.8, pulinho: 2, amassado: 0.015 },
    parado: { respiracao: 0.014, respiracoesPorSegundo: 0.25 },
    piscar: { min: 3, max: 7, duracao: 0.2 },
    sombra: 1,
    retratos: {
      normal: 'assets/characters/parents/mae_portrait.png',
      open: 'assets/characters/parents/mae_portrait.png', // olhos arregalados (ainda sem desenho próprio)
    },
  },

  // --------------------------------------------------------------------- Pai
  pai: {
    nome: 'Pai',
    tamanho: 'adulto grande',
    ajusteAltura: 1,
    desenhos: {
      olhoAberto: 'assets/characters/parents/pai_OlhoAberto.png',
      olhoFechado: 'assets/characters/parents/pai_OlhoFechado.png',
    },
    olhandoPara: 'direita',
    velocidade: 120,
    // drenado: passo largo e pesado, corpo quase não balança
    jeitoDeAndar: { tamanhoDoPasso: 54, balanco: 1.2, pulinho: 3, amassado: 0.02 },
    parado: { respiracao: 0.01, respiracoesPorSegundo: 0.22 },
    piscar: { min: 4, max: 9, duracao: 0.16 },
    sombra: 1.1,
    retratos: {
      normal: 'assets/characters/parents/pai_portrait.png',
      stare: 'assets/characters/parents/pai_portrait_stare.png', // olhar fixo
    },
  },

  // -------------------------------------------------------------------- Leo
  // O policial que invade a vigília. Ainda só um desenho (sem olho fechado).
  leo: {
    nome: 'Leo',
    tamanho: 'adulto',
    ajusteAltura: 1.02,
    desenhos: {
      olhoAberto: 'assets/characters/extras/leo.png',
      olhoFechado: 'assets/characters/extras/leo.png',
    },
    olhandoPara: 'direita',
    velocidade: 190,
    jeitoDeAndar: { tamanhoDoPasso: 50, balanco: 2, pulinho: 4, amassado: 0.02 },
    parado: { respiracao: 0.016, respiracoesPorSegundo: 0.5 },
    piscar: { min: 2, max: 5, duracao: 0.14 },
    sombra: 1,
    retratos: {},
  },

  // --------------------------------------------------------------- cultista
  // As pessoas da vigília (de capuz branco). Um desenho só, sem olho fechado.
  cultista: {
    nome: '',
    tamanho: 'adulto',
    ajusteAltura: 1,
    desenhos: {
      olhoAberto: 'assets/characters/extras/cultista.png',
      olhoFechado: 'assets/characters/extras/cultista.png',
    },
    olhandoPara: 'direita',
    velocidade: 110,
    jeitoDeAndar: { tamanhoDoPasso: 44, balanco: 1.5, pulinho: 2, amassado: 0.015 },
    parado: { respiracao: 0.012, respiracoesPorSegundo: 0.3 },
    piscar: { min: 4, max: 9, duracao: 0.16 },
    sombra: 1,
    retratos: {},
  },
};


// ----------------------------------------------------------------------------
//  (daqui para baixo é só ajuda para o código; não precisa mexer)
// ----------------------------------------------------------------------------

/** Altura final (em px, no meio do chão) de um personagem. */
/** Capítulos em que o Arthur está de camisa branca (corpo e retrato). */
export const ROUPA_BRANCA = ['d4', 'vigilia'];

export function alturaDe(id) {
  // personagem que não existe: usa a altura do cultista (não quebra)
  const p = PERSONAGENS[id] || PERSONAGENS.cultista;
  const base = TAMANHOS[p.tamanho];
  if (base === undefined) {
    console.warn(`[personagens] ${id}: tamanho "${p.tamanho}" não existe em TAMANHOS. Usando "jovem".`);
    return TAMANHOS.jovem * (p.ajusteAltura || 1);
  }
  return base * (p.ajusteAltura || 1);
}

/** Nome da textura de cada desenho dentro do jogo (ex.: "mae_olhoAberto"). */
export const texturaDe = (id, qual) => `${id}_${qual}`;
