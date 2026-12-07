import { PERSONAGENS } from './data/personagens.js';

// Manifesto de todos os assets carregados pelo jogo.
// Para trocar uma arte, substitua o arquivo PNG mantendo o nome (ou altere o
// caminho aqui). Os números são só o tamanho de referência da arte atual;
// o jogo usa o tamanho real do PNG que você colocar.

// Os personagens NÃO estão aqui: os desenhos deles ficam em js/data/personagens.js.

const props = {
  altar_shelf: [230, 140], armchair: [180, 210], bed_clara: [400, 230], bed_guest: [440, 220],
  bookshelf: [340, 420], chair_clothes: [120, 180], clock: [110, 340], coffee_table: [270, 90],
  counter: [580, 170], desk: [240, 240], dining_table: [460, 190], dollhouse: [220, 280],
  fg_chair: [200, 360], fg_coatrack: [200, 560], fg_curtain: [220, 720], fg_plant: [300, 460],
  floor_lamp: [100, 340], fridge: [160, 310], nightstand: [110, 250], phone_table: [130, 210],
  sofa: [400, 200], tv: [210, 230], wardrobe: [210, 340],
  // porão (Fase 1) — arte provisória
  cadeira_cativeiro: [180, 272], cordas: [180, 340], cordas_chao: [200, 60], escada_porao: [340, 422],
  estante_porao: [240, 302], caixas: [250, 232], aquecedor: [160, 282], colchonete: [350, 98],
  molho_chaves: [60, 70], vulto: [160, 420],
  // jogo completo (tools/gen_capitulos.py + tools/pintar_cenario.mjs) — arte provisória
  porta_pais: [160, 270], cordinha_alcapao: [80, 236], escada_sotao: [160, 442], buraco_parede: [190, 300],
  pia: [180, 242], vaso: [150, 202], banheira: [400, 262],
  cama_casal: [480, 242], berco: [240, 242], comoda: [220, 222], guarda_roupa_pais: [220, 342],
  caixas_sotao: [270, 212], bau: [260, 172], altar_vigilia: [420, 242], cadeiras_vigilia: [270, 172],
  // feita do desenho da Mãe (dos ombros pra baixo), não do gen_capitulos.py
  mae_pendurada: [93, 248],
};

// efeitos de tela cheia (sangue tratado por tools/tratar_sangue.sh, aparição por tools/tratar_monstro.sh)
const efeitos = {
  sangue_slash1: 'sangue_slash1.png', sangue_slash2: 'sangue_slash2.png', sangue_slash_heavy: 'sangue_slash_heavy.png',
  sangue_splat: 'sangue_splat.png', sangue_spray: 'sangue_spray.png', adao_aparicao: 'adao_aparicao.jpg',
};

export const BACKGROUNDS = {
  bg_guestroom: [1600, 720], bg_hallway: [2200, 720], bg_clara_room: [1500, 720],
  bg_livingroom: [2300, 720], bg_kitchen: [1700, 720], bg_basement: [1500, 720], title_bg: [1376, 768],
  bg_bathroom: [1300, 720], bg_parents_room: [1700, 720], bg_attic: [1600, 720], bg_sub_basement: [1500, 720],
};

export const IMAGE_ASSETS = [
  ...Object.entries(props).map(([k, [w, h]]) => ({ key: k, url: `assets/objects/${k}.png`, w, h })),
  ...Object.entries(BACKGROUNDS).map(([k, [w, h]]) => ({ key: k, url: `assets/backgrounds/${k}.png`, w, h })),
  ...Object.entries(efeitos).map(([k, f]) => ({ key: k, url: `assets/efeitos/${f}`, w: 1280, h: 720 })),
  { key: 'adao_cabeca', url: 'assets/characters/adao/adao_cabeca.png', w: 650, h: 1134 },
  // manchas soltas para o cenário (recortadas por tools/recortar_manchas.sh)
  { key: 'mancha_1', url: 'assets/efeitos/mancha_1.png', w: 320, h: 300 },
  { key: 'mancha_2', url: 'assets/efeitos/mancha_2.png', w: 260, h: 240 },
  { key: 'mancha_3', url: 'assets/efeitos/mancha_3.png', w: 420, h: 420 },
  { key: 'mancha_4', url: 'assets/efeitos/mancha_4.png', w: 420, h: 420 },
  { key: 'glow', url: 'assets/interface/glow.png', w: 256, h: 256 },
  { key: 'vignette', url: 'assets/interface/vignette.png', w: 1280, h: 720 },
  { key: 'key_e', url: 'assets/interface/key_e.png', w: 48, h: 48 },
];

// Retratos usados pela caixa de diálogo, montados a partir de personagens.js:
//   'mae' → retratos.normal da Mãe;  'mae:open' → retratos.open da Mãe.
export const PORTRAITS = {};
for (const [id, p] of Object.entries(PERSONAGENS)) {
  for (const [humor, arquivo] of Object.entries(p.retratos || {})) {
    PORTRAITS[humor === 'normal' ? id : `${id}:${humor}`] = arquivo;
  }
}

// Tamanho de referência de cada imagem: se o PNG novo tiver outro tamanho
// (ex.: desenhado no dobro), o jogo reduz/aumenta para ocupar o mesmo espaço.
const REF = Object.fromEntries(IMAGE_ASSETS.map((a) => [a.key, [a.w, a.h]]));
export function refScale(scene, key) {
  const ref = REF[key];
  if (!ref || !scene.textures.exists(key)) return 1;
  const src = scene.textures.get(key).getSourceImage();
  return src.height ? ref[1] / src.height : 1;
}

// Tela de título: onde fica a janela acesa dentro de title_bg, em fração da
// imagem (0 = esquerda/topo, 1 = direita/base). SE A ARTE DO TÍTULO MUDAR,
// ajuste aqui (abra o PNG, veja o centro da janela e divida pela largura/altura).
export const TITULO_JANELA = { x: 0.609, y: 0.415 };
