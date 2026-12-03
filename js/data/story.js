// ============================================================================
//  ROTEIRO — QUANDO cada coisa acontece
// ============================================================================
//
//  Os TEXTOS não ficam aqui: estão todos em js/data/textos.js.
//  Este arquivo só decide a ordem dos acontecimentos, os sons, os itens
//  e as condições (ex.: "só se a Clara estiver no quarto").
//
//  Cada interação é uma função que recebe "ctx" (ver RoomScene.makeContext):
//    falas(ctx, lista)            mostra uma lista de falas de textos.js
//    porVez(ctx, id, {vezes})     mostra a lista certa conforme a vez
//    ctx.read(idDoDocumento)      abre o leitor de documentos
//    ctx.choose(quem, texto, [opções]) → número da opção escolhida
//    ctx.state                    flags, itens e contagens (ver systems/state.js)
//    ctx.sfx, ctx.wait, ctx.toast, ctx.flicker, ctx.goto, ctx.ending…
//    ctx.npc(id), ctx.spawnNpc, ctx.walkNpc, ctx.removeNpc, ctx.walkPlayer
// ============================================================================

import { TEXTOS_FASE1 as F1, TEXTOS_FASE2 as F2, TEXTOS_ITENS as ITENS, TEXTOS_SUSSURROS, DOCUMENTOS } from './textos.js';

export const DOCS = DOCUMENTOS;
export const DOC_TITLES = Object.fromEntries(Object.entries(DOCS).map(([k, v]) => [k, v.title]));

// ---------------------------------------------------------------------------
// FUNÇÕES AUXILIARES
// ---------------------------------------------------------------------------

/** Mostra uma lista de falas, uma depois da outra. */
async function falas(ctx, lista) {
  for (const [quem, texto] of lista || []) await ctx.say(quem, texto);
}

/** Conta mais uma vez e mostra a lista de falas daquela vez (a última se repete). */
async function porVez(ctx, id, { vezes }) {
  const n = ctx.state.touch(id);
  await falas(ctx, vezes[Math.min(n, vezes.length) - 1]);
}

// ---------------------------------------------------------------------------
// EVENTOS
// ---------------------------------------------------------------------------
export const EVENTS = {
  async intro(ctx) {
    if (ctx.state.flag('fase1')) return EVENTS.introBasement(ctx);
    ctx.state.set('intro_done');
    await ctx.wait(600);
    await falas(ctx, F2.acorda);
    await falas(ctx, F2.acordaPeguPor[ctx.state.flags.pego_por]);
    await falas(ctx, F2.acordaFim);
    ctx.hint(true);
  },

  /** A Clara destranca a porta do quarto de hóspedes. */
  async claraVisit(ctx) {
    if (ctx.state.flag('door_unlocked')) return;
    ctx.state.set('door_unlocked');
    await ctx.wait(300);
    ctx.sfx('unlock');
    await ctx.wait(450);
    ctx.sfx('unlock');
    await ctx.wait(450);
    ctx.sfx('door_open');
    await ctx.wait(300);
    ctx.spawnNpc('clara', 'clara', 1440, 532, -1);
    ctx.facePlayerTo(1440);
    await ctx.walkNpc('clara', Math.min(1330, ctx.playerX() + 170), 560);
    const T = F2.claraVisita;
    await falas(ctx, T.chega);
    await falas(ctx, T.peguPor[ctx.state.flags.pego_por]);
    await falas(ctx, T.conversa);
    await ctx.walkNpc('clara', 1440, 532);
    ctx.removeNpc('clara');
    ctx.sfx('door_open');
    ctx.toast(T.aviso);
    ctx.hint(false);
    ctx.save();
  },

  /** Depois de pegar a chave, a Mãe chama o Pai para a cozinha. */
  async paiCalled(ctx) {
    await falas(ctx, F2.paiChamado.antes);
    ctx.sfx('door_open');
    ctx.spawnNpc('pai', 'pai', 110, 540, 1);
    await ctx.walkNpc('pai', 300, 640, 130);
    ctx.state.set('pai_moved');
    await falas(ctx, F2.paiChamado.depois);
    ctx.save();
  },

  /** Final da demo, depois de ler o caderno. */
  async finale(ctx) {
    const T = F2.final;
    ctx.state.set('ending');
    await falas(ctx, T.antes);
    ctx.sfx('sting');
    await ctx.flicker(4);
    ctx.spawnNpc('clara', 'clara', ctx.playerX() - 220, 560, 1);
    ctx.sfx('heartbeat');
    await ctx.wait(900);
    ctx.facePlayerTo(ctx.playerX() - 220);
    await falas(ctx, T.clara);
    ctx.sfx('heartbeat');
    await falas(ctx, T.chamado);
    await ctx.ending(T.linhas);
  },
};

// ---------------------------------------------------------------------------
// INTERAÇÕES — FASE 2 (dia)
// ---------------------------------------------------------------------------
export const INTERACTIONS = {
  // ----------------------------------------------------- quarto de hóspedes
  async gr_window(ctx) { await porVez(ctx, 'gr_window', F2.janela); },
  async gr_nightstand(ctx) { await falas(ctx, F2.criadoMudo); },
  async gr_mirror(ctx) {
    ctx.state.touch('gr_mirror');
    await falas(ctx, F2.marcaNaParede);
  },
  async gr_bed(ctx) { await porVez(ctx, 'gr_bed', F2.cama); },
  async gr_drawings(ctx) {
    ctx.state.touch('gr_drawings');
    await ctx.read('clara_drawing');
    await falas(ctx, F2.desenhos);
  },
  async gr_wardrobe(ctx) { await porVez(ctx, 'gr_wardrobe', F2.guardaRoupa); },
  async gr_chair(ctx) {
    ctx.state.touch('gr_chair');
    await falas(ctx, F2.cadeira);
  },
  async gr_door(ctx) {
    if (ctx.state.flag('door_unlocked')) return ctx.useDoor();
    ctx.state.touch('gr_door');
    ctx.sfx('door_locked');
    if (ctx.state.countSeen('gr_') >= 4) return EVENTS.claraVisit(ctx);
    await falas(ctx, F2.portaTrancada);
  },

  // ------------------------------------------------------------- corredor
  async hw_photo_family(ctx) {
    ctx.state.touch('hw_photo_family');
    await ctx.read('photo_family');
    await falas(ctx, F2.fotoFamilia);
  },
  async hw_photo_old(ctx) {
    ctx.state.touch('hw_photo_old');
    await ctx.read('photo_vigil');
    await falas(ctx, F2.fotoAntiga);
  },
  async hw_sampler(ctx) { await porVez(ctx, 'hw_sampler', F2.bordado); },
  async hw_clock(ctx) {
    ctx.state.touch('hw_clock');
    await falas(ctx, F2.relogio);
  },
  async hw_door_bath(ctx) {
    ctx.sfx('door_locked');
    await porVez(ctx, 'hw_door_bath', F2.banheiro);
  },
  async hw_phone(ctx) {
    ctx.state.touch('hw_phone');
    await falas(ctx, F2.telefone);
  },

  // ------------------------------------------------------ quarto da Clara
  async cr_bed(ctx) {
    ctx.state.touch('cr_bed');
    await falas(ctx, F2.pelucias);
    if (ctx.npc('clara')) await falas(ctx, F2.pelucias_claraNoQuarto);
  },
  async cr_window(ctx) {
    ctx.state.touch('cr_window');
    await falas(ctx, F2.janelaClara);
  },
  async cr_shrine(ctx) {
    const first = ctx.state.touch('cr_shrine') === 1;
    await ctx.read('shrine_photo');
    if (first) {
      await falas(ctx, F2.mural);
      if (ctx.npc('clara')) await falas(ctx, F2.mural_claraNoQuarto);
      await falas(ctx, F2.muralFim);
    }
  },
  async cr_dollhouse(ctx) {
    ctx.state.touch('cr_dollhouse');
    await falas(ctx, F2.casaDeBonecas);
  },
  async cr_poster(ctx) {
    ctx.state.touch('cr_poster');
    await falas(ctx, F2.poster);
  },
  async cr_desk(ctx) {
    const n = ctx.state.touch('cr_desk');
    if (n === 1 && ctx.npc('clara')) await falas(ctx, F2.escrivaninha_claraNoQuarto);
    await ctx.read('clara_diary');
    if (n === 1) await falas(ctx, F2.escrivaninha);
  },
  async talk_clara(ctx) { await porVez(ctx, 'talk_clara', F2.conversaClara); },

  // ------------------------------------------------------------------ sala
  async lr_tv(ctx) {
    ctx.sfx('static');
    await porVez(ctx, 'lr_tv', F2.televisao);
  },
  async lr_sofa(ctx) {
    ctx.state.touch('lr_sofa');
    await falas(ctx, F2.sofa);
  },
  async lr_table(ctx) {
    ctx.state.touch('lr_table');
    await falas(ctx, F2.mesinha);
  },
  async lr_portrait(ctx) {
    ctx.state.touch('lr_portrait');
    await falas(ctx, F2.retrato);
  },
  async lr_window(ctx) {
    ctx.state.touch('lr_window');
    await falas(ctx, F2.janelaSala);
  },
  async lr_front_door(ctx) {
    ctx.sfx('door_locked');
    await porVez(ctx, 'lr_front_door', F2.portaDaFrente);
  },
  async lr_bookshelf(ctx) {
    const T = F2.estante;
    if (ctx.state.touch('lr_bookshelf') === 1) await falas(ctx, T.primeiraVez);
    let done = false;
    while (!done) {
      // opções: 0–3 livros, 4 gaveta, 5 sair (a ordem de textos.js importa)
      const i = await ctx.choose(T.pergunta[0], T.pergunta[1], T.opcoes);
      if (i === 0) await ctx.read('book_edda');
      else if (i === 1) await ctx.read('book_kojiki');
      else if (i === 2) await ctx.read('book_shanhaijing');
      else if (i === 3) await ctx.read('book_rigveda');
      else if (i === 4) { await INTERACTIONS.lr_drawer(ctx); done = true; }
      else done = true;
      if (i <= 3) {
        ctx.state.touch(`book_${i}`);
        if ([0, 1, 2, 3].every((k) => ctx.state.times(`book_${k}`) > 0) && !ctx.state.flag('books_all')) {
          ctx.state.set('books_all');
          await falas(ctx, T.leuTodos);
        }
      }
    }
  },
  async lr_drawer(ctx) {
    const T = F2.gaveta;
    if (!ctx.state.has('key')) {
      ctx.sfx('door_locked');
      await falas(ctx, T.semChave);
      if (ctx.npc('pai')) await falas(ctx, T.semChave_paiNaSala);
      return;
    }
    if (ctx.npc('pai')) {
      await falas(ctx, T.comChave_paiNaSala);
      return;
    }
    ctx.sfx('unlock');
    await ctx.wait(500);
    await falas(ctx, T.abre);
    ctx.state.set('notebook_found');
    await ctx.read('notebook');
    await EVENTS.finale(ctx);
  },
  async talk_pai(ctx) {
    const T = F2.conversaPai;
    const n = ctx.state.touch('talk_pai');
    if (n === 1) await falas(ctx, ctx.state.flags.pego_por === 'pai' ? T.inicio_seElePegou : T.inicio_senao);
    await falas(ctx, T.vezes[Math.min(n, T.vezes.length) - 1]);
  },

  // --------------------------------------------------------------- cozinha
  async kt_drawer(ctx) {
    const T = F2.gavetaCozinha;
    if (ctx.state.has('key')) {
      await falas(ctx, T.depois);
      return;
    }
    await falas(ctx, T.achaChave);
    ctx.give('key');
    ctx.sfx('item');
    ctx.toast(T.avisoChave);
    if (!ctx.state.flag('pai_moved')) await EVENTS.paiCalled(ctx);
  },
  async kt_stove(ctx) { await porVez(ctx, 'kt_stove', F2.fogao); },
  async kt_table(ctx) { await porVez(ctx, 'kt_table', F2.mesaPosta); },
  async kt_jars(ctx) {
    ctx.state.touch('kt_jars');
    await falas(ctx, F2.potes);
  },
  async kt_calendar(ctx) {
    ctx.state.touch('kt_calendar');
    await ctx.read('calendar');
    await falas(ctx, F2.calendario);
  },
  async kt_fridge(ctx) {
    ctx.state.touch('kt_fridge');
    await falas(ctx, F2.geladeira);
  },
  async talk_mae(ctx) { await porVez(ctx, 'talk_mae', F2.conversaMae); },
};

// ===========================================================================
// FASE 1 — noite, porão e fuga
// ===========================================================================
const DE_ONDE = { mae: 1, clara: 1, pai: -1 }; // de que lado a pessoa chega

Object.assign(EVENTS, {
  /** Novo jogo: o Arthur acorda amarrado no porão. */
  async introBasement(ctx) {
    await ctx.wait(900);
    await falas(ctx, F1.acordaNoPorao);
    ctx.toast(F1.avisoCordas);
  },

  /** Barulho demais enquanto ainda está amarrado: a Mãe desce para ver. */
  async maeDesce(ctx) {
    ctx.state.touch('mae_desceu');
    for (let i = 0; i < 4; i++) { ctx.sfx('step_wood'); await ctx.wait(420); }
    ctx.sfx('door_open');
    ctx.spawnNpc('mae', 'mae', 1300, 540, -1);
    await ctx.walkNpc('mae', ctx.playerX() + 140, 600, 110);
    await falas(ctx, F1.maeDesce);
    ctx.state.set('cordas', 0);
    await ctx.walkNpc('mae', 1300, 540, 120);
    ctx.removeNpc('mae');
    ctx.sfx('door_close');
    ctx.noise(-2);
  },

  /** Alguém pega o Arthur fora da cadeira. Muda a história, não é derrota. */
  async caught(ctx, who, roomId) {
    ctx.state.set('pego_por', who);
    ctx.state.set('pego_em', roomId);
    ctx.sfx('heartbeat');
    const from = DE_ONDE[who] || 1;
    const x = ctx.playerX() + from * 320;
    ctx.spawnNpc(who, who, x, 600, -from);
    ctx.facePlayerTo(x);
    await ctx.walkNpc(who, ctx.playerX() + from * 130, 610, 150);
    await falas(ctx, F1.pego[who] || F1.pego.mae);
    ctx.sfx('heartbeat');
    await ctx.darken(1, 1400);
    await falas(ctx, F1.pego.apagou);
    // vai para a Fase 2
    ctx.setPhase2();
    ctx.state.items = [];
    ctx.state.set('door_unlocked', false);
    await ctx.goto('guestroom', { x: 720, y: 660, face: 1 }, { intro: true });
  },
});

// ------------------------------------------------------------- porão
Object.assign(INTERACTIONS, {
  async bs_ropes(ctx) {
    const res = await ctx.struggle({
      start: ctx.state.flags.cordas || 0,
      onHit: (p) => { ctx.jolt(false); if (Math.random() < 0.25) ctx.sfx('creak'); ctx.state.set('cordas', p); },
      onMiss: () => { ctx.jolt(true); ctx.sfx('creak'); return ctx.noise(0.16); },
    });
    if (res.result === 'ouvido') return EVENTS.maeDesce(ctx);
    ctx.state.set('amarrado', false);
    ctx.state.set('cordas', 100);
    await ctx.freePlayer();
    await falas(ctx, F1.soltou);
    ctx.save();
  },
  async bs_boxes(ctx) {
    if (!ctx.state.has('jornal') && !ctx.state.flag('porao_aberto')) {
      await falas(ctx, F1.caixas.achaJornal);
      ctx.give('jornal');
      ctx.sfx('page');
      ctx.toast(ITENS.jornal);
      return;
    }
    await falas(ctx, F1.caixas.depois);
  },
  async bs_shelf(ctx) {
    if (!ctx.state.has('arame') && !ctx.state.flag('porao_aberto')) {
      await falas(ctx, F1.prateleira.achaArame);
      ctx.give('arame');
      ctx.toast(ITENS.arame);
      return;
    }
    await falas(ctx, F1.prateleira.depois);
  },
  async bs_window(ctx) { await porVez(ctx, 'bs_window', F1.janelaPorao); },
  async bs_chair(ctx) { await falas(ctx, F1.cadeira); },
  async bs_heater(ctx) { await falas(ctx, F1.aquecedor); },
  async bs_wall(ctx) {
    ctx.state.set('pista_subsolo');
    await falas(ctx, F1.parede);
  },
  async bs_mattress(ctx) { await falas(ctx, F1.colchonete); },
  async bs_stairs(ctx) {
    const T = F1.escada;
    if (ctx.state.flag('porao_aberto')) { ctx.noise(0.08); return ctx.useDoor(); }
    ctx.noise(0.08);
    if (ctx.state.has('jornal') && ctx.state.has('arame')) {
      await falas(ctx, T.truque1);
      ctx.sfx('page');
      await falas(ctx, T.truque2);
      ctx.sfx('unlock');
      const heard = ctx.noise(0.25);
      if (heard) return;
      await ctx.wait(500);
      await falas(ctx, T.truque3);
      ctx.take('jornal');
      ctx.take('arame');
      ctx.give('chave_porao');
      ctx.sfx('item');
      await ctx.wait(400);
      ctx.sfx('unlock');
      ctx.take('chave_porao');
      ctx.state.set('porao_aberto');
      await falas(ctx, T.aberta);
      ctx.save();
      return;
    }
    ctx.sfx('door_locked');
    await falas(ctx, T.trancada);
    if (ctx.state.has('jornal')) await falas(ctx, T.soJornal);
    else if (ctx.state.has('arame')) await falas(ctx, T.soArame);
    else await falas(ctx, T.nenhum);
  },

  // ------------------------------------------------- casa de madrugada
  async kt_hook(ctx) {
    if (ctx.state.has('molho')) return falas(ctx, F1.ganchos.vazio);
    await falas(ctx, F1.ganchos.pega);
    ctx.noise(0.12);
    ctx.give('molho');
    ctx.toast(ITENS.molho);
  },
});

// portas e objetos que mudam conforme a fase (Fase 1 = noite, Fase 2 = dia)
const diaDaPortaDaFrente = INTERACTIONS.lr_front_door;
Object.assign(INTERACTIONS, {
  async kt_basement(ctx) {
    if (ctx.state.flag('fase1')) { ctx.noise(0.05); return ctx.useDoor(); }
    const T = F2.portaDoPorao;
    ctx.sfx('door_locked');
    await porVez(ctx, 'kt_basement_f2', T);
    const primeira = ctx.state.times('kt_basement_f2') === 1;
    if (primeira && ctx.state.flag('pista_subsolo')) await falas(ctx, T.lembraDoZumbido);
    if (primeira && ctx.npc('mae')) await falas(ctx, T.maeNaCozinha);
  },
  async lr_front_door(ctx) {
    if (!ctx.state.flag('fase1')) return diaDaPortaDaFrente(ctx);
    const T = F1.portaDaFrente;
    if (!ctx.state.has('molho')) {
      ctx.sfx('door_locked');
      ctx.noise(0.2);
      await falas(ctx, T.semChaves);
      return;
    }
    await falas(ctx, T.fechadura1);
    ctx.sfx('unlock'); ctx.noise(0.15);
    await ctx.wait(700);
    await falas(ctx, T.fechadura2);
    ctx.sfx('unlock'); ctx.noise(0.15);
    await ctx.wait(700);
    await falas(ctx, T.fechadura3);
    ctx.sfx('door_locked');
    await falas(ctx, T.naoAbre);
    ctx.state.set('tentou_porta');
    ctx.sfx('door_locked');
    await ctx.wait(300);
    ctx.sfx('door_locked');
    // a porta faz barulho demais: o Pai sempre ouve
    return EVENTS.caught(ctx, 'pai', 'livingroom');
  },
  async hw_door_clara(ctx) {
    if (!ctx.state.flag('fase1')) return ctx.useDoor();
    ctx.noise(0.15);
    await falas(ctx, F1.portaDaClara);
  },
  async hw_door_guest(ctx) {
    if (!ctx.state.flag('fase1')) return ctx.useDoor();
    ctx.sfx('door_locked');
    ctx.noise(0.1);
    await falas(ctx, F1.portaDeHospedes);
  },
});

// ---------------------------------------------------------- paranoia
/** Pequenos acontecimentos que podem não ser reais. Ficam mais frequentes com o tempo. */
export async function PARANOIA(ctx, roomId, fase1) {
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const x = ctx.playerX();
  const ev = {
    sussurro: async () => { ctx.whisper(pick(TEXTOS_SUSSURROS.aleatorios)); },
    passos: async () => { for (let i = 0; i < 5; i++) { ctx.sfx('step_wood'); await ctx.wait(380 + Math.random() * 120); } },
    batidas: async () => { for (let i = 0; i < 3; i++) { ctx.sfx('door_locked'); await ctx.wait(420); } },
    vulto: async () => { await ctx.vulto(x + (Math.random() < 0.5 ? -420 : 300), 525, Math.random() < 0.5 ? 1 : -1); },
    luz: async () => { await ctx.flicker(2); },
    rangido: async () => { ctx.sfx('creak'); },
    tv: async () => { ctx.sfx('static'); ctx.whisper(TEXTOS_SUSSURROS.televisao); },
  };
  const pools = {
    basement: ['passos', 'sussurro', 'luz', 'batidas', 'rangido'],
    kitchen: ['sussurro', 'vulto', 'batidas', 'rangido'],
    livingroom: ['vulto', 'tv', 'sussurro', 'rangido'],
    hallway: ['vulto', 'sussurro', 'rangido', 'passos'],
  };
  const pool = pools[roomId] || ['sussurro', 'rangido', 'luz'];
  const calm = ['rangido', 'luz', 'sussurro'];
  await ev[pick(fase1 ? pool : pool.filter((p) => calm.includes(p)).concat(['rangido']))]();
}

// Conversas com NPCs são ligadas pelo id do personagem
export const NPC_TALK = { clara: 'talk_clara', mae: 'talk_mae', pai: 'talk_pai' };

// Verificações automáticas após cada interação (eventos que "acontecem")
export async function afterInteraction(ctx, roomId) {
  if (roomId === 'guestroom' && !ctx.state.flag('door_unlocked') && ctx.state.countSeen('gr_') >= 5) {
    await EVENTS.claraVisit(ctx);
  }
}
