// ============================================================================
//  PUZZLES — o que o Arthur pensa e o que acontece antes/depois de cada puzzle
// ============================================================================
//  RASCUNHO: reescreva à vontade. Formato de cada fala: [`quem`, `texto`]
//  Os títulos e dicas das caixinhas ficam em textos.js (TEXTOS_MINIGAMES);
//  os números (dificuldade, respostas) em puzzles.js.
//  pergunta/opcoes: a escolha antes do puzzle (a 1ª opção é "fazer").
// ============================================================================

export const TEXTOS_PUZZLES = {
  // ------------------------------------------------------------ Noite 1
  respirarBox: {
    antes: [[`narr`, `Ela senta no chão, encostada na banheira, a dois passos da cortina.`], [`pensa:worried`, `Não respira. Não respira.`]],
    quase: [[`mae:open`, `…?`], [`narr`, `Ela vira a cabeça na direção da cortina. Fica olhando.`]],
  },
  ralo: {
    pergunta: [`pensa:worried`, `Tem alguma coisa presa lá embaixo. Puxar?`],
    opcoes: [`Puxar`, `Deixar`],
    puxou: [
      [`narr`, `Sai devagar, comprido, molhado. Um bolo de cabelo comprido.`],
      [`narr`, `Enrolado no meio, um dentinho de leite.`],
      [`pensa:worried`, `De criança pequena. Bem pequena.`],
    ],
    largou: [[`pensa`, `Escorregou de volta. Melhor assim.`]],
  },

  // -------------------------------------------------------------- Dia 2
  caixinha: {
    acha: [
      [`pensa`, `Embaixo do travesseirinho tem uma caixinha de música. Trancada.`],
      [`pensa`, `Quando eu giro a manivela ela toca umas notas e para. Como se esperasse eu responder.`],
    ],
    abriu: [[`narr`, `A tampa abre sozinha. A bailarina de dentro foi arrancada; só sobrou o pino.`], [`pensa`, `Tem alguma coisa guardada no fundo.`]],
    desistiu: [[`pensa`, `Ela parou de tocar.`]],
  },
  comprimidos: {
    pergunta: [`mae`, `Querido… me ajuda a separar meus remédios? Eu sempre erro a ordem.`],
    opcoes: [`Ajudo`, `Agora não`],
    certo: [[`mae`, `Obrigada. Você é tão bonzinho.`], [`mae`, `Ele também ia ser.`]],
    errado: [[`mae`, `Tudo bem. Eu também nunca acerto.`]],
    recusou: [[`mae`, `Tá bom.`]],
  },
  cabides: {
    caiu: [[`narr`, `Os cabides batem um no outro, alto.`], [`voz`, `Arthur? Tá mexendo em quê aí?`], [`pensa:worried`, `Espera um pouco e tenta de novo.`]],
  },

  // ------------------------------------------------------------ Noite 2
  cordinha: {
    desistiu: [[`pensa`, `Devagar. Se essa escada cair, acorda a casa inteira.`]],
  },
  fita: {
    pergunta: [`pensa:worried`, `BEBÊ 2. Cortar a fita?`],
    opcoes: [`Cortar`, `Deixar`],
    abriu: [
      [`narr`, `Roupinhas de menino. Um macacão azul, duro.`],
      [`pensa:worried`, `Não é sujeira. É sangue seco. Muito.`],
      [`narr`, `Embaixo das roupas, uma chupeta mordida até rasgar.`],
    ],
    desistiu: [[`pensa`, `Deixa. Deixa.`]],
    depois: [[`pensa:worried`, `Não vou abrir de novo.`]],
  },
  bau: {
    trancado: [[`pensa`, `Um baú de madeira com um cadeado de rodinhas. Em vez de números, desenhos.`]],
    desistiu: [[`pensa`, `Os desenhos… eu já vi esses desenhos em algum lugar aqui em cima.`]],
    abriu: [[`narr`, `Clique.`]],
  },

  // -------------------------------------------------------------- Dia 3
  foto: {
    acha: [[`pensa`, `Na gaveta da escrivaninha, uma foto rasgada em pedacinhos. Alguém juntou todos.`]],
    montou: [[`pensa:worried`, `Duas pessoas de branco, um círculo de velas, um berço. A mesma foto do corredor.`], [`pensa:worried`, `Só que nessa o berço não tá vazio.`]],
    claraViu: [[`clara:stare`, `…Você consertou.`], [`clara`, `Fui eu que rasguei. Faz tempo. Obrigada.`]],
    desistiu: [[`pensa`, `Depois eu monto.`]],
  },
  prateleira: {
    caiu: [[`narr`, `Uma talhadeira cai no chão de cimento. O barulho ecoa.`], [`voz`, `Arthur? É você aí em cima?`], [`pensa:worried`, `Fica quieto. Espera. Tenta de novo.`]],
  },
  nos: {
    desistiu: [[`pensa`, `Os nós soltaram. Preciso fazer de novo.`]],
    pronto: [[`pensa`, `Uma corda de lençol. Vai aguentar. Tem que aguentar.`]],
  },

  // ------------------------------------------------------------ Noite 3
  pregos: {
    desistiu: [[`pensa:worried`, `Os pregos tão firmes. Respira e tenta de novo.`]],
  },
  descer: {
    caiu: [
      [`narr`, `O vento joga ele contra a parede. As mãos escorregam.`],
      [`narr`, `Ele consegue subir de volta, arranhado, tremendo.`],
      [`pensa:worried`, `De novo. Mais devagar.`],
    ],
    desistiu: [[`pensa:worried`, `Não consigo. Ainda não.`]],
  },

  // -------------------------------------------------------------- Dia 4
  respirarBanho: {
    antes: [[`mae`, `Fecha os olhos, querido. Tem que lavar tudo.`], [`narr`, `A mão dela empurra a cabeça dele pra baixo d'água.`]],
    aguentou: [[`mae`, `Pronto. Limpinho.`]],
    engasgou: [[`narr`, `Ele sobe tossindo. Ela não para de cantarolar.`], [`mae`, `Calma. Calma. Já acabou.`]],
  },
  cuspir: {
    antes: [[`narr`, `Cinco pratos. Quatro pessoas olhando ele comer.`], [`pensa:worried`, `Tem gosto amargo no fundo. Não engole.`]],
    cuspiu: [[`pensa`, `Quase tudo pro guardanapo. Quase.`]],
    comeu: [[`pensa:worried`, `Engoli. Engoli tudo.`]],
  },

  // ------------------------------------------------------------ Vigília
  correias: {
    antes: [[`pensa:worried`, `Correias. Nos pulsos e nos tornozelos.`], [`pensa:worried`, `Força. FORÇA.`]],
    depois: [[`narr`, `O couro não cede. Ninguém nem olha pra ele.`]],
  },
  // a primeira fala da vigília muda se ele não comeu
  acordaSemComer: [[`pensa:worried`, `Eu cuspi quase tudo. Mesmo assim minha cabeça tá girando.`]],
};
