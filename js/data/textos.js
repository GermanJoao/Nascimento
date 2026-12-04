// ============================================================================
//  TEXTOS — todas as falas, pensamentos, documentos e textos da interface
// ============================================================================
//
//  Este arquivo é seu: mude qualquer texto e recarregue a página (F5).
//  O código do jogo (story.js) só decide QUANDO cada texto aparece; o QUE
//  aparece está todo aqui.
//
//  COMO LER UMA FALA
//  -----------------
//    [`quem`, `o que diz`]
//
//  Os textos ficam entre crases (`assim`), então pode usar aspas "duplas",
//  'simples' e apóstrofo à vontade dentro deles. Só não use crase dentro.
//
//  Uma lista de falas aparece uma depois da outra (o jogador aperta E entre elas):
//    [
//      [`clara`, `Oi!`],
//      [`arthur:worried`, `Me deixa ir embora.`],
//    ]
//  Pode adicionar, apagar ou reordenar falas dentro de uma lista à vontade.
//
//  QUEM FALA
//  ---------
//    `pensa`            pensamento do Arthur (texto em itálico, nome "Arthur")
//    `pensa:worried`    pensamento do Arthur, com o retrato preocupado
//    `arthur`           o Arthur falando em voz alta
//    `arthur:worried`   o Arthur falando, preocupado
//    `clara`, `clara:stare`   a Clara (normal / olhar fixo)
//    `mae`, `mae:open`        a Mãe (normal / olhos arregalados)
//    `pai`, `pai:stare`       o Pai (normal / olhar fixo)
//    `voz`              alguém fora da cena (nome "???")
//    `narr`             narração, sem nome e sem retrato
//
//  O que vem depois dos dois-pontos é o "humor": escolhe o retrato.
//  Os retratos ficam em js/data/personagens.js (campo "retratos").
//
//  DESTAQUE
//  --------
//  Texto entre *asteriscos* aparece em vermelho.  Ex.: `Vamos pra *sua* cama.`
//
//  "VEZES"
//  -------
//  Algumas coisas mudam conforme quantas vezes o Arthur já mexeu nelas.
//  Elas têm uma lista "vezes": a 1ª lista é a 1ª vez, a 2ª é a 2ª vez, e
//  assim por diante. Depois da última, repete a última.
//  Pode colocar quantas vezes quiser.
// ============================================================================


// ============================================================================
//  INTERFACE — menus, avisos e botões
// ============================================================================
export const TEXTOS_INTERFACE = {
  carregando: `abrindo a casa…`,
  erroPhaser: `Não foi possível carregar o Phaser (lib/phaser.min.js).`,
  // {arquivos} é trocado pela lista de arquivos que falharam
  erroArquivos: `Alguns arquivos não carregaram ({arquivos}). Rode o jogo por um servidor.`,
  // {erro} é trocado pela mensagem técnica do erro
  erroEvento: `Erro no evento: {erro}`,
  erro: `Erro: {erro}`,
  // o jogo salvo não deu pra abrir (corrompido ou de outra versão)
  saveInvalido: `Não deu pra abrir o jogo salvo. Comece de novo.`,

  // tela inicial
  titulo: {
    comecar: `Começar`,
    continuar: `Continuar`,
    telaCheia: `Tela cheia`,
    modoLeveLigado: `Modo leve: ligado`,
    modoLeveDesligado: `Modo leve: desligado`,
    toqueLigado: `Controles de toque: ligados`,
    toqueDesligado: `Controles de toque: desligados`,
    leonardo: `Leonardo`,
    dica: `Use fones de ouvido. Teclado recomendado.`,
  },

  // menu de pausa (Esc)
  pausa: {
    titulo: `Pausa`,
    continuar: `Continuar`,
    documentos: `Documentos encontrados`,
    semDocumentos: `Nenhum documento ainda.`,
    volume: `Volume`,
    telaCheia: `Tela cheia`,
    voltarTitulo: `Voltar ao título`,
    // pode usar <br> para quebrar linha
    dica: `A D / ← → andar · W S profundidade · Shift devagar · E interagir<br>O jogo salva sozinho ao trocar de cômodo.`,
  },

  // leitor de documentos
  leitor: {
    dica: `↑ ↓ para rolar · ← → para virar · E ou Esc para fechar`,
  },

  // dica de controles que aparece no começo do dia (HTML: <kbd> desenha a tecla)
  dicaControles: `<kbd>A</kbd><kbd>D</kbd> / <kbd>←</kbd><kbd>→</kbd> andar &nbsp; <kbd>W</kbd><kbd>S</kbd> profundidade<br><kbd>E</kbd> interagir &nbsp; <kbd>Shift</kbd> devagar &nbsp; <kbd>Esc</kbd> pausa`,

  // Fase 1: barra de barulho e minigame das cordas
  barulho: `barulho`,
  cordas: {
    titulo: `Forçar as cordas`,
    dica: `Alterne A e D no ritmo da pulsação. Força demais faz barulho.`,
  },

  // botão do controle de toque
  toqueDevagar: `devagar`,

  // cartão do final
  final: {
    subtitulo: `fim`,
    obrigado: `Obrigado por jogar.`,
    voltarTitulo: `Voltar ao título`,
    // aparece pequeno no fim (a licença do sangue pede o crédito)
    creditos: `Sangue: "Bloodsplatter FX Pack" © 2020 Mia Rosado (BlueRoseSonata), CC-BY 4.0<br>Adão: arte de Alekspunk12 · sons CC0: OpenGameArt e Kenney`,
  },

  // aparece em cima da pessoa quando o Arthur chega perto
  falarCom: {
    clara: `Falar com a Clara`,
    mae: `Falar com a Mãe`,
    pai: `Falar com o Pai`,
  },

  // nome de quem fala sem aparecer (`voz`). Os outros nomes ficam em personagens.js
  nomeVoz: `???`,

  // jogo completo: esconder, ronda e escuridão
  escondido: `Escondido. Não se mexa.`,
  sairDoEsconderijo: `Sair`,
  alguemVindo: `Alguém tá vindo. Se esconda.`,
  escuro: {
    acendeu: `Você acendeu um fósforo. ({n} na caixa)`,
    acabou: `Acabaram os fósforos.`,
  },
};


// ============================================================================
//  ITENS — nome de cada item no inventário (Fase 1)
// ============================================================================
//  Também é o aviso que aparece quando o Arthur pega o item.
export const TEXTOS_ITENS = {
  jornal: `Jornal velho`,
  arame: `Cabide de arame`,
  chave_porao: `Chave do porão`,
  molho: `Molho de chaves`,
  key: `Chave de dar corda`,
  // jogo completo
  grampo: `Grampo de cabelo`,
  fosforos: `Caixa de fósforos`,
  vara: `Vara com gancho`,
  pe_de_cabra: `Pé de cabra`,
  lencois: `Lençóis`,
};


// ============================================================================
//  LUGARES — nome de cada cômodo e o rótulo de cada coisa clicável
// ============================================================================
//  "nome" aparece quando o Arthur entra no cômodo.
//  "coisas" é o texto que aparece ao lado do [E] quando ele chega perto.
export const TEXTOS_LUGARES = {
  basement: {
    nome: `Porão`,
    coisas: {
      bs_ropes: `Forçar as cordas`,
      bs_boxes: `Caixas`,
      bs_shelf: `Prateleira`,
      bs_window: `Janela`,
      bs_chair: `Cadeira`,
      bs_heater: `Aquecedor`,
      bs_wall: `Parede de tijolos`,
      bs_mattress: `Colchonete`,
      bs_stairs: `Escada`,
      bs_escada: `Escada`,
      bs_buraco: `Buraco na parede`,
      bs_ferramentas: `Caixa de ferramentas`,
    },
  },
  guestroom: {
    nome: `Quarto de hóspedes`,
    coisas: {
      gr_window: `Janela`,
      gr_nightstand: `Criado-mudo`,
      gr_mirror: `Marca na parede`,
      gr_bed: `Cama`,
      gr_drawings: `Desenhos`,
      gr_wardrobe: `Guarda-roupa`,
      gr_chair: `Cadeira`,
      gr_door: `Porta`,
      gr_dormir: `Deitar`,
      gr_criado_noite: `Criado-mudo`,
    },
  },
  hallway: {
    nome: `Corredor`,
    coisas: {
      hw_door_guest: `Quarto de hóspedes`,
      hw_photo_family: `Foto de família`,
      hw_photo_old: `Foto antiga`,
      hw_door_clara: `Quarto da Clara`,
      hw_sampler: `Bordado`,
      hw_clock: `Relógio`,
      hw_door_bath: `Banheiro`,
      hw_phone: `Telefone`,
      hw_arch: `Sala de estar`,
      hw_door_pais: `Quarto dos pais`,
      hw_alcapao: `Alçapão`,
    },
  },
  clara_room: {
    nome: `Quarto da Clara`,
    coisas: {
      cr_door: `Corredor`,
      cr_bed: `Pelúcias`,
      cr_window: `Janela`,
      cr_shrine: `Mural de fotos`,
      cr_dollhouse: `Casa de bonecas`,
      cr_poster: `Pôster`,
      cr_desk: `Escrivaninha`,
    },
  },
  livingroom: {
    nome: `Sala de estar`,
    coisas: {
      lr_arch: `Corredor`,
      lr_tv: `Televisão`,
      lr_sofa: `Sofá`,
      lr_table: `Mesinha`,
      lr_portrait: `Retrato`,
      lr_bookshelf: `Estante do pai`,
      lr_window: `Janela`,
      lr_front_door: `Porta da frente`,
      lr_door_kitchen: `Cozinha`,
    },
  },
  kitchen: {
    nome: `Cozinha`,
    coisas: {
      kt_door: `Sala de estar`,
      kt_hook: `Ganchos`,
      kt_drawer: `Gaveta`,
      kt_stove: `Fogão`,
      kt_table: `Mesa posta`,
      kt_jars: `Potes`,
      kt_calendar: `Calendário`,
      kt_fridge: `Geladeira`,
      kt_basement: `Porta do porão`,
      kt_fogao_noite: `Fogão`,
    },
  },

  // ------------------------------------------------- jogo completo
  bathroom: {
    nome: `Banheiro`,
    coisas: {
      ba_door: `Corredor`,
      ba_espelho: `Espelho`,
      ba_armario: `Armarinho`,
      ba_ralo: `Ralo`,
      ba_teto: `Mancha no teto`,
      ba_banheira: `Banheira`,
      ba_box: `Esconder atrás da cortina`,
    },
  },
  parents_room: {
    nome: `Quarto dos pais`,
    coisas: {
      pq_door: `Corredor`,
      pq_comoda: `Cômoda`,
      pq_retrato: `Retrato`,
      pq_cama: `Cama`,
      pq_janela: `Janela`,
      pq_desenho: `Desenho`,
      pq_berco: `Berço`,
      pq_guarda: `Guarda-roupa`,
      pq_espelho: `Espelho`,
    },
  },
  attic: {
    nome: `Sótão`,
    coisas: {
      at_alcapao: `Descer`,
      at_caixas: `Caixas`,
      at_bau: `Baú`,
      at_claraboia: `Claraboia`,
      at_carne: `Viga`,
      at_mae: `…`,
    },
  },
  sub_basement: {
    nome: `A sala de baixo`,
    coisas: {
      sb_escada: `Escada`,
      sb_altar: `Mesa de pedra`,
      sb_marcas: `Riscos na parede`,
    },
  },
};


// ============================================================================
//  FASE 1 — a noite: o Arthur acorda amarrado no porão e tenta fugir
// ============================================================================
export const TEXTOS_FASE1 = {

  // Novo jogo. Tela preta clareando, ele amarrado na cadeira do porão.
  acordaNoPorao: [
    [`narr`, `Escuro. Cheiro de mofo e de cera derretida.`],
    [`pensa:worried`, `Não consigo mexer as mãos.`],
    [`pensa`, `Um porão. A última coisa que eu lembro é o ponto de ônibus. E uma mão no meu ombro.`],
    [`pensa:worried`, `Preciso sair daqui antes que alguém desça.`],
  ],
  // aviso no canto da tela logo depois
  avisoCordas: `Aperte E para forçar as cordas.`,

  // Fez barulho demais forçando as cordas: a Mãe desce e aperta os nós.
  maeDesce: [
    [`mae`, `Shhh. Shhh. Tá tudo bem.`],
    [`arthur:worried`, `Me solta. Por favor.`],
    [`mae`, `Você tá com febre, querido. Tá falando dormindo.`],
    [`narr`, `Ela aperta os nós de novo, com cuidado.`],
    [`mae:open`, `Pronto. Assim você não cai da cadeira.`],
  ],

  // Conseguiu soltar as cordas.
  soltou: [
    [`pensa`, `Soltou. Meus pulsos tão ardendo muito.`],
    [`pensa:worried`, `Devagar. Se eu fizer barulho, alguém desce. (Shift: andar em silêncio.)`],
  ],

  // ---------------------------------------------------------------- porão
  // Caixas: na 1ª vez ele acha o jornal.
  caixas: {
    achaJornal: [[`pensa`, `Caixas de enfeites de Natal. Embaixo, uma pilha de jornais velhos.`]],
    depois: [[`pensa`, `Enfeites de Natal embrulhados em jornais velhos.`]],
  },
  // Prateleira: na 1ª vez ele acha o cabide de arame.
  prateleira: {
    achaArame: [
      [`pensa`, `Lata de tinta e uma caixa de ferramenta vazia. Tiraram tudo que corta.`],
      [`pensa`, `Um cabide de arame.`],
    ],
    depois: [[`pensa`, `Nem uma chave de fenda. Pensaram em tudo.`]],
  },
  janelaPorao: {
    vezes: [
      [[`pensa`, `Tem grade. Tá chovendo muito lá fora e a janela é pequena, nem sem grade eu conseguiria.`]],
      [[`pensa`, `Se eu gritar, quem vai ouvir? As paredes parecem tão grossas que seria inútil.`]],
    ],
  },
  // Cadeira (depois de soltar)
  cadeira: [[`pensa`, `A corda é nova, parece que acabou de ser comprada.`]],
  aquecedor: [[`pensa`, `O aquecedor tá desligado. Então por que eu tô com tanto calor?`]],
  // Parede de tijolos: pista de que tem algo embaixo do porão.
  parede: [
    [`pensa`, `Essa parte da parede é nova. Parece ter sido feita com pressa.`],
    [`pensa`, `Sai ar quente da grelha no chão e um zumbido insuportável.`],
    [`pensa:worried`, `Tem alguma coisa embaixo deste porão.`],
  ],
  colchonete: [
    [`pensa`, `Um colchonete, um balde, uma garrafa d’água pela metade.`],
    [`pensa:worried`, `Um balde. Quero nem pensar quanto tempo eu deveria ficar preso.`],
  ],

  // Escada / porta do porão. Truque: jornal por baixo da porta + arame na fechadura.
  escada: {
    // tem os dois itens: faz o truque (o jogo para no meio se fizer barulho demais)
    // (depois do truque1 vem o minigame "mira": empurrar a chave com o arame)
    truque1: [[`pensa`, `A chave está na fechadura, do outro lado. Passo o jornal por baixo da porta…`]],
    truque2: [[`pensa`, `…enfio o arame na fechadura e empurro, devagar…`]],
    // a chave caiu em cima do jornal (depois vem o minigame "puxar")
    chaveCaiu: [[`pensa`, `Caiu. Acho que caiu em cima do jornal. Agora puxa devagar.`]],
    truque3: [[`pensa`, `…e puxo o jornal de volta. A chave veio junto.`]],
    // apertou Esc no meio
    desistiu: [[`pensa`, `Calma. Respira. Tento de novo daqui a pouco.`]],
    aberta: [[`pensa:worried`, `Aberta.`]],
    // ainda não tem os itens
    trancada: [[`pensa`, `Porta trancada. Pelo buraco da fechadura dá pra ver a chave do outro lado.`]],
    soJornal: [[`pensa`, `O jornal passa por baixo da porta. Agora preciso de algo fino pra empurrar a chave.`]],
    soArame: [[`pensa`, `Posso empurrar a chave com o arame… mas ela vai cair no chão do outro lado, longe de mim.`]],
    nenhum: [[`pensa`, `Se eu conseguisse derrubar a chave… e puxar ela pra cá.`]],
  },

  // ------------------------------------------------------ casa de madrugada
  ganchos: {
    pega: [[`pensa`, `Um molho de chaves no gancho, ao lado da porta. Devagar. Sem fazer barulho.`]],
    vazio: [[`pensa`, `Ganchos vazios.`]],
  },
  // Porta da frente de madrugada.
  portaDaFrente: {
    semChaves: [[`pensa`, `Três fechaduras e uma corrente. Preciso das chaves.`]],
    // cada fechadura: o que o Arthur vê nela (pista de qual chave serve).
    // Qual chave serve em cada uma fica em js/data/puzzles.js.
    fechaduras: [
      [[`pensa`, `Primeira fechadura. O buraco é largo, redondo.`]],
      [[`pensa`, `Segunda. Essa é estreita e funda.`]],
      [[`pensa`, `A terceira—`]],
    ],
    // menu: a pergunta e as chaves do molho (a ordem importa para puzzles.js)
    pergunta: [`pensa`, `Qual chave?`],
    chaves: [`A redonda`, `A comprida e fina`, `A de dentes largos`, `A pequena e dourada`],
    chaveErrada: [[`pensa`, `Não é essa.`]],
    abriu: [[`pensa`, `…abriu.`]],
    // depois disso o Pai sempre ouve e pega o Arthur
    naoAbre: [
      [`pensa:worried`, `Nenhuma dessas chaves entra. E a corrente tem cadeado.`],
      [`pensa:worried`, `Não. Não, não, não.`],
    ],
  },
  portaDaClara: [
    [`pensa`, `Tem luz por baixo da porta. Ela está acordada.`],
    [`pensa:worried`, `Ouço ela falando baixinho. Com quem?`],
  ],
  portaDeHospedes: [[`pensa`, `Trancada. Pela fresta dá pra ver uma cama arrumada.`]],

  // ------------------------------------------------ quando alguém pega o Arthur
  // Muda a história do dia seguinte (não é derrota). Depende de QUEM pegou.
  pego: {
    mae: [
      [`mae`, `Arthur? …por que você tá acordado?`],
      [`arthur:worried`, `Vocês me amarraram. Num porão.`],
      [`mae`, `Ninguém te amarrou, meu amor. Você caiu da escada do porão. Bateu a cabeça.`],
      [`mae:open`, `Seus pulsos tão assim porque eu tive que te segurar. Você se debatia muito.`],
      [`arthur:worried`, `Eu sei o que aconteceu.`],
      [`mae`, `Shhh. Ninguém tá bravo com você. Vem. Vamos pra *sua* cama.`],
    ],
    clara: [
      [`clara:stare`, `…Arthur?`],
      [`clara`, `Você saiu! Você veio me ver, né? Eu sabia que você ia vir.`],
      [`arthur:worried`, `Clara, eles me amarraram lá embaixo. Me ajuda a sair daqui.`],
      [`clara:stare`, `Ninguém te amarrou.`],
      [`clara`, `Você dormiu no sofá e teve um pesadelo. Eu fiquei do seu lado o tempo todo. Você não lembra? Eu lembro.`],
      [`clara`, `Mamãe! Papai! Ele acordou!`],
    ],
    pai: [
      [`pai`, `Solta a porta.`],
      [`arthur:worried`, `Me deixa sair. Eu não conto pra ninguém, eu juro—`],
      [`pai:stare`, `Solta.`],
      [`narr`, `Ele agarra meu braço muito forte, parecia querer arrancar.`],
      [`pai`, `Você está com febre. Ninguém trancou você em lugar nenhum.`],
      [`pai:stare`, `Agora volta pra cama.`],
    ],
    // tela escurece depois de qualquer um dos três
    apagou: [[`narr`, `Não lembro de ter subido as escadas. Não lembro de mais nada.`]],
  },
};


// ============================================================================
//  FASE 2 — o dia seguinte: a casa "normal"
// ============================================================================
export const TEXTOS_FASE2 = {

  // Acorda no quarto de hóspedes.
  acorda: [
    [`narr`, `Cheiro de amaciante.`],
    [`pensa:worried`, `Meus pulsos tão em carne viva. Ninguém fica assim caindo.`],
  ],
  // logo em seguida, um pensamento que depende de quem pegou ele de noite
  acordaPeguPor: {
    mae: [[`pensa`, `Ela falou que eu caí da escada, tão calma que eu quase acreditei.`]],
    clara: [[`pensa`, `A Clara jura que ficou do meu lado a noite toda. Que foi tudo um pesadelo.`]],
    pai: [[`pensa`, `Meu braço ainda tá doendo.`]],
  },
  acordaFim: [[`pensa:worried`, `A porta tá trancada. Por fora.`]],

  // ------------------------------------------------------ quarto de hóspedes
  janela: {
    vezes: [
      [[`pensa`, `Tábuas pregadas. Ainda parece estar chovendo.`]],
      [[`pensa`, `Já tentei arrancar uma. Os pregos são muito novos.`]],
    ],
  },
  criadoMudo: [[`pensa`, `Um copo d’água e dois comprimidos.`]],
  marcaNaParede: [
    [`pensa`, `Tinha um espelho aqui. Ainda dá pra ver a marca e o furo do prego.`],
    [`pensa:worried`, `Por que alguém tira o espelho de um quarto?`],
  ],
  cama: {
    vezes: [
      [[`pensa`, `Trocaram o lençol de novo. Eu não vi ninguém entrar.`]],
      [[`pensa`, `Não quero deitar. Toda vez que eu deito eu apago.`]],
    ],
  },
  // depois de abrir o documento "Desenho colado na parede"
  desenhos: [
    [`pensa`, `A Clara desenha a gente de mãos dadas. “Nós + ele.”`],
    [`pensa:worried`, `Eu achava que o “ele” era eu. Mas o que é essa coisa vermelha em cima da gente?`],
  ],
  guardaRoupa: {
    vezes: [
      [[`pensa`, `Roupas do meu tamanho. Todas novas.`]],
      [[`pensa`, `Lavaram meu casaco. Como ousam.`]],
    ],
  },
  cadeira: [
    [`pensa`, `Roupas dobradas em cima da cadeira, com um bilhete.`],
    [`narr`, `“Para o jantar. Jantar às nove. Use a Branca de algodão. Com carinho, M.”`],
  ],
  portaTrancada: [[`pensa`, `Trancada por fora. De vez em quando alguém passa no corredor e para na frente da porta.`]],

  // A Clara destranca a porta (depois de o Arthur mexer em várias coisas do quarto).
  claraVisita: {
    chega: [[`clara`, `Oi! Bom dia. Ou boa noite, sei lá, aqui dentro eu perco a noção.`]],
    // uma fala a mais, conforme quem pegou o Arthur de noite
    peguPor: {
      mae: [[`clara`, `A mamãe disse que você caiu da escada. Tá doendo?`]],
      clara: [[`clara`, `Você me deu um susto ontem. Mas tudo bem, eu já te perdoei.`]],
      pai: [[`clara`, `O papai disse que você teve um probleminha ontem. Ele ficou bravo, mas depois ele esquece. Ele esquece tudo.`]],
    },
    conversa: [
      [`arthur:worried`, `Clara, por favor. Me deixa ir embora.`],
      [`clara`, `Você sempre começa com isso. Tudo bem, eu não fico chateada.`],
      [`clara`, `A mamãe disse que hoje você já pode andar pela casa. Só pela casa.`],
      [`clara`, `As portas de fora ficam trancadas. Mas não é por mal. É pra nada lá de fora pegar você antes da hora.`],
      [`arthur:worried`, `Antes da hora de quê?`],
      [`clara:stare`, `…`],
      [`clara`, `Do jantar, bobo. A mamãe tá fazendo cozido. O papai tá na sala, lendo. Ele sempre tá lendo.`],
      [`clara`, `Eu vou estar no meu quarto. Se você quiser… sei lá. Conversar.`],
    ],
    // aviso quando ela vai embora
    aviso: `A porta do quarto está destrancada.`,
  },

  // ----------------------------------------------------------------- corredor
  fotoFamilia: [[`pensa:worried`, `“Nossa família. Finalmente.”`]],
  fotoAntiga: [
    [`pensa`, `São os pais da Clara, mais novos. “Primeira noite. Não veio.”`],
    [`pensa:worried`, `Não veio… quem?`],
  ],
  bordado: {
    vezes: [
      [[`pensa`, `Um bordado: “Que Ele encontre a casa pronta.” Com E maiúsculo.`]],
      [[`pensa`, `Os pontos são perfeitos, menos os do final, parece que a mão começou a tremer.`]],
    ],
  },
  relogio: [
    [`pensa`, `Está parado. Tem um terceiro ponteiro, vermelho, que não aponta pra número nenhum.`],
    [`pensa:worried`, `Eu ainda escuto o tique-taque, acho que tô perdendo a cabeça.`],
  ],
  // Relógio (puzzle): precisa da chave de dar corda da gaveta da cozinha
  relogioPuzzle: {
    // sem a chave (depois das falas de "relogio" acima)
    semChave: [[`pensa`, `Tem uma fechadurinha no vidro do mostrador.`]],
    // com a chave: abre o vidro e começa o minigame
    abre: [[`pensa`, `A chave de corda serve no vidro. O mostrador abriu. Os ponteiros mexem.`]],
    // acertou a hora
    acertou: [
      [`pensa`, `Fez um clique lá dentro.`],
      [`pensa:worried`, `Tem um papel dobrado atrás do pêndulo.`],
    ],
    // apertou Esc
    desistiu: [[`pensa`, `Deixo assim por enquanto.`]],
    // já abriu antes
    depois: [[`pensa`, `O compartimento atrás do pêndulo está vazio agora.`]],
  },
  banheiro: {
    vezes: [
      [[`pensa`, `Trancada. Tem uma torneira pingando lá dentro.`]],
      [[`pensa`, `Nunca vi ninguém entrar aí.`]],
    ],
  },
  telefone: [
    [`pensa`, `Sem linha. Cortaram o fio…`],
    [`pensa:worried`, `…e deram um lacinho vermelho na ponta. Que idiota.`],
  ],

  // ---------------------------------------------------------- quarto da Clara
  pelucias: [
    [`pensa`, `Bichos de pelúcia. Um coelho tem um remendo roxo na barriga.`],
    [`pensa:worried`, `É do meu capuz. Essa maluca cortou um pedaço do meu capuz lindo.`],
  ],
  pelucias_claraNoQuarto: [[`clara`, `Ele se chama Arthurzinho. Ele dorme comigo.`]],
  janelaClara: [[`pensa`, `Cortinas de renda. O vidro foi pintado de preto por fora.`]],
  // Mural: só na 1ª vez, depois de abrir a foto
  mural: [[`pensa:worried`, `Ela me seguiu. Papo de meses.`]],
  mural_claraNoQuarto: [[`clara`, `Essa do ponto é a minha preferida. Você parecia tão cansado. Deu vontade de cuidar de você.`]],
  muralFim: [
    [`pensa`, `Embaixo tem umas velas e uma mecha de cabelo presa com fita. Escrito “A.”`],
    [`pensa:worried`, `Quando foi que ela cortou meu cabelo?`],
  ],
  casaDeBonecas: [
    [`pensa`, `Uma casa de bonecas. No quarto de hóspedes tem uma versão muito mal feita de mim.`],
    [`pensa`, `Na parte de baixo pintaram mais um cômodo, todo de vermelho.`],
    [`pensa:worried`, `Fica embaixo do porão.`],
  ],
  poster: [[`pensa`, `“Mariposa”. Nunca ouvi falar. Essas bandas do underground.`]],
  // Escrivaninha: abre o diário. Antes (só se a Clara estiver lá, 1ª vez):
  escrivaninha_claraNoQuarto: [[`clara`, `Pode ler. Eu não tenho segredos com você.`]],
  // depois de ler o diário (1ª vez)
  escrivaninha: [[`pensa:worried`, `“Especial por outro motivo.” Que motivo?`]],

  // Conversar com a Clara (cada vez que fala com ela, a próxima conversa)
  conversaClara: {
    vezes: [
      [
        [`clara`, `Você veio! Pode sentar, se quiser. Não repara na bagunça.`],
        [`arthur:worried`, `Clara, por que eu?`],
        [`clara`, `Porque você nunca olhava pra ninguém. Eu queria que quando olhasse… fosse pra mim.`],
      ],
      [[`clara`, `Sabia que você morde a manga do casaco quando fica nervoso? Eu acho fofo.`]],
      [
        [`clara`, `O papai diz que você é especial por outro motivo. Mas eu não ligo pro motivo dele.`],
        [`arthur:worried`, `Que motivo?`],
        [`clara:stare`, `Ele não me conta tudo. Diz que eu ia ficar triste.`],
      ],
      [[`clara:stare`, `Às vezes eu escuto cantarem lá embaixo, de madrugada. A mamãe diz que é o encanamento.`]],
      [[`clara`, `Você tá olhando pra porta de novo.`]],
    ],
  },

  // --------------------------------------------------------------------- sala
  televisao: {
    vezes: [
      [[`pensa`, `Só chuvisco. Por um segundo achei ver alguém no reflexo.`]],
      [[`pensa`, `Chuvisco. Só chuvisco.`]],
    ],
  },
  sofa: [[`pensa`, `O meio do sofá tá afundado, como se alguém pesado sentasse sempre ali.`]],
  mesinha: [[`pensa`, `Chá frio e um livro de nomes para bebês.`]],
  retrato: [[`pensa`, `Um quadro da família. No meio tem uma cadeira vazia iluminada.`]],
  janelaSala: [[`pensa`, `Atrás da cortina, a janela foi fechada com tijolos.`]],
  portaDaFrente: {
    vezes: [
      [[`pensa`, `Três fechaduras e uma corrente.`]],
      [[`pensa`, `No primeiro dia eu bati nessa porta até minha mão sangrar.`]],
      [[`pensa`, `Ninguém nunca vem.`]],
    ],
  },

  // Estante do pai: um menu para escolher o livro.
  estante: {
    primeiraVez: [[`pensa`, `A estante do pai. Mitologia nórdica, japonesa, chinesa, indiana. Todas com anotações e rabiscos.`]],
    pergunta: [`pensa`, `O que eu olho?`],
    // as opções, NESTA ORDEM: 4 livros, a gaveta e sair
    opcoes: [`Edda Poética`, `Kojiki`, `Clássico das Montanhas e dos Mares`, `Rigveda`, `A gaveta trancada`, `Sair`],
    // depois de ler os 4 livros
    leuTodos: [[`pensa:worried`, `Ele sublinhou o fim do mundo de cada um. Parece até que tá estudando.`]],
  },
  gaveta: {
    // Pai na sala: ele não deixa (1ª vez / vezes seguintes)
    semChave_paiNaSala: [[`pai:stare`, `A gaveta não, Arthur.`]],
    comChave_paiNaSala: [[`pai:stare`, `Já disse. A gaveta não.`]],
    // antes de abrir o minigame do cadeado
    semChave: [[`pensa`, `Uma gaveta embaixo da estante. Trancada com um cadeado de três números.`]],
    // errou o código (aparece dentro da caixinha do cadeado: ver TEXTOS_MINIGAMES)
    // apertou Esc
    desistiu: [[`pensa`, `Não sei o número. Ainda.`]],
    abre: [[`pensa`, `Abriu. Um caderno costurado à mão enrolado num pano branco.`]],
  },

  // Conversar com o Pai
  conversaPai: {
    // 1ª conversa: a primeira fala depende de o Pai ter pego o Arthur de noite
    inicio_seElePegou: [[`pai:stare`, `Sobre ontem à noite. Não aconteceu nada. Certo?`]],
    inicio_senao: [[`pai`, `Nathália disse que você andou sonâmbulo.`]],
    vezes: [
      [
        [`pai`, `Pode sentar.`],
        [`arthur:worried`, `Vocês não podem me manter aqui.`],
        [`pai`, `Você está fora de si.`],
        [`pai`, `Tenho muitos livros. Ajudam a passar o tempo.`],
        [`pai`, `Fique à vontade com a minha estante. Só não mexa na gaveta.`],
      ],
      [[`pai`, `A Clara gosta de você.`], [`pai`, `…`], [`pai`, `Não sei o que pensar sobre.`]],
      [[`pai`, `Tá chovendo desde que você chegou.`]],
      [[`pai`, `Leia o que quiser, filho.`], [`arthur:worried`, `Eu não sou seu filho.`], [`pai:stare`, `Não. Não é.`]],
    ],
  },

  // ------------------------------------------------------------------ cozinha
  gavetaCozinha: {
    achaChave: [
      [`pensa`, `Talheres, barbante, fósforos… e uma chavinha de latão com uma etiqueta.`],
      [`narr`, `“relógio — P.”`],
    ],
    avisoChave: `Você pegou a chave de dar corda.`,
    depois: [[`pensa`, `Talheres, barbante, fósforos. Mais nada.`]],
  },
  // logo depois de pegar a chave: a Mãe chama o Pai para a cozinha
  paiChamado: {
    antes: [
      [`mae`, `Achou alguma coisa, querido?`],
      [`arthur:worried`, `…Não. Só tava olhando.`],
      [`mae`, `Pode olhar à vontade. Esta casa é sua.`],
      [`mae:open`, `Amor? …Você pode vir me ajudar com a mesa?`],
      [`voz`, `Já vou.`],
    ],
    // depois que o Pai entra na cozinha
    depois: [
      [`pai`, `Arthur.`],
      [`pensa`, `Ele saiu de lá. Ninguém de olho na estante.`],
    ],
  },
  fogao: {
    vezes: [
      [[`pensa`, `Uma panela enorme no fogo. Tá cheirando bem, e eu tô com fome. Odeio isso.`]],
      [[`pensa`, `A colher tá parada dentro da panela.`]],
    ],
  },
  mesaPosta: {
    vezes: [
      [[`pensa`, `Mesa posta pra cinco.`]],
      [[`pensa`, `Tive que recontar pra garantir. Contando comigo estamos em quatro.`]],
    ],
  },
  potes: [
    [`pensa`, `Arruda, mirra e muito sal grosso. O último pote não tem nome.`],
    [`pensa:worried`, `Meu Deus. É meu cabelo dentro.`],
  ],
  calendario: [[`pensa:worried`, `Começaram a riscar no dia que me trouxeram. Faltam quatro dias.`]],
  geladeira: [[`pensa`, `Desenhos da Clara presos com ímã.`]],
  portaDoPorao: {
    vezes: [
      [[`pensa`, `A porta do porão. Agora tem um cadeado novo, ainda brilhando.`]],
      [[`pensa`, `Eu tava lá embaixo. Eu sei que tava.`]],
    ],
    // 1ª vez, se ele viu a parede nova do porão de noite
    lembraDoZumbido: [[`pensa:worried`, `E embaixo do porão, aquele zumbido. Daqui dá pra sentir no chão.`]],
    // 1ª vez, se a Mãe estiver na cozinha
    maeNaCozinha: [[`mae:open`, `Aí não, querido. Você já caiu daquela escada uma vez.`]],
  },

  // Conversar com a Mãe
  conversaMae: {
    vezes: [
      [
        [`mae`, `Ah… você levantou. Melhor da febre?`],
        [`arthur:worried`, `Vocês me amarraram no porão.`],
        [`mae`, `Você caiu da escada, querido. Eu tava lá. A cabeça inventa coisas quando precisa. Eu sei como é.`],
        [`mae`, `Tá com fome? Aqui ainda vai demorar.`],
        [`arthur:worried`, `Eu não sou seu filho.`],
        [`mae`, `Eu sei, querido. Eu sei que não é.`],
        [`mae`, `Pode pegar o que quiser na cozinha. Esta casa é sua.`],
        [`mae:open`, `Só não desce lá embaixo, tá? Por favor.`],
      ],
      [[`mae`, `Você precisa comer mais, querido. Vai precisar de forças.`]],
      [[`mae`, `A Clara sempre quis um irmão.`], [`mae`, `…Desculpa. Não sei por que eu falei isso.`], [`pensa`, `Ela deixa cair uma lágrima.`]],
      [[`mae:open`, `Faltam poucos dias.`], [`mae`, `Tô feliz que você tá aqui.`]],
    ],
  },

  // ------------------------------------------------------------------- final
  // Depois de ler o caderno da gaveta.
  final: {
    antes: [[`pensa:worried`, `O que tá acontecendo aqui?`]],
    // a luz pisca e a Clara aparece atrás dele
    clara: [
      [`clara:stare`, `Você achou o caderno do papai.`],
      [`arthur:worried`, `Clara… você sabe o que eles vão fazer comigo?`],
      [`clara:stare`, `Eu não entendo tudo. Eles dizem que alguém vai nascer. Que vai consertar o céu.`],
      [`clara`, `Eu só pedi uma coisa pra eles. Que não machucassem você.`],
      [`clara`, `…`],
      [`clara`, `Eles prometeram.`],
    ],
    chamado: [[`voz`, `O jantar tá pronto.`]],
    // tela preta, uma linha por vez
    linhas: [
      `O jantar foi servido às nove.`,
      `Havia cinco pratos.`,
      `Ninguém se sentou no quinto lugar.`,
      `Mas, antes de comer, todos agradeceram a ele.`,
    ],
  },
};


// ============================================================================
//  MINIGAMES — título e dica de cada caixinha de puzzle (js/ui/minigames.js)
// ============================================================================
//  Os números (dificuldade, respostas) ficam em js/data/puzzles.js.
export const TEXTOS_MINIGAMES = {
  // porta do porão, etapa 1
  mira: {
    titulo: `Empurrar a chave`,
    dica: `Aperte E quando o risco passar na faixa clara. Errar faz barulho. Esc desiste.`,
    acertou: `Ela mexeu.`,
    errou: `O arame raspou.`,
  },
  // porta do porão, etapa 2
  puxar: {
    titulo: `Puxar o jornal`,
    dica: `Segure E para puxar. Solte antes da tensão encher. Esc desiste.`,
    progresso: `jornal`,
    tensao: `tensão`,
    escorregou: `Rápido demais. Ela escorregou.`,
  },
  // relógio do corredor
  relogio: {
    titulo: `Relógio`,
    dica: `↑ ↓ hora · ← → minutos · E confirma · Esc sai`,
    errou: `Nada acontece.`,
  },
  // gaveta do Pai
  cadeado: {
    titulo: `Cadeado`,
    dica: `← → escolhe · ↑ ↓ gira · E tenta abrir · Esc sai`,
    errou: `Não abriu.`,
  },
  // ---------------------------------------------- puzzles do jogo completo
  // (os números de cada um ficam em puzzles.js, com o mesmo nome)
  respirarBox: {
    titulo: `Prender a respiração`,
    dica: `Segure E para prender o ar. Solte para respirar, mas só quando ela não estiver perto.`,
    ar: `ar`, tempo: `aguentar`,
    perigo: `ELA ESTÁ PERTO`, seguro: `…`,
    ouviu: `Ela parou de falar.`, semAr: `O ar acabou.`,
  },
  ralo: {
    titulo: `O ralo`,
    dica: `Segure E para puxar. Devagar, ou arrebenta.`,
    progresso: `puxando`, tensao: `arrebentando`, escorregou: `Escorregou de volta pro cano.`,
  },
  caixinha: {
    titulo: `Caixinha de música`,
    dica: `Escute a melodia e repita com as setas. Esc desiste.`,
    olhe: `escute…`, repita: `sua vez`, acertou: `A caixinha estala.`, errou: `Desafinou.`,
  },
  comprimidos: {
    titulo: `Os comprimidos da Mãe`,
    dica: `Ela diz a ordem; repita com as setas. Esc desiste.`,
    olhe: `"primeiro esse… depois esse…"`, repita: `sua vez`, acertou: `"Isso, querido."`, errou: `"Não, não. De novo."`,
  },
  cabides: {
    titulo: `Tirar a vara`,
    dica: `Segure ← → para não deixar a vara bater nos cabides.`,
    progresso: `tirando`, errou: `Os cabides tilintaram.`,
  },
  cordinha: {
    titulo: `A cordinha do alçapão`,
    dica: `Segure E para puxar. Rápido demais, a escada despenca.`,
    progresso: `escada`, tensao: `peso`, escorregou: `A escada desceu de uma vez!`,
  },
  fita: {
    titulo: `A fita da caixa`,
    dica: `Aperte E quando o risco passar na faixa clara. Errar faz barulho.`,
    acertou: `Cortou um pedaço.`, errou: `A fita guinchou.`,
  },
  bau: {
    titulo: `Cadeado do baú`,
    dica: `← → escolhe · ↑ ↓ gira · E tenta abrir · Esc sai`,
    errou: `Não abriu.`,
  },
  foto: {
    titulo: `A foto rasgada`,
    dica: `Setas escolhem · E pega um pedaço · E de novo troca · Esc sai`,
    acertou: `Inteira de novo.`,
  },
  prateleira: {
    titulo: `A prateleira`,
    dica: `Segure ← → para equilibrar as ferramentas enquanto puxa.`,
    progresso: `puxando`, errou: `Uma talhadeira escorregou.`,
  },
  nos: {
    titulo: `Os nós`,
    dica: `Veja as voltas do nó e repita com as setas.`,
    olhe: `assim…`, repita: `sua vez`, acertou: `Apertou firme.`, errou: `Desfez.`,
  },
  pregos: {
    titulo: `Os pregos`,
    dica: `Aperte E quando o risco passar na faixa clara. Cada erro faz barulho.`,
    acertou: `Um prego saiu.`, errou: `O pé de cabra escorregou na madeira.`,
  },
  descer: {
    titulo: `Descer`,
    dica: `O vento balança os lençóis. Segure ← → para ficar no meio.`,
    progresso: `descendo`, errou: `Bateu na parede.`,
  },
  respirarBanho: {
    titulo: `Debaixo d'água`,
    dica: `Segure E quando ela afundar sua cabeça. Solte para respirar quando ela deixar.`,
    ar: `ar`, tempo: `banho`,
    perigo: `ELA ESTÁ SEGURANDO`, seguro: `…`,
    ouviu: `Engoliu água.`, semAr: `Engoliu água.`,
  },
  cuspir: {
    titulo: `Fingir que come`,
    dica: `Aperte E quando ninguém estiver olhando (a faixa clara). Esc desiste.`,
    acertou: `Pro guardanapo.`, errou: `A Mãe olhou.`,
  },
  correias: {
    titulo: `As correias`,
    dica: `Aperte E na faixa clara para forçar.`,
    acertou: `Afrouxou?`, errou: `Não.`,
  },

  // porta do quarto de hóspedes (Noites 2 e 3)
  grampo: {
    titulo: `Grampo`,
    dica: `← → mexe o grampo · quando o pino tremer, E força · Esc desiste`,
    subiu: `Um pino subiu.`,
    entortou: `O grampo entortou.`,
  },
};


// ============================================================================
//  PARANOIA — sussurros que aparecem sozinhos de vez em quando
// ============================================================================
export const TEXTOS_SUSSURROS = {
  // sorteado um destes
  aleatorios: [`…Arthur…`, `…fica…`, `…ele está ouvindo…`, `…está quase…`],
  // quando a televisão chia sozinha
  televisao: `…esta sala…`,
  // jogo completo: a partir da Noite 2 (ver js/data/paranoia.js)
  fortes: [`…ele cabe em você…`, `…abre…`, `…a casa tá quase pronta…`, `…a gente era dois…`, `…não olha no espelho…`, `…tá com fome…`],
  // alguém chama o Arthur (uma fala que ninguém disse). [quem, texto]
  chamados: [[`voz`, `Arthur.`], [`voz`, `Arthur, vem cá.`], [`clara`, `Arthur?`], [`mae`, `Querido…`], [`voz`, `…Arthur…`]],
  // depois do chamado, o Arthur pensa
  chamadoDepois: [[`pensa:worried`, `Não tem ninguém aqui.`], [`pensa:worried`, `Eu ouvi. Eu ouvi.`], [`pensa:worried`, `…`]],
};


// ============================================================================
//  DOCUMENTOS — o que aparece no leitor (fotos, diário, livros, caderno)
// ============================================================================
//  Cada documento tem:
//    title   título no topo
//    style   aparência da folha: 'photo', 'diary', 'book', 'notebook' ou 'paper'
//    pages   lista de páginas. Cada página pode ter:
//              img   uma imagem (caminho do arquivo)
//              html  o texto. É HTML: cada parágrafo entre <p> e </p>.
//                    <p class="note">     anotação à mão
//                    <p class="small">    letra pequena
//                    <p class="center">   centralizado
//                    <p class="other-hand"> outra letra (de outra pessoa)
//                    <br>                 quebra de linha
const D = 'assets/documents/';
export const DOCUMENTOS = {
  clara_drawing: {
    title: `Desenho colado na parede`,
    style: 'photo',
    pages: [{ img: `${D}clara_drawing.png`, html: `<p class="note">giz de cera, papel de caderno. As bordas foram recortadas com tesoura de picotar.</p>` }],
  },
  photo_family: {
    title: `Fotografia no corredor`,
    style: 'photo',
    pages: [{
      img: `${D}photo_family.png`,
      html: `<p>A família no sofá da sala. Na ponta colaram mais uma pessoa: um corpo recortado de revista, de casaco roxo.</p>
             <p>O rosto é o meu. Recortaram da minha carteirinha da escola.</p>`,
    }],
  },
  photo_vigil: {
    title: `Fotografia antiga`,
    style: 'photo',
    pages: [{
      img: `${D}photo_vigil.png`,
      html: `<p>Duas pessoas de branco num campo, à noite. Um círculo de velas. No centro, um berço vazio.</p>
             <p class="note">no verso, a lápis: “vigília — primeira noite. (não veio)”</p>`,
    }],
  },
  shrine_photo: {
    title: `Mural da Clara`,
    style: 'photo',
    pages: [{
      img: `${D}shrine_photo.png`,
      html: `<p>Tem foto minha pra todo lado, todas tiradas de longe.</p>
             <p>Uma linha vermelha liga uma foto na outra.</p>`,
    }],
  },
  clara_diary: {
    title: `Diário da Clara`,
    style: 'diary',
    pages: [
      { html: `<p>14 de junho</p>
               <p>Vi ele de novo no ponto. Casaco roxo, fone sem música (eu sei porque cheguei perto). Ele não olha pra ninguém. Eu gosto disso. Ninguém olha pra mim também.</p>` },
      { html: `<p>2 de agosto</p>
               <p>Contei pro papai. Achei que ele ia brigar.</p>
               <p>Ele ficou muito quieto. Depois foi buscar o caderno dele e me perguntou a data de aniversário do Arthur.</p>
               <p>Eu sabia, claro.</p>` },
      { html: `<p>3 de agosto</p>
               <p>Papai e mamãe conversaram a noite toda. Mamãe chorou. Acho que de felicidade. Me abraçou e disse: “você encontrou. você encontrou, filha.”</p>
               <p>Eu não sei o que eu encontrei. Eu só gosto dele.</p>` },
      { html: `<p>(sem data)</p>
               <p>Ele chegou!!! Tá dormindo no quarto de hóspedes. Papai diz que ele é especial por outro motivo, mas eu não ligo pro motivo do papai. Ele é especial pra mim.</p>
               <p>Mamãe disse pra eu não me apegar muito.</p>
               <p>Por quê?</p>` },
    ],
  },
  calendar: {
    title: `Calendário da cozinha`,
    style: 'photo',
    pages: [{ img: `${D}calendar.png`, html: `<p>Os dias estão riscados um a um. O dia 30 está circulado em vermelho, com um desenho dentro.</p>` }],
  },
  book_edda: {
    title: `Edda Poética — Völuspá`,
    style: 'book',
    pages: [{
      img: `${D}livros/edda_doepler.jpg`,
      html: `<p class="small center">Emil Doepler, “Depois do Ragnarök” (c. 1905)</p>
             <p class="small">(marcador de fita na profecia da vidente)</p>
             <p>Irmãos lutarão entre si e serão a morte um do outro… o sol escurece, a terra afunda no mar, as estrelas brilhantes caem do céu.</p>
             <p class="note">escreveram com tanto cuidado</p>`,
    }],
  },
  book_kojiki: {
    title: `Kojiki — Registro de Coisas Antigas`,
    style: 'book',
    pages: [{
      img: `${D}livros/kojiki_kobayashi.jpg`,
      html: `<p class="small center">Kobayashi Eitaku, “Izanami e Izanagi” (década de 1880)</p>
             <p>E ao dar à luz o deus do fogo, Kagutsuchi, Izanami teve as entranhas queimadas, adoeceu e partiu para a Terra de Yomi.</p>
             <p class="note">todo deus que nasce queima alguém.<br>(já sabemos.)</p>`,
    }],
  },
  book_shanhaijing: {
    title: `Clássico das Montanhas e dos Mares`,
    style: 'book',
    pages: [{
      img: `${D}livros/shanhaijing_nuwa.jpg`,
      html: `<p class="small center">Nüwa, ilustração do Clássico das Montanhas e dos Mares</p>
             <p>Um bestiário antigo. Montanha por montanha, rio por rio, os viajantes anotaram cada criatura: quantas cabeças, quantos olhos, que som fazem, se trazem enchente ou seca.</p>
             <p class="note">procurei muito mas não achei nada<br>óbvio. ainda não existe.</p>`,
    }],
  },
  book_rigveda: {
    title: `Rigveda — Hino da Criação`,
    style: 'book',
    pages: [{
      img: `${D}livros/rigveda_ms2097.jpg`,
      html: `<p class="small center">Manuscrito do Rigveda (séc. XIX)</p>
             <p>Então não havia o ser nem o não-ser… Quem sabe de verdade? Quem poderia dizer de onde veio, de onde surgiu esta criação?</p>
             <p>Talvez nem aquele que a vigia do mais alto céu saiba.</p>
             <p class="note">nós vamos saber.<br>nós vamos estar lá.</p>`,
    }],
  },
  // achado atrás do pêndulo do relógio (pista do cadeado: 3 0 5)
  bilhete_relogio: {
    title: `Papel atrás do pêndulo`,
    style: 'paper',
    pages: [{
      html: `<p class="note">primeiro o dia.<br>depois quantos à mesa.</p>
             <p class="note">— P.</p>`,
    }],
  },
  notebook: {
    title: `Caderno da Vigília`,
    style: 'notebook',
    pages: [
      { img: `${D}notebook_cover.png`, html: `<p class="center">para quem esperar depois de nós</p>` },
      {
        img: `${D}notebook_rings.png`,
        html: `<p>Cada povo tem os seus deuses, e cada um já tem o seu fim escrito.</p>
               <p>Estão todos rachando. Dá pra ver, se você lê com atenção. E nas rachaduras não tem deus nenhum.</p>`,
      },
      {
        html: `<p><strong>Adão</strong> não tem lar, não tem nada. Ele precisa de uma casa aqui embaixo.</p>
               <p class="small">1ª vigília: não veio.<br>2ª vigília: não veio.<br>Está faltando alguma coisa.</p>`,
      },
      {
        html: `<p>A C. achou o menino. Ela acha que está apaixonada. Melhor assim, ajuda.</p>
               <p>Ele não pode ficar com medo. O medo azeda.</p>
               <p>Quarto limpo e arrumado. Tirar o espelho.</p>`,
      },
      {
        img: `${D}notebook_house.png`,
        html: `<p>A sala de baixo está quase pronta.</p>
               <p>Quando o relógio parar, é a noite.</p>`,
      },
      {
        // a frase repetida vai sumindo (classe "degrade")
        html: `<div class="degrade"><span>Adão vai nos agradecer.</span><span>Adão vai nos agradecer.</span><span>Adão vai nos agradecer.</span><span>Adão vai nos agradecer.</span><span>Adão vai nos agradecer.</span><span>Adão vai nos agradecer.</span></div>
               <p class="other-hand">não machuquem ele<br>— C.</p>`,
      },
    ],
  },
};


// ============================================================================
//  JOGO COMPLETO — os capítulos novos ficam em arquivos separados, na pasta
//  js/data/textos/ (um arquivo por capítulo). Eles aparecem aqui para o
//  código achar tudo no mesmo lugar; para mudar um texto, abra o arquivo:
//    textos/capitulos.js  telas pretas entre capítulos, jantares, "pego de noite"
//    textos/casa.js       banheiro, quarto dos pais, sótão, sala de baixo
//    textos/noite1.js · dia2.js · noite2.js · dia3.js · noite3.js
//    textos/dia4.js       o último dia e a vigília
//    textos/finais.js     o texto de cada final
//    textos/puzzles.js    as falas antes/depois de cada puzzle novo
// ============================================================================
export { VIRADAS, JANTARES, PEGO } from './textos/capitulos.js';
export { TEXTOS_CASA } from './textos/casa.js';
export { TEXTOS_NOITE1 } from './textos/noite1.js';
export { TEXTOS_DIA2 } from './textos/dia2.js';
export { TEXTOS_NOITE2 } from './textos/noite2.js';
export { TEXTOS_DIA3 } from './textos/dia3.js';
export { TEXTOS_NOITE3 } from './textos/noite3.js';
export { TEXTOS_DIA4, TEXTOS_VIGILIA } from './textos/dia4.js';
export { TEXTOS_FINAIS } from './textos/finais.js';
export { TEXTOS_PUZZLES } from './textos/puzzles.js';
export { TEXTOS_OBJETOS } from './textos/objetos.js';
import { DOCUMENTOS_CASA } from './textos/casa.js';
Object.assign(DOCUMENTOS, DOCUMENTOS_CASA);

// Tudo junto, para o código achar fácil (não precisa mexer).
export const TEXTOS = {
  interface: TEXTOS_INTERFACE,
  itens: TEXTOS_ITENS,
  lugares: TEXTOS_LUGARES,
  fase1: TEXTOS_FASE1,
  fase2: TEXTOS_FASE2,
  sussurros: TEXTOS_SUSSURROS,
  minigames: TEXTOS_MINIGAMES,
  documentos: DOCUMENTOS,
};
