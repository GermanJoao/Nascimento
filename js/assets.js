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
};

export const BACKGROUNDS = {
  bg_guestroom: [1600, 720], bg_hallway: [2200, 720], bg_clara_room: [1500, 720],
  bg_livingroom: [2300, 720], bg_kitchen: [1700, 720], bg_basement: [1500, 720], title_bg: [1376, 768],
};

export const IMAGE_ASSETS = [
  ...Object.entries(props).map(([k, [w, h]]) => ({ key: k, url: `assets/objects/${k}.png`, w, h })),
  ...Object.entries(BACKGROUNDS).map(([k, [w, h]]) => ({ key: k, url: `assets/backgrounds/${k}.png`, w, h })),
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
