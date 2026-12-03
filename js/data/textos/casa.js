// ============================================================================
//  CASA — os cômodos novos (banheiro, quarto dos pais, sótão, sala de baixo)
// ============================================================================
//  RASCUNHO: reescreva à vontade. Formato de cada fala: [`quem`, `texto`]
//  Estes textos valem em qualquer capítulo. O que muda num capítulo
//  específico fica no arquivo daquele capítulo (noite1.js, dia2.js…).
//  "vezes": a 1ª lista é a 1ª vez, a 2ª é a 2ª vez… depois repete a última.
// ============================================================================

export const TEXTOS_CASA = {
  // ------------------------------------------------------------- portas
  portaBanheiroDia1: [[`pensa`, `Trancada. Do outro lado, uma torneira pingando.`]],
  portaPaisTrancada: [[`pensa`, `Trancada. É o quarto deles.`]],
  portaPaisNoite: [[`pensa:worried`, `Alguém ronca do outro lado. Um ronco grosso, molhado.`]],
  portaDoPoraoNoite: [[`pensa`, `Puseram um cadeado novo na porta do porão. Brilhando.`]],
  portaDoPoraoTrancadaDia: [[`pensa`, `Trancada de novo. O Pai deve ter a chave no bolso.`]],
  // a gaveta da estante, depois do Dia 1
  gavetaVazia: [[`pensa`, `A gaveta tá vazia. Ele levou o caderno.`]],

  // ------------------------------------------------------------ alçapão
  alcapao: {
    semVara: [
      [`pensa`, `Um alçapão no teto, com uma cordinha. Alta demais pra alcançar.`],
      [`pensa`, `Com alguma coisa comprida dava pra puxar.`],
    ],
    deDia: [[`pensa`, `De dia não. Essa escada range, a casa inteira ia ouvir.`]],
    abre: [
      [`narr`, `A vara engancha na cordinha. Ele puxa devagar.`],
      [`narr`, `A escada desce rangendo, degrau por degrau.`],
    ],
    aberto: [[`pensa`, `O sótão. Daqui de baixo não dá pra ver nada lá em cima.`]],
  },

  // ------------------------------------------------------------ banheiro
  banheiro: {
    espelho: [
      [`pensa`, `O espelho tá coberto com uma toalha. Presa com fita.`],
      [`pensa:worried`, `"Tirar o espelho." Tava escrito no caderno.`],
    ],
    armario: [[`pensa`, `Remédio pra dormir, pra acordar, pra não sentir nada no meio.`]],
    ralo: {
      vezes: [
        [[`pensa:worried`, `Tem cabelo enrolado no ralo. E um pedacinho de carne preso na grade.`]],
        [[`pensa:worried`, `…Mexeu.`], [`pensa:worried`, `Mexeu, eu vi.`]],
        [[`pensa`, `Não vou olhar de novo.`]],
      ],
    },
    teto: {
      vezes: [
        [
          [`pensa:worried`, `Uma mancha marrom no teto, bem em cima da banheira. Tá úmida.`],
          [`narr`, `Pinga. Uma gota no chão, do lado do pé dele.`],
          [`pensa:worried`, `Cheiro de ferrugem. De açougue.`],
        ],
        [[`pensa:worried`, `Tá maior que antes.`]],
      ],
    },
    banheira: [[`pensa`, `Anéis escuros na louça, um em cima do outro. Como se tivessem enchido de alguma coisa e esvaziado bem devagar.`]],
  },

  // ------------------------------------------------------- quarto dos pais
  pais: {
    comoda: [[`pensa`, `Perfume, terço, uma escova cheia de cabelo comprido. E um pote de vidro com dentes de leite. Muitos dentes de leite.`]],
    retrato: [[`pensa`, `Os dois no dia do casamento. Ela sorrindo de verdade. Nunca vi ela sorrir assim.`]],
    cama: {
      vezes: [
        [[`pensa`, `Só um lado da cama tá desarrumado. O outro tá esticado, sem uma dobra.`]],
        [[`pensa:worried`, `Embaixo do travesseiro dela tem uma fotinho de ultrassom. Duas manchas.`]],
      ],
    },
    janela: [[`pensa`, `Pregaram tábuas por dentro. Entre uma e outra, só o escuro.`]],
    desenho: [[`pensa`, `Um desenho de criança, bem velho, emoldurado. Uma menina de mãos dadas com um bonequinho todo riscado de preto.`]],
    berco: {
      vezes: [
        [
          [`pensa`, `Um berço. Arrumado, lençol limpo, como se alguém fosse deitar hoje.`],
          [`pensa:worried`, `Tem dois travesseirinhos.`],
        ],
        [[`pensa`, `A caixinha de música tá aberta no travesseiro. Sem bailarina.`]],
      ],
    },
    guarda: [[`pensa`, `Roupa do Pai de um lado, da Mãe do outro. No meio, um cabide vazio com uma capa de plástico.`]],
    espelho: [[`pensa`, `Também coberto. Com um lençol.`]],
  },

  // ---------------------------------------------------------------- sótão
  sotao: {
    escuro: [[`pensa:worried`, `Não dá pra ver nada. Nem minha mão.`]],
    caixas: [
      [`pensa`, `Caixas de papelão. Escrito à mão, de canetão: ROUPINHAS. BRINQUEDOS. BEBÊ 1.`],
      [`pensa:worried`, `BEBÊ 2 tá lacrada com fita. Muita fita.`],
      // pista do cadeado do baú (puzzles.js → bau)
      [`pensa`, `Nas tampas, alguém desenhou uma lua, um olho e um triângulo. Nessa ordem, uma caixa em cima da outra.`],
    ],
    claraboia: {
      semFerramenta: [
        [`pensa`, `Uma claraboia. Pregaram por dentro, mas a madeira tá podre.`],
        [`pensa`, `Com alguma coisa pra fazer força, abre.`],
      ],
      semLencol: [
        [`narr`, `Os pregos saem gemendo. O vento frio entra de uma vez.`],
        [`pensa:worried`, `O telhado é alto. Muito alto. Se eu pular, quebro as pernas.`],
        [`pensa`, `Precisava de alguma coisa pra descer. Uma corda, um lençol…`],
      ],
      aberta: [[`pensa`, `O vento entra pela claraboia aberta.`]],
    },
    carne: {
      vezes: [
        [
          [`pensa:worried`, `Tem alguma coisa grudada na viga. Parece… carne.`],
          [`pensa:worried`, `Tá quente.`],
          [`narr`, `Pulsa. Bem devagar.`],
        ],
        [[`pensa:worried`, `Não encosto nisso de novo.`]],
      ],
    },
  },

  // -------------------------------------------------------- sala de baixo
  salaDeBaixo: {
    altar: [[`pensa:worried`, `Uma mesa de pedra, do tamanho de uma pessoa. Tem correias de couro nas pontas.`]],
    marcas: [[`pensa:worried`, `Riscos na parede, em grupos de quatro. Tem muitos. Alguns foram feitos com unha.`]],
  },
};


// ============================================================================
//  DOCUMENTOS NOVOS (mesmo formato dos DOCUMENTOS em textos.js)
// ============================================================================
export const DOCUMENTOS_CASA = {
  // pulseirinhas guardadas na caixinha de música do berço (quarto dos pais)
  pulseiras: {
    title: `Pulseirinhas de maternidade`,
    style: 'paper',
    pages: [{
      html: `<p>No fundo da caixinha de música, duas pulseirinhas de plástico amareladas, amarradas uma na outra com fita de cetim.</p>
             <p class="note">RN de Nathália — 1 — menina</p>
             <p class="note">RN de Nathália — 2 — menino</p>
             <p class="small">A segunda foi cortada com tesoura.</p>`,
    }],
  },
  // dentro do baú do sótão
  registros: {
    title: `Caderneta no baú`,
    style: 'notebook',
    pages: [
      {
        html: `<p class="small">(a letra não é a do Pai. É mais velha, inclinada.)</p>
               <p>Vigília. Cinco à mesa. Velas até o fim.</p>
               <p>Não veio.</p>`,
      },
      {
        html: `<p>Vigília. Seis à mesa. O menino chorou a noite inteira.</p>
               <p>Não veio. O menino foi devolvido.</p>
               <p class="note">o medo azeda.</p>`,
      },
      {
        html: `<p>Vigília. Quatro à mesa.</p>
               <p>Alguma coisa respondeu. Arranhou a pedra por baixo.</p>
               <p>Não veio, mas está perto.</p>`,
      },
      {
        html: `<p class="other-hand">a casa precisa estar pronta.<br>quarto limpo. espelhos cobertos.<br>ninguém fala o nome dele em voz alta antes da hora.</p>`,
      },
    ],
  },
};
