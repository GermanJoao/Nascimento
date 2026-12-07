// ============================================================================
//  PUZZLES — respostas e dificuldade das mecânicas
// ============================================================================
//
//  Este arquivo é seu: mude os números à vontade e recarregue a página (F5).
//  Os TEXTOS que aparecem nos puzzles ficam em js/data/textos.js
//  (procure por "MINIGAMES" e pelos nomes de cada lugar).
//
//  Ordem dos puzzles no jogo:
//
//  NOITE (Fase 1)
//    1. Porta do porão: empurrar a chave com o arame (mira) e puxar o jornal (puxar).
//    2. Porta da frente: escolher a chave certa do molho para cada fechadura.
//
//  DIA 1
//    3. Gaveta da cozinha → chave de dar corda.
//    4. Relógio do corredor (precisa da chave) → acertar a hora → bilhete escondido.
//    5. Gaveta da estante do Pai → cadeado de números → caderno.
//
//  DEPOIS (capítulos novos, mais embaixo neste arquivo)
//    Noite 1  esconder (ronda)          Dia 2  rotina da casa
//    Noite 2  grampo + escuridão        Dia 3  rotina + confiança da Clara
//    Noite 3  finais (Fuga / Clara)     Dia 4  banho (respirar) + jantar (cuspir)
//                                       Vigília  correias (não tem como vencer)
// ============================================================================

export const PUZZLES = {

  // --------------------------------------------------------------------------
  //  1. PORTA DO PORÃO (noite)
  // --------------------------------------------------------------------------
  portaPorao: {
    // ETAPA 1 — "mira": um marcador vai e volta numa barra; aperte E quando
    // ele estiver em cima da faixa clara.
    mira: {
      acertos: 3,          // quantos acertos para a chave cair
      idasPorSegundo: 0.9, // velocidade do marcador (maior = mais difícil)
      faixa: 0.18,         // largura da faixa certa (0.18 = 18% da barra)
      barulhoAoErrar: 0.12, // quanto enche a barra de barulho a cada erro (1 = cheia)
    },
    // ETAPA 2 — "puxar": segure E para puxar o jornal. Segurando, a tensão sobe;
    // soltando, ela desce. Tensão no máximo = a chave escorrega e recomeça.
    puxar: {
      segundosPuxando: 3,     // tempo total segurando E para trazer a chave
      tensaoSobePorSegundo: 0.55, // quão rápido a tensão enche (1 = cheia em 1 s)
      tensaoDescePorSegundo: 0.8, // quão rápido ela esvazia ao soltar
      barulhoAoEscorregar: 0.1,
    },
  },

  // --------------------------------------------------------------------------
  //  2. PORTA DA FRENTE (noite, com o molho de chaves)
  // --------------------------------------------------------------------------
  //  "chaves" são as opções do menu. Em cada fechadura, "chave" diz qual delas
  //  serve (pelo número da posição na lista, contando do 0) ou null = nenhuma
  //  serve (na última, nenhuma serve: é ali que o Pai pega o Arthur).
  //  As descrições das chaves e das fechaduras estão em textos.js.
  portaDaFrente: {
    fechaduras: [
      { chave: 0 },   // 1ª fechadura: a chave redonda
      { chave: 1 },   // 2ª fechadura: a chave comprida
      { chave: null }, // 3ª fechadura: nenhuma entra
    ],
    barulhoChaveErrada: 0.15,
    barulhoChaveCerta: 0.12,
  },

  // --------------------------------------------------------------------------
  //  4. RELÓGIO DO CORREDOR (dia)
  // --------------------------------------------------------------------------
  //  Hora que abre o compartimento. Pista: o bilhete da cadeira ("Jantar às nove").
  relogio: {
    hora: 9,
    minuto: 0,
    passoDosMinutos: 5, // ←→ mudam os minutos de 5 em 5
  },

  // --------------------------------------------------------------------------
  //  5. CADEADO DA GAVETA DO PAI (dia)
  // --------------------------------------------------------------------------
  //  Pista: bilhete do relógio "primeiro o dia, depois quantos à mesa"
  //  → dia 30 circulado no calendário + mesa posta pra 5 = 3 0 5.
  //  Pode ter quantos números quiser (cada número vira uma rodinha).
  cadeado: {
    codigo: [3, 0, 5],
  },

  // --------------------------------------------------------------------------
  //  GRAMPO (Noites 2 e 3): abrir a porta do quarto por dentro
  // --------------------------------------------------------------------------
  //  Cada pino tem um "ponto certo" escondido. ← → mexe o grampo; quanto mais
  //  perto do ponto, mais a barra de "sentir" treme. Segure E para girar:
  //  no ponto certo o pino sobe; fora dele o grampo entorta (e faz barulho).
  grampo: {
    pinos: 3,             // quantos pinos
    tolerancia: 0.07,     // largura do ponto certo (0.07 = 7% do caminho)
    passo: 0.025,         // quanto o grampo anda a cada toque em ← →
    entortadasMax: 4,     // entortou isso tudo = o grampo quebra (desiste)
    barulhoAoEntortar: 0.08,
  },

  // --------------------------------------------------------------------------
  //  ESCURIDÃO (sótão): fósforos
  // --------------------------------------------------------------------------
  escuro: {
    fosforosNaCaixa: 8,     // quantos vêm na caixa
    segundosPorFosforo: 16, // quanto dura cada um
    raioComFosforo: 380,    // tamanho da luz (px)
    raioNoEscuro: 70,       // sem fósforo: quase nada
    escuridao: 0.97,        // 1 = preto total fora da luz
  },

  // --------------------------------------------------------------------------
  //  RONDA (noites): alguém vem vindo
  // --------------------------------------------------------------------------
  ronda: {
    segundosParaEsconder: 6,
  },

  // --------------------------------------------------------------------------
  //  ROTINA DA CASA (dias 2 e 3)
  // --------------------------------------------------------------------------
  //  A manhã vira tarde depois de tantas interações (ou quando um evento força).
  //  Quem está em qual cômodo em cada hora fica em js/data/rotina.js.
  rotina: {
    interacoesAteATarde: 7,
  },

  // --------------------------------------------------------------------------
  //  FINAIS
  // --------------------------------------------------------------------------
  finais: {
    // confiança da Clara (sobe e desce nas escolhas das conversas).
    // A partir deste número, na última noite ela aparece para soltar o Arthur.
    // Hoje dá pra ganhar no máximo 3 (a resposta boa no Dia 2 e no Dia 3, e
    // montar a foto rasgada no Dia 3 com a Clara no quarto);
    // cada vez que ele é pego de noite perde 1. Se aumentar este número,
    // crie mais escolhas que dão confiança (textos/dia2.js, dia3.js).
    confiancaDaClara: 2,
    // easter egg da Mãe (final de fuga): em quais dias o Arthur precisa ter
    // falado com ela para ela aparecer no sótão.
    diasFalandoComAMae: ['d1', 'd2', 'd3'],
  },

  // ==========================================================================
  //  PUZZLES DO JOGO COMPLETO (um por momento da história)
  // ==========================================================================
  //  Cada um diz qual minigame usa (ver js/ui/minigames.js) e os números.
  //  Os textos (título, dica, avisos) ficam em textos.js → TEXTOS_MINIGAMES,
  //  com o mesmo nome deste bloco. "barulho…" = quanto enche a barra de
  //  barulho a cada erro (só de noite).

  // Noite 1 — atrás da cortina, enquanto a Mãe está no banheiro
  respirarBox: { minigame: 'respirar', segundos: 14, arPorSegundo: 0.13, recuperaPorSegundo: 0.45, perigoACada: [1.5, 3.5], perigoDura: 2.2, chances: 2 }, // chances: quantas vezes ela pode ouvir antes de achar ele
  // Noite 1 — puxar a coisa presa no ralo (devagar)
  ralo: { minigame: 'puxar', segundosPuxando: 3.5, tensaoSobePorSegundo: 0.55, tensaoDescePorSegundo: 0.7, barulhoAoEscorregar: 0.12 },

  // Dia 2 — caixinha de música escondida no berço (repetir a melodia)
  caixinha: { minigame: 'sequencia', simbolos: ['♪', '♫', '♩', '♬'], rodadas: 3, tamanhoInicial: 3, msPorSimbolo: 600, notas: true },
  // Dia 2 — separar os comprimidos da Mãe na ordem que ela fala
  comprimidos: { minigame: 'sequencia', simbolos: ['●', '◆', '▲', '■'], rodadas: 2, tamanhoInicial: 4, msPorSimbolo: 700 },
  // Dia 2 — tirar a vara do guarda-roupa sem bater os cabides
  cabides: { minigame: 'firme', segundos: 5, faixa: 0.34, forca: 0.45, velocidade: 0.9, errosMax: 3 },

  // Noite 2 — puxar a cordinha do alçapão devagar (rápido demais = estrondo)
  cordinha: { minigame: 'puxar', segundosPuxando: 3, tensaoSobePorSegundo: 0.5, tensaoDescePorSegundo: 0.8, barulhoAoEscorregar: 0.15 },
  // Noite 2 — cortar a fita da caixa "BEBÊ 2" com o grampo
  fita: { minigame: 'mira', acertos: 4, idasPorSegundo: 1.1, faixa: 0.2, barulhoAoErrar: 0.08 },
  // Noite 2 — cadeado de desenhos do baú. A pista está nas caixas do sótão.
  //   simbolos: os desenhos possíveis da rodinha; codigo: a posição de cada
  //   desenho certo nessa lista (0 = o primeiro).
  bau: { minigame: 'cadeado', simbolos: ['☾', '✶', '◉', '△', '✝', '≈'], codigo: [0, 2, 3] },

  // Dia 3 — montar a foto rasgada no quarto da Clara
  //   (ganha 1 de confiança da Clara se ela estiver no quarto)
  foto: { minigame: 'quebracabeca', imagem: 'assets/documents/photo_vigil.png', lado: 3 },
  // Dia 3 — tirar o pé de cabra da prateleira sem derrubar as ferramentas
  prateleira: { minigame: 'firme', segundos: 5, faixa: 0.3, forca: 0.6, velocidade: 0.9, errosMax: 3 },
  // Dia 3 — os nós dos lençóis (a ordem das voltas)
  nos: { minigame: 'sequencia', simbolos: ['↑', '→', '↓', '←'], rodadas: 3, tamanhoInicial: 3, msPorSimbolo: 550 },

  // Noite 3 — arrancar os pregos da claraboia com o pé de cabra
  pregos: { minigame: 'mira', acertos: 5, idasPorSegundo: 1.3, faixa: 0.18, barulhoAoErrar: 0.12 },
  // Noite 3 — descer pelos lençóis no vento
  descer: { minigame: 'firme', segundos: 7, faixa: 0.3, forca: 0.75, velocidade: 1, errosMax: 3 },

  // Dia 4 — o banho: prender a respiração quando ela afunda a cabeça dele
  respirarBanho: { minigame: 'respirar', segundos: 10, arPorSegundo: 0.16, recuperaPorSegundo: 0.5, perigoACada: [1.2, 2.5], perigoDura: 2.6 },
  // Dia 4 — no jantar, cuspir a comida quando ninguém está olhando
  cuspir: { minigame: 'mira', acertos: 3, idasPorSegundo: 1, faixa: 0.16 },

  // Vigília — as correias da mesa de pedra (não tem como vencer: acaba sozinho)
  correias: { minigame: 'mira', acertos: 40, idasPorSegundo: 1.6, faixa: 0.12, limiteSegundos: 9 },
};
