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

import { TEXTOS_FASE1 as F1, TEXTOS_FASE2 as F2, TEXTOS_ITENS as ITENS, TEXTOS_SUSSURROS, DOCUMENTOS, TEXTOS_CASA, TEXTOS_OBJETOS, TEXTOS_NOITE2, TEXTOS_DIA2 } from './textos.js';
import { PUZZLES } from './puzzles.js';
import { PARANOIA_POR_CAPITULO } from './paranoia.js';
// jogo completo: um roteiro por capítulo (js/data/roteiro/)
import { virada } from './roteiro/comum.js';
import { INTERACOES_CASA, sinaisNaCasa } from './roteiro/casa.js';
import { N1 } from './roteiro/n1.js';
import { D2 } from './roteiro/d2.js';
import { N2 } from './roteiro/n2.js';
import { D3 } from './roteiro/d3.js';
import { N3 } from './roteiro/n3.js';
import { D4 } from './roteiro/d4.js';
import { VIGILIA } from './roteiro/vigilia.js';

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
    const cap = ctx.cap();
    // A abertura só conta como vista quando TERMINA (fechou o jogo no meio:
    // o Continuar roda de novo, ver introPendente). Enquanto ela acontece,
    // introRodando (que não vai pro save) impede que ela comece duas vezes.
    ctx.state.introRodando = cap;
    try {
      // capítulos do jogo completo: a abertura está no roteiro do capítulo
      if (ROTEIROS[cap]) await ROTEIROS[cap].intro?.(ctx);
      else if (cap === 'prologo') await EVENTS.introBasement(ctx);
      else {
        await ctx.wait(600);
        await falas(ctx, F2.acorda);
        await falas(ctx, F2.acordaPeguPor[ctx.state.flags.pego_por]);
        await falas(ctx, F2.acordaFim);
        ctx.hint(true);
        ctx.state.set('intro_done');
      }
      ctx.state.set(`intro_${cap}`);
      // salva a marca, a não ser que a abertura tenha acabado em final (o
      // save já foi apagado) ou em virada (o capítulo novo já salvou)
      if (ctx.cap() === cap && ctx.state.constructor.hasSave()) ctx.save();
    } finally {
      if (ctx.state.introRodando === cap) ctx.state.introRodando = null;
    }
  },

  /**
   * Prólogo e Dia 1 (que não têm roteiro em roteiro/): o jogo foi salvo no meio
   * da abertura? Então o Continuar roda ela de novo. (Os outros capítulos fazem
   * isso no aoEntrar, ver roteiroDoCapitulo.)
   */
  introPendente(state) {
    const cap = state.cap;
    if (state.introRodando === cap || state.flag(`intro_${cap}`)) return false;
    // prólogo: só enquanto ainda está amarrado (save antigo, sem a marca, que já soltou: não repete)
    if (cap === 'prologo') return state.flag('amarrado');
    // Dia 1: save antigo tem intro_done
    if (cap === 'd1') return !state.flag('intro_done');
    return false;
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

  /** Final, depois de ler o caderno. */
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
    // o jantar (tela preta) e a primeira noite
    await virada(ctx, 'n1', { jantar: T.linhas });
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
    // depois da vigília ninguém tranca mais nada
    if (ctx.state.flag('door_unlocked') || ctx.cap() === 'vigilia') return ctx.useDoor();
    ctx.state.touch('gr_door');
    ctx.sfx('door_locked');
    // a visita da Clara é só do Dia 1
    if (ctx.cap() === 'd1' && ctx.state.countSeen('gr_') >= 4) return EVENTS.claraVisit(ctx);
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
    const T = F2.relogioPuzzle;
    ctx.state.touch('hw_clock');
    // de noite (ou já aberto) é só olhar
    if (ctx.state.flag('fase1')) return falas(ctx, F2.relogio);
    if (ctx.state.flag('relogio_aberto')) return falas(ctx, T.depois);
    if (!ctx.state.has('key')) {
      await falas(ctx, F2.relogio);
      await falas(ctx, T.semChave);
      return;
    }
    // PUZZLE: acertar a hora (resposta em puzzles.js; pista no bilhete da cadeira)
    ctx.sfx('unlock');
    await falas(ctx, T.abre);
    const r = await ctx.minigame('relogio', { ...PUZZLES.relogio, aoErrar: () => ctx.sfx('door_locked') });
    if (r !== 'ok') return falas(ctx, T.desistiu);
    ctx.state.set('relogio_aberto');
    ctx.sfx('unlock');
    await falas(ctx, T.acertou);
    ctx.sfx('page');
    await ctx.read('bilhete_relogio');
    ctx.save();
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
    // depois do Dia 1 a gaveta já foi aberta: a opção "A gaveta trancada" sai do menu
    const semGaveta = ctx.cap() !== 'd1';
    const opcoes = semGaveta ? T.opcoes.filter((_, k) => k !== 4) : T.opcoes;
    let done = false;
    while (!done) {
      // opções: 0–3 livros, 4 gaveta, 5 sair (a ordem de textos.js importa)
      let i = await ctx.choose(T.pergunta[0], T.pergunta[1], opcoes);
      if (semGaveta && i >= 4) i += 1; // sem a gaveta, "Sair" vira o 4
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
    // com o Pai na sala não dá (ele só sai depois da gaveta da cozinha)
    if (ctx.npc('pai')) {
      ctx.sfx('door_locked');
      await falas(ctx, ctx.state.touch('gaveta_pai_viu') === 1 ? T.semChave_paiNaSala : T.comChave_paiNaSala);
      return;
    }
    // PUZZLE: cadeado de números (código em puzzles.js; pista no bilhete do relógio)
    await falas(ctx, T.semChave);
    const r = await ctx.minigame('cadeado', { ...PUZZLES.cadeado, aoErrar: () => ctx.sfx('door_locked') });
    if (r !== 'ok') return falas(ctx, T.desistiu);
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
  async talk_mae(ctx) {
    ctx.state.set('falou_mae_d1'); // conta para o easter egg da Mãe (puzzles.js → finais)
    await porVez(ctx, 'talk_mae', F2.conversaMae);
  },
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
    let pegoLinhas = F1.pego[who] || F1.pego.mae;
    // "Solta a porta." e "Solta." (1ª e 3ª falas do Pai) só se ele foi pego
    // tentando a porta da frente
    if (who === 'pai' && !ctx.state.flag('tentou_porta')) pegoLinhas = pegoLinhas.filter((_, k) => k !== 0 && k !== 2);
    await falas(ctx, pegoLinhas);
    ctx.sfx('heartbeat');
    await ctx.darken(1, 1400);
    await falas(ctx, F1.pego.apagou);
    // vai para o Dia 1
    ctx.setCap('d1');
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
    if (ctx.noise(0.08)) return; // barulho demais: o pego já começou
    if (ctx.state.has('jornal') && ctx.state.has('arame')) {
      const P = PUZZLES.portaPorao;
      // a chave já caiu no jornal numa tentativa anterior: volta direto pro puxar
      if (!ctx.state.flag('chave_no_jornal')) {
        await falas(ctx, T.truque1);
        ctx.sfx('page');
        await falas(ctx, T.truque2);
        // PUZZLE 1: empurrar a chave com o arame (errar faz barulho)
        const r1 = await ctx.minigame('mira', { ...P.mira, aoErrar: () => ctx.noise(P.mira.barulhoAoErrar) });
        if (r1 === 'ouvido') return; // fez barulho demais: alguém desceu
        if (r1 !== 'ok') return falas(ctx, T.desistiu);
        ctx.sfx('unlock');
        ctx.state.set('chave_no_jornal');
        await falas(ctx, T.chaveCaiu);
      }
      // PUZZLE 2: puxar o jornal devagar (rápido demais a chave escorrega)
      const r2 = await ctx.minigame('puxar', { ...P.puxar, aoEscorregar: () => ctx.noise(P.puxar.barulhoAoEscorregar) });
      if (r2 === 'ouvido') return;
      if (r2 !== 'ok') return falas(ctx, T.desistiu);
      ctx.sfx('page');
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
    // PUZZLE: escolher a chave certa para cada fechadura (respostas em puzzles.js)
    const P = PUZZLES.portaDaFrente;
    for (let i = 0; i < P.fechaduras.length; i++) {
      await falas(ctx, T.fechaduras[i]);
      const certa = P.fechaduras[i].chave;
      if (certa === null || certa === undefined) break; // nenhuma chave serve aqui
      for (;;) {
        const escolha = await ctx.choose(T.pergunta[0], T.pergunta[1], T.chaves);
        if (escolha === certa) {
          ctx.sfx('unlock');
          if (ctx.noise(P.barulhoChaveCerta)) return; // barulho demais: o Pai já veio
          await falas(ctx, T.abriu);
          break;
        }
        ctx.sfx('door_locked');
        if (ctx.noise(P.barulhoChaveErrada)) return; // barulho demais: o Pai já veio
        await falas(ctx, T.chaveErrada);
      }
    }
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
    // de dia, e depois da vigília (a casa vazia), a porta só abre
    // ele foi no quarto dela no d1: a Clara do d2 não diz "só a mamãe vem aqui"
    if (ctx.cap() === 'd1') ctx.state.set('foi_quarto_clara_d1');
    if (!ctx.state.flag('fase1') || ctx.cap() === 'vigilia') return ctx.useDoor();
    if (ctx.noise(0.15)) return;
    await falas(ctx, F1.portaDaClara);
  },
  async hw_door_guest(ctx) {
    if (!ctx.state.flag('fase1')) return ctx.useDoor();
    ctx.sfx('door_locked');
    if (ctx.noise(0.1)) return;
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
  // prólogo e Dia 1: exatamente como na demo
  if (['prologo', 'd1'].includes(ctx.cap())) {
    const pool = pools[roomId] || ['sussurro', 'rangido', 'luz'];
    const calm = ['rangido', 'luz', 'sussurro'];
    await ev[pick(fase1 ? pool : pool.filter((p) => calm.includes(p)).concat(['rangido']))]();
    return;
  }
  // jogo completo: piora a cada capítulo (lista em js/data/paranoia.js)
  Object.assign(ev, {
    coracao: async () => { ctx.sfx('heartbeat'); ctx.shake(500, 0.002); await ctx.wait(700); ctx.sfx('heartbeat'); },
    sussurroForte: async () => { ctx.whisper(pick(TEXTOS_SUSSURROS.fortes)); },
    chamado: async () => {
      const [quem, texto] = pick(TEXTOS_SUSSURROS.chamados);
      await ctx.say(quem, texto);
      await ctx.say(...pick(TEXTOS_SUSSURROS.chamadoDepois));
    },
    sangue: async () => {
      // uma mancha na parede, perto dele, que aparece e some
      const lado = Math.random() < 0.5 ? -1 : 1;
      const img = ctx.decal(pick(['mancha_1', 'mancha_2', 'mancha_4']), x + lado * (180 + Math.random() * 200), 220 + Math.random() * 120,
        { scale: 0.45 + Math.random() * 0.3, depth: -899, flip: Math.random() < 0.5 });
      await ctx.fantasma(img, { alpha: 0.85, entra: 900, fica: 1400, sai: 900 });
    },
    pessoa: async () => {
      // alguém da família, longe, parado olhando pra ele. Pisca e some.
      // (a Mãe não aparece como eco se ela está no sótão)
      const quem = pick(['mae', 'pai', 'clara'].filter((q) => q !== 'mae' || !ctx.state.flag('mae_no_sotao')));
      if (ctx.npc(quem)) return ev.vulto();
      const lado = Math.random() < 0.5 ? -1 : 1;
      const px = Math.max(120, x + lado * 520);
      const n = ctx.spawnNpcMudo('eco', quem, px, 545, -lado);
      n.sprite?.setAlpha?.(0.75);
      await ctx.wait(1300 + Math.random() * 900);
      ctx.flicker(1);
      ctx.removeNpc('eco');
    },
    respiracao: async () => { ctx.sfx('respiracao'); },
    aparicao: async () => {
      ctx.sfx('heartbeat');
      await ctx.flash('adao_aparicao', { ms: 70, alpha: 0.45 });
      await ctx.wait(400);
      ctx.sfx('respiracao');
    },
    tremor: async () => { ctx.sfx('adao'); ctx.shake(900, 0.004); await ctx.flicker(1); },
  });
  const cfg = PARANOIA_POR_CAPITULO[ctx.cap()];
  const lista = (cfg?.eventos || []).filter((e) => ev[e] && (e !== 'tv' || roomId === 'livingroom'));
  if (lista.length) await ev[pick(lista)]();
}

// Conversas com NPCs são ligadas pelo id do personagem
export const NPC_TALK = { clara: 'talk_clara', mae: 'talk_mae', pai: 'talk_pai' };

// Verificações automáticas após cada interação (eventos que "acontecem")
export async function afterInteraction(ctx, roomId) {
  if (ctx.cap() === 'd1' && roomId === 'guestroom' && !ctx.state.flag('door_unlocked') && ctx.state.countSeen('gr_') >= 5) {
    await EVENTS.claraVisit(ctx);
  }
  // dias 2–4: o tempo passa, o jantar chega
  await ROTEIROS[ctx.cap()]?.depois?.(ctx, roomId);
}

// ===========================================================================
// JOGO COMPLETO — capítulos depois do Dia 1
// ===========================================================================
// Cada capítulo (js/data/roteiro/) tem:
//   intro(ctx)              a abertura (logo depois da tela preta)
//   aoEntrar(ctx, cômodo)   toda vez que o Arthur entra num cômodo
//   interacoes: { id }      trocam as interações normais só naquele capítulo
//   depois(ctx)             depois de cada interação
//   pego(ctx, quem)         alguém pegou ele de noite
const ROTEIROS = { n1: N1, d2: D2, n2: N2, d3: D3, n3: N3, d4: D4, vigilia: VIGILIA };

/** O roteiro do capítulo, do jeito que a cena (RoomScene) usa. */
export function roteiroDoCapitulo(cap) {
  const R = ROTEIROS[cap];
  if (!R) return null;
  return {
    interacoes: R.interacoes,
    pego: R.pego,
    async aoEntrar(ctx, roomId) {
      sinaisNaCasa(ctx, roomId);
      // carregou um jogo salvo no meio da abertura: começa ela de novo
      if (R.intro && !ctx.state.flag(`intro_${cap}`) && ctx.state.introRodando !== cap) return EVENTS.intro(ctx);
      await R.aoEntrar?.(ctx, roomId);
    },
  };
}

// Interações dos cômodos novos (banheiro, quarto dos pais, sótão, sala de baixo…)
Object.assign(INTERACTIONS, INTERACOES_CASA);

// Coisas do Dia 1 que depois mudam
const doDia1 = {
  hw_door_bath: INTERACTIONS.hw_door_bath,
  hw_door_guest: INTERACTIONS.hw_door_guest,
  kt_basement: INTERACTIONS.kt_basement,
  kt_drawer: INTERACTIONS.kt_drawer,
  lr_drawer: INTERACTIONS.lr_drawer,
};
Object.assign(INTERACTIONS, {
  // o banheiro só fica trancado no prólogo e no Dia 1
  async hw_door_bath(ctx) {
    if (ctx.cap() === 'd1' || ctx.cap() === 'prologo') return doDia1.hw_door_bath(ctx);
    ctx.noise(0.05);
    return ctx.useDoor();
  },
  // de noite (depois do prólogo) o Arthur sai e volta pro quarto dele
  async hw_door_guest(ctx) {
    if (ctx.cap() === 'prologo') return doDia1.hw_door_guest(ctx);
    ctx.noise(0.05);
    return ctx.useDoor();
  },
  // porão: aberto no prólogo e na vigília; nas outras noites, cadeado novo
  async kt_basement(ctx) {
    const cap = ctx.cap();
    if (cap === 'prologo' || cap === 'd1') return doDia1.kt_basement(ctx);
    if (cap === 'vigilia') return ctx.useDoor();
    ctx.sfx('door_locked');
    if (ctx.noite()) { ctx.noise(0.08); return falas(ctx, TEXTOS_CASA.portaDoPoraoNoite); }
    return falas(ctx, TEXTOS_CASA.portaDoPoraoTrancadaDia);
  },
  // a chave e o caderno são do Dia 1
  async kt_drawer(ctx) {
    if (ctx.cap() === 'd1') return doDia1.kt_drawer(ctx);
    // já pegou os fósforos (Dia 2): a gaveta sem eles
    if (ctx.state.flag('fosforos_pegos')) return falas(ctx, TEXTOS_DIA2.fosforos.depois);
    // ainda estão lá: no Dia 3 dá pra pegar (como no Dia 2, se a Mãe não estiver olhando)
    if (ctx.cap() === 'd3') return D2.interacoes.kt_drawer(ctx);
    return falas(ctx, F2.gavetaCozinha.depois);
  },
  async lr_drawer(ctx) {
    if (ctx.cap() === 'd1') return doDia1.lr_drawer(ctx);
    return falas(ctx, TEXTOS_CASA.gavetaVazia);
  },
});

// Objetos da casa depois do Dia 1: textos por capítulo (textos/objetos.js).
// No prólogo e no Dia 1 continua o texto de sempre.
for (const [id, V] of Object.entries(TEXTOS_OBJETOS)) {
  const doDia1 = INTERACTIONS[id];
  INTERACTIONS[id] = async (ctx) => {
    const cap = ctx.cap();
    // a vigília sem entrada própria usa a do Dia 4 (é a mesma noite)
    const linhas = V[cap] || (cap === 'vigilia' && V.d4) || V[ctx.noite() ? 'noite' : 'dia'];
    if (cap === 'prologo' || cap === 'd1' || !linhas) return doDia1(ctx);
    ctx.state.touch(id);
    if (V.ler) await ctx.read(V.ler);
    await falas(ctx, linhas);
  };
}

// Criado-mudo: se de noite ele escondeu os comprimidos (gr_criado_noite), nos
// dias seguintes continua a mesma fala da noite, em vez dos "dois comprimidos".
{
  const nightstand = INTERACTIONS.gr_nightstand;
  INTERACTIONS.gr_nightstand = async (ctx) => {
    if (ctx.noite() || !ctx.state.flag('escondeu_comprimidos')) return nightstand(ctx);
    ctx.state.touch('gr_nightstand');
    await falas(ctx, TEXTOS_NOITE2.criadoMudo.vazio);
  };
}
