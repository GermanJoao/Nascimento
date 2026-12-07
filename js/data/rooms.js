// Definição dos cômodos da casa.
//
// Convenções:
//  - Todos os cômodos têm 720px de altura; a largura vem do fundo.
//  - "y" de móveis e personagens é a linha do chão onde eles apoiam (a base).
//    A profundidade de desenho é ordenada por esse y.
//  - block: [largura, profundidade] da área sólida no chão, centrada em x e
//    terminando em y (o Arthur não atravessa).
//  - interactables: pontos no chão perto dos quais o jogador pode apertar E.
//    "icon" é onde o indicador aparece; o que acontece está em story.js
//    (mesmo id) e o texto do rótulo em textos.js (TEXTOS_LUGARES).
//  - door: leva a outro cômodo (a story pode bloquear com "check").
//
// Capítulos (ver js/data/capitulos.js): prólogo, d1, n1, d2, n2, d3, n3, d4, vigília.
//  - Noites (prólogo, n1, n2, n3, vigília) são furtivas: barra de barulho.
//    "noite" substitui luz/som/NPCs do cômodo. "vigia" = quem pega o Arthur
//    se ele fizer barulho demais ali.
//  - Quando cada interação aparece:
//      caps: ['n1', 'd2']  só nesses capítulos
//      fase: 1             só no prólogo
//      fases: [1, 2]       de dia e de noite
//      (nada)              de dia (de noite só se for porta)
//  - props/interactables podem ter when: (state) => boolean.
//  - Quem está em cada cômodo (Mãe, Pai, Clara) vem de js/data/rotina.js.
//  - escuro: true = só se enxerga com fósforo aceso (sótão).

import { TEXTOS_LUGARES } from './textos.js';
import { npcsDoComodo } from './rotina.js';

// faixa vertical onde o Arthur anda (igual em todos os cômodos). Um cômodo pode
// ter a sua: walk: { yMin, yMax } dentro dele.
export const WALK = { yMin: 512, yMax: 690 };

export const ROOMS = {
  basement: {
    bg: 'bg_basement',
    width: 1500,
    floor: 'concrete',
    ambient: 0x8a8a90,
    shade: 0.5,
    ambience: ['amb_house', 'amb_rain'],
    vigia: 'mae',
    props: [
      { key: 'caixas', x: 170, y: 520, block: [230, 24] },
      { key: 'estante_porao', x: 440, y: 500, block: [230, 18] },
      { key: 'aquecedor', x: 780, y: 500, block: [140, 18] },
      { key: 'colchonete', x: 1150, y: 520, block: [330, 22] },
      { key: 'cadeira_cativeiro', x: 620, y: 612, scale: 0.72, block: [110, 20], depth: 590 },
      { key: 'cordas_chao', x: 640, y: 640, when: (s) => !s.flag('amarrado') },
      { key: 'escada_porao', x: 1290, y: 700, depth: 520, block: [60, 40] },
      // Dia 3 em diante: a parede nova foi aberta (passagem para a sala de baixo)
      { key: 'buraco_parede', x: 975, y: 448, depth: -900, when: (s) => s.flag('parede_aberta') },
    ],
    foreground: [{ key: 'fg_chair', x: 120, y: 820, scroll: 1.3 }],
    lights: [
      { x: 620, y: 170, r: 380, color: 0xffd8a0, alpha: 0.5, flicker: 0.6 },
      { x: 325, y: 100, r: 140, color: 0x6a88ff, alpha: 0.2 },
      { x: 975, y: 550, r: 160, color: 0xff3a1a, alpha: 0.35, pulse: true },
      { x: 1405, y: 270, r: 90, color: 0xffcf8a, alpha: 0.3 },
    ],
    interactables: [
      { id: 'bs_ropes', fase: 1, x: 620, y: 640, icon: [620, 330], r: 60, when: (s) => s.flag('amarrado') },
      { id: 'bs_boxes', fase: 1, x: 200, y: 545, icon: [200, 270] },
      { id: 'bs_shelf', fase: 1, x: 440, y: 530, icon: [440, 190] },
      { id: 'bs_window', fase: 1, x: 325, y: 530, icon: [325, 150] },
      { id: 'bs_chair', fase: 1, x: 690, y: 650, icon: [620, 380], when: (s) => !s.flag('amarrado') },
      { id: 'bs_heater', fase: 1, x: 780, y: 530, icon: [780, 200] },
      { id: 'bs_wall', fase: 1, x: 975, y: 560, icon: [975, 160] },
      { id: 'bs_mattress', fase: 1, x: 1150, y: 550, icon: [1150, 400] },
      { id: 'bs_stairs', fase: 1, x: 1190, y: 600, icon: [1300, 330], door: { to: 'kitchen', spawn: { x: 1500, y: 540, face: -1 } } },
      // jogo completo
      { id: 'bs_escada', caps: ['d3', 'vigilia'], x: 1190, y: 600, icon: [1300, 330], door: { to: 'kitchen', spawn: { x: 1500, y: 540, face: -1 } } },
      { id: 'bs_buraco', caps: ['d3', 'vigilia'], x: 975, y: 560, icon: [975, 140], when: (s) => s.flag('parede_aberta'), door: { to: 'sub_basement', spawn: { x: 1280, y: 560, face: -1 } } },
      { id: 'bs_ferramentas', caps: ['d3'], x: 440, y: 530, icon: [440, 190] },
    ],
    start: { x: 620, y: 640, face: -1 },
  },

  guestroom: {
    bg: 'bg_guestroom',
    width: 1600,
    floor: 'wood',
    ambient: 0x9a92b4,
    ambience: ['amb_rain', 'amb_house'],
    props: [
      { key: 'nightstand', x: 420, y: 506, block: [90, 22] },
      { key: 'bed_guest', x: 640, y: 612, block: [410, 46] },
      { key: 'wardrobe', x: 1165, y: 500, block: [196, 20] },
      // a roupa branca dobrada na cadeira: no Dia 4 ele já está vestido com ela
      { key: 'chair_clothes', x: 1320, y: 604, block: [80, 22], when: (s) => !['d4', 'vigilia'].includes(s.cap) },
    ],
    foreground: [{ key: 'fg_curtain', x: 1640, y: 720, scroll: 1.25 }],
    noite: {
      shade: 0.62,
      ambience: ['amb_rain', 'amb_house'],
      lights: [
        { x: 320, y: 215, r: 170, color: 0x6a88ff, alpha: 0.22 },
        { x: 1440, y: 440, r: 120, color: 0xffd8a0, alpha: 0.18 },
      ],
      npcs: [],
    },
    lights: [
      { x: 420, y: 282, r: 300, color: 0xffb870, alpha: 0.5 },
      { x: 760, y: 150, r: 420, color: 0xffd8a0, alpha: 0.45, flicker: 0.25 },
      { x: 320, y: 215, r: 160, color: 0x6a88ff, alpha: 0.18 },
    ],
    interactables: [
      { id: 'gr_window', x: 320, y: 530, icon: [320, 112] },
      { id: 'gr_nightstand', x: 430, y: 530, icon: [420, 228] },
      { id: 'gr_mirror', x: 658, y: 530, icon: [658, 124] },
      { id: 'gr_bed', x: 640, y: 650, icon: [640, 380], r: 140 },
      { id: 'gr_drawings', x: 960, y: 530, icon: [960, 140] },
      { id: 'gr_wardrobe', x: 1165, y: 530, icon: [1165, 140] },
      { id: 'gr_chair', x: 1320, y: 640, icon: [1320, 410] },
      { id: 'gr_door', x: 1440, y: 530, icon: [1440, 170], door: { to: 'hallway', spawn: { x: 180, y: 560, face: 1 } } },
      // noites 1–3: deitar (acaba a noite) e o criado-mudo (grampo reserva)
      { id: 'gr_dormir', caps: ['n1', 'n2', 'n3'], x: 640, y: 650, icon: [640, 380], r: 140 },
      { id: 'gr_criado_noite', caps: ['n2', 'n3'], x: 430, y: 530, icon: [420, 228] },
    ],
    start: { x: 720, y: 660, face: 1 },
  },

  hallway: {
    bg: 'bg_hallway',
    width: 2200,
    floor: 'wood',
    ambient: 0x8a9a8c,
    ambience: ['amb_rain', 'amb_house', 'amb_clock'],
    vigia: 'clara',
    noite: {
      shade: 0.62,
      ambience: ['amb_rain', 'amb_clock'],
      lights: [
        { x: 1750, y: 195, r: 170, color: 0x6a88ff, alpha: 0.2 },
        { x: 820, y: 440, r: 120, color: 0xffd8a0, alpha: 0.25 },
      ],
      npcs: [],
    },
    props: [
      { key: 'clock', x: 1290, y: 498, block: [100, 18] },
      { key: 'phone_table', x: 1760, y: 500, block: [120, 18] },
      // jogo completo: porta do quarto dos pais e o alçapão do sótão
      { key: 'porta_pais', x: 345, y: 450, depth: -900 },
      { key: 'cordinha_alcapao', x: 1215, y: 236, depth: -800, when: (s) => !s.flag('alcapao_aberto') },
      // depth 510: na frente do relógio (498), que fica encostado na parede, e atrás do Arthur
      { key: 'escada_sotao', x: 1215, y: 560, depth: 510, when: (s) => s.flag('alcapao_aberto') },
    ],
    foreground: [
      { key: 'fg_coatrack', x: 640, y: 760, scroll: 1.3 },
      { key: 'fg_plant', x: 1600, y: 800, scroll: 1.3 },
    ],
    lights: [
      { x: 330, y: 165, r: 280, color: 0xffc880, alpha: 0.5 },
      { x: 1000, y: 165, r: 280, color: 0xffc880, alpha: 0.5, flicker: 0.5 },
      { x: 1880, y: 165, r: 280, color: 0xffc880, alpha: 0.45 },
      { x: 1750, y: 195, r: 170, color: 0x6a88ff, alpha: 0.15 },
    ],
    interactables: [
      { id: 'hw_door_guest', x: 180, y: 530, icon: [180, 170], door: { to: 'guestroom', spawn: { x: 1440, y: 560, face: -1 } } },
      { id: 'hw_photo_family', fases: [1, 2], x: 530, y: 530, icon: [530, 112] },
      { id: 'hw_photo_old', fases: [1, 2], x: 676, y: 530, icon: [676, 130] },
      { id: 'hw_door_clara', x: 820, y: 530, icon: [820, 170], door: { to: 'clara_room', spawn: { x: 130, y: 560, face: 1 } } },
      { id: 'hw_sampler', fases: [1, 2], x: 1150, y: 530, icon: [1150, 110] },
      { id: 'hw_clock', fases: [1, 2], x: 1290, y: 528, icon: [1290, 130] },
      { id: 'hw_door_bath', fases: [1, 2], x: 1480, y: 530, icon: [1480, 172], door: { to: 'bathroom', spawn: { x: 220, y: 570, face: 1 } } },
      { id: 'hw_door_pais', fases: [1, 2], x: 345, y: 530, icon: [345, 170], door: { to: 'parents_room', spawn: { x: 220, y: 570, face: 1 } } },
      { id: 'hw_alcapao', caps: ['n1', 'd2', 'n2', 'd3', 'n3'], x: 1215, y: 540, icon: [1215, 270], door: { to: 'attic', spawn: { x: 260, y: 600, face: 1 } } },
      { id: 'hw_phone', fases: [1, 2], x: 1760, y: 530, icon: [1760, 250] },
      { id: 'hw_arch', x: 2080, y: 530, icon: [2080, 130], door: { to: 'livingroom', spawn: { x: 120, y: 560, face: 1 } } },
    ],
    start: { x: 180, y: 560, face: 1 },
  },

  clara_room: {
    bg: 'bg_clara_room',
    width: 1500,
    floor: 'wood',
    ambient: 0xae94a6,
    ambience: ['amb_rain', 'amb_house'],
    props: [
      { key: 'bed_clara', x: 310, y: 622, block: [380, 44] },
      { key: 'altar_shelf', x: 740, y: 500, block: [220, 18] },
      { key: 'dollhouse', x: 1050, y: 540, block: [200, 22] },
      { key: 'desk', x: 1330, y: 505, block: [230, 18] },
    ],
    foreground: [{ key: 'fg_curtain', x: -140, y: 720, scroll: 1.25, flip: true }],
    lights: [
      { x: 740, y: 420, r: 260, color: 0xffb060, alpha: 0.55, flicker: 0.35 },
      { x: 1340, y: 300, r: 260, color: 0xffd090, alpha: 0.45 },
      { x: 475, y: 210, r: 170, color: 0x6a88ff, alpha: 0.15 },
    ],
    npcs: npcsDoComodo('clara_room'),
    noite: {
      shade: 0.62,
      ambience: ['amb_rain', 'amb_house'],
      lights: [{ x: 740, y: 420, r: 200, color: 0xffb060, alpha: 0.3, flicker: 0.5 }],
      npcs: [],
    },
    interactables: [
      { id: 'cr_door', x: 120, y: 530, icon: [120, 170], door: { to: 'hallway', spawn: { x: 820, y: 560, face: 1 } } },
      { id: 'cr_bed', x: 330, y: 660, icon: [250, 420], r: 140 },
      { id: 'cr_window', x: 475, y: 530, icon: [475, 112] },
      { id: 'cr_shrine', x: 740, y: 530, icon: [740, 90] },
      { id: 'cr_dollhouse', x: 1050, y: 575, icon: [1050, 240] },
      { id: 'cr_poster', x: 1180, y: 530, icon: [1180, 112] },
      { id: 'cr_desk', x: 1300, y: 530, icon: [1280, 360] },
    ],
    start: { x: 130, y: 560, face: 1 },
  },

  livingroom: {
    bg: 'bg_livingroom',
    width: 2300,
    floor: 'wood',
    ambient: 0xa08a90,
    ambience: ['amb_rain', 'amb_house', 'amb_fire'],
    props: [
      { key: 'tv', x: 430, y: 505, block: [200, 18] },
      { key: 'sofa', x: 660, y: 514, block: [390, 20] },
      { key: 'coffee_table', x: 640, y: 614, block: [250, 30] },
      { key: 'armchair', x: 1110, y: 566, block: [160, 30] },
      { key: 'floor_lamp', x: 1205, y: 506, block: [40, 12] },
      { key: 'bookshelf', x: 1420, y: 500, block: [330, 18] },
    ],
    foreground: [{ key: 'fg_plant', x: 2010, y: 800, scroll: 1.3 }],
    lights: [
      { x: 900, y: 410, r: 330, color: 0xff6a3a, alpha: 0.45, flicker: 0.4 },
      { x: 560, y: 155, r: 260, color: 0xffc880, alpha: 0.4 },
      { x: 1205, y: 210, r: 300, color: 0xffd090, alpha: 0.5 },
      { x: 2040, y: 155, r: 260, color: 0xffc880, alpha: 0.35, flicker: 0.6 },
      { x: 430, y: 380, r: 160, color: 0x9ad0ff, alpha: 0.25, flicker: 0.9 },
    ],
    npcs: npcsDoComodo('livingroom'),
    vigia: 'pai',
    noite: {
      shade: 0.6,
      ambience: ['amb_rain', 'amb_house'],
      lights: [
        { x: 900, y: 420, r: 220, color: 0xff4a2a, alpha: 0.25, flicker: 0.3 },
        { x: 1665, y: 210, r: 160, color: 0x6a88ff, alpha: 0.18 },
        { x: 430, y: 380, r: 130, color: 0x9ad0ff, alpha: 0.18, flicker: 0.9 },
      ],
      npcs: [],
    },
    interactables: [
      { id: 'lr_arch', x: 110, y: 530, icon: [110, 130], door: { to: 'hallway', spawn: { x: 2060, y: 560, face: -1 } } },
      { id: 'lr_tv', fases: [1, 2], x: 430, y: 530, icon: [430, 250] },
      { id: 'lr_sofa', fases: [1, 2], x: 760, y: 530, icon: [760, 300] },
      { id: 'lr_table', fases: [1, 2], x: 600, y: 650, icon: [600, 500], r: 130 },
      { id: 'lr_portrait', fases: [1, 2], x: 900, y: 530, icon: [900, 60] },
      { id: 'lr_bookshelf', x: 1420, y: 530, icon: [1420, 60], r: 150 },
      { id: 'lr_window', x: 1665, y: 530, icon: [1665, 100] },
      { id: 'lr_front_door', fases: [1, 2], x: 1880, y: 530, icon: [1880, 160] },
      { id: 'lr_door_kitchen', x: 2190, y: 530, icon: [2190, 170], door: { to: 'kitchen', spawn: { x: 120, y: 560, face: 1 } } },
    ],
    start: { x: 120, y: 560, face: 1 },
  },

  kitchen: {
    bg: 'bg_kitchen',
    width: 1700,
    floor: 'tile',
    ambient: 0xa8a48a,
    ambience: ['amb_rain', 'amb_fridge', 'amb_boil', 'amb_choir'],
    props: [
      { key: 'counter', x: 560, y: 500, block: [580, 18] },
      { key: 'fridge', x: 1340, y: 500, block: [150, 18] },
      { key: 'dining_table', x: 800, y: 650, block: [440, 40] },
      // o molho de chaves no gancho: só no prólogo (depois o Pai guarda com ele)
      { key: 'molho_chaves', x: 228, y: 320, depth: -500, when: (s) => s.cap === 'prologo' && !s.has('molho') },
    ],
    vigia: 'mae',
    noite: {
      shade: 0.62,
      ambience: ['amb_rain', 'amb_fridge', 'amb_choir'],
      lights: [
        { x: 630, y: 280, r: 220, color: 0x6a88ff, alpha: 0.28 },
        { x: 1500, y: 450, r: 200, color: 0xff3a1a, alpha: 0.35, pulse: true },
        { x: 1340, y: 300, r: 120, color: 0xc8e8ff, alpha: 0.12, flicker: 0.2 },
      ],
      npcs: [],
    },
    foreground: [{ key: 'fg_chair', x: 260, y: 800, scroll: 1.3 }],
    lights: [
      { x: 820, y: 210, r: 420, color: 0xffd8a0, alpha: 0.5, flicker: 0.15 },
      { x: 1500, y: 450, r: 200, color: 0xff3a1a, alpha: 0.45, pulse: true },
      { x: 630, y: 280, r: 160, color: 0x6a88ff, alpha: 0.15 },
    ],
    npcs: npcsDoComodo('kitchen'),
    interactables: [
      { id: 'kt_door', x: 110, y: 530, icon: [110, 170], door: { to: 'livingroom', spawn: { x: 2180, y: 560, face: -1 } } },
      { id: 'kt_hook', fase: 1, x: 228, y: 530, icon: [228, 200] },
      { id: 'kt_drawer', x: 330, y: 530, icon: [330, 380] },
      { id: 'kt_stove', x: 500, y: 530, icon: [565, 300] },
      { id: 'kt_table', fases: [1, 2], x: 800, y: 690, icon: [800, 420], r: 150 },
      { id: 'kt_jars', fases: [1, 2], x: 985, y: 530, icon: [985, 108] },
      { id: 'kt_calendar', fases: [1, 2], x: 1185, y: 530, icon: [1185, 112] },
      { id: 'kt_fridge', fases: [1, 2], x: 1340, y: 530, icon: [1340, 160] },
      // noites 2 e 3: caixa de fósforos em cima do fogão (reserva, se não pegou de dia)
      { id: 'kt_fogao_noite', caps: ['n2', 'n3'], x: 500, y: 530, icon: [565, 300], when: (s) => !s.has('fosforos') && !s.flag('fosforos_fogao') },
      { id: 'kt_basement', x: 1500, y: 530, icon: [1500, 170], door: { to: 'basement', spawn: { x: 1190, y: 600, face: -1 } } },
    ],
    start: { x: 120, y: 560, face: 1 },
  },

  // ==================================================== jogo completo
  bathroom: {
    bg: 'bg_bathroom',
    width: 1300,
    floor: 'tile',
    ambient: 0x9aa49a,
    ambience: ['amb_rain', 'amb_house'],
    vigia: 'mae',
    props: [
      { key: 'pia', x: 380, y: 520, block: [140, 18] },
      { key: 'vaso', x: 560, y: 515, block: [110, 18] },
      { key: 'banheira', x: 1060, y: 545, block: [380, 34] },
    ],
    lights: [
      { x: 640, y: 160, r: 380, color: 0xffe2a8, alpha: 0.45, flicker: 0.5 },
      { x: 1130, y: 95, r: 140, color: 0x6a88ff, alpha: 0.18 },
    ],
    noite: {
      shade: 0.64,
      ambience: ['amb_rain'],
      lights: [{ x: 1130, y: 95, r: 160, color: 0x6a88ff, alpha: 0.22 }, { x: 760, y: 230, r: 90, color: 0xffe2a8, alpha: 0.15 }],
      npcs: [],
    },
    interactables: [
      { id: 'ba_door', x: 150, y: 540, icon: [120, 170], door: { to: 'hallway', spawn: { x: 1480, y: 560, face: -1 } } },
      { id: 'ba_espelho', fases: [1, 2], x: 380, y: 545, icon: [380, 90] },
      { id: 'ba_armario', fases: [1, 2], x: 770, y: 530, icon: [770, 120] },
      { id: 'ba_ralo', fases: [1, 2], x: 700, y: 615, icon: [700, 470], r: 90 },
      { id: 'ba_teto', fases: [1, 2], x: 980, y: 580, icon: [1050, 70] },
      { id: 'ba_banheira', fases: [1, 2], x: 900, y: 580, icon: [930, 330] },
      // atrás da cortina do box: esconderijo
      { id: 'ba_box', caps: ['n1', 'n2', 'n3'], esconderijo: true, x: 1180, y: 580, icon: [1180, 300] },
    ],
    start: { x: 220, y: 570, face: 1 },
  },

  parents_room: {
    bg: 'bg_parents_room',
    width: 1700,
    floor: 'wood',
    ambient: 0xa8949c,
    ambience: ['amb_rain', 'amb_house'],
    vigia: 'pai',
    props: [
      { key: 'comoda', x: 300, y: 505, block: [210, 18] },
      { key: 'cama_casal', x: 640, y: 640, block: [450, 46] },
      { key: 'berco', x: 1100, y: 600, block: [220, 26] },
      { key: 'guarda_roupa_pais', x: 1360, y: 500, block: [210, 18] },
    ],
    lights: [
      { x: 1236, y: 182, r: 300, color: 0xffd090, alpha: 0.45, flicker: 0.2 },
      { x: 940, y: 210, r: 180, color: 0x6a88ff, alpha: 0.14 },
    ],
    noite: {
      shade: 0.66,
      ambience: ['amb_rain'],
      lights: [{ x: 940, y: 210, r: 170, color: 0x6a88ff, alpha: 0.18 }],
      npcs: [],
    },
    npcs: npcsDoComodo('parents_room'),
    interactables: [
      { id: 'pq_door', x: 150, y: 540, icon: [120, 170], door: { to: 'hallway', spawn: { x: 345, y: 560, face: 1 } } },
      { id: 'pq_comoda', fases: [1, 2], x: 300, y: 530, icon: [300, 250] },
      { id: 'pq_retrato', fases: [1, 2], x: 585, y: 530, icon: [585, 90] },
      { id: 'pq_cama', fases: [1, 2], x: 640, y: 665, icon: [640, 420], r: 130 },
      { id: 'pq_janela', fases: [1, 2], x: 940, y: 530, icon: [940, 100] },
      { id: 'pq_desenho', fases: [1, 2], x: 1055, y: 540, icon: [1055, 130] },
      { id: 'pq_berco', fases: [1, 2], x: 1100, y: 625, icon: [1100, 330] },
      { id: 'pq_guarda', fases: [1, 2], x: 1360, y: 530, icon: [1360, 130] },
      { id: 'pq_espelho', fases: [1, 2], x: 1535, y: 530, icon: [1535, 80] },
    ],
    start: { x: 220, y: 570, face: 1 },
  },

  attic: {
    bg: 'bg_attic',
    width: 1600,
    floor: 'wood',
    ambient: 0xb0a090,
    escuro: true,
    ambience: ['amb_rain'],
    vigia: 'pai',
    props: [
      { key: 'caixas_sotao', x: 470, y: 525, block: [250, 22] },
      { key: 'bau', x: 780, y: 535, block: [250, 24] },
      // a Mãe (easter egg): dos ombros pra baixo, presa na viga do teto (y 152),
      // os pés sem encostar no chão. y = onde ficam os pés (152 + 248 de altura).
      { key: 'mae_pendurada', x: 960, y: 400, depth: 300, balanco: 1.2, when: (s) => s.flag('mae_no_sotao') },
    ],
    lights: [{ x: 1120, y: 170, r: 160, color: 0x6a88ff, alpha: 0.2 }],
    interactables: [
      { id: 'at_alcapao', x: 210, y: 600, icon: [210, 470], door: { to: 'hallway', spawn: { x: 1215, y: 570, face: 1 } } },
      { id: 'at_caixas', fases: [1, 2], x: 470, y: 550, icon: [470, 260] },
      { id: 'at_bau', fases: [1, 2], x: 780, y: 560, icon: [780, 320] },
      // noEscuro: a claraboia deixa entrar luz da lua, então dá pra achar mesmo sem fósforo
      { id: 'at_claraboia', fases: [1, 2], noEscuro: true, x: 1120, y: 540, icon: [1120, 160] },
      { id: 'at_carne', fases: [1, 2], x: 1360, y: 540, icon: [1360, 110] },
      { id: 'at_mae', fases: [1, 2], x: 960, y: 560, icon: [960, 110], when: (s) => s.flag('mae_no_sotao') },
    ],
    start: { x: 260, y: 600, face: 1 },
  },

  sub_basement: {
    bg: 'bg_sub_basement',
    width: 1500,
    floor: 'concrete',
    ambient: 0xb09080,
    shade: 0.45,
    ambience: ['amb_vigilia'],
    semParanoia: true,
    props: [
      { key: 'cadeiras_vigilia', x: 300, y: 545, block: [260, 18] },
      { key: 'altar_vigilia', x: 750, y: 610, block: [400, 40] },
      { key: 'cadeiras_vigilia', x: 1180, y: 545, flip: true, block: [260, 18] },
    ],
    lights: [
      { x: 220, y: 250, r: 230, color: 0xff9a4a, alpha: 0.5, flicker: 0.4 },
      { x: 560, y: 250, r: 230, color: 0xff9a4a, alpha: 0.5, flicker: 0.4 },
      { x: 940, y: 250, r: 230, color: 0xff9a4a, alpha: 0.5, flicker: 0.4 },
      { x: 1180, y: 250, r: 230, color: 0xff9a4a, alpha: 0.5, flicker: 0.4 },
    ],
    interactables: [
      { id: 'sb_escada', x: 1300, y: 560, icon: [1380, 260], door: { to: 'basement', spawn: { x: 975, y: 580, face: -1 } } },
      { id: 'sb_altar', fases: [1, 2], x: 750, y: 650, icon: [750, 380], r: 130 },
      { id: 'sb_marcas', fases: [1, 2], x: 470, y: 540, icon: [470, 100] },
    ],
    start: { x: 1280, y: 560, face: -1 },
  },
};

// Nomes dos cômodos e rótulos das interações vêm de js/data/textos.js
// (TEXTOS_LUGARES). Aqui eles são copiados para dentro de cada cômodo.
for (const [id, room] of Object.entries(ROOMS)) {
  const t = TEXTOS_LUGARES[id] || {};
  room.name = t.nome || id;
  for (const it of room.interactables) it.label = t.coisas?.[it.id] ?? it.id;
}
