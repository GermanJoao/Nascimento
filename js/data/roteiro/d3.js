// ============================================================================
//  DIA 3 — faltam dois dias
// ============================================================================
//  Manhã: o Pai lá embaixo, quebrando a parede; o porão aberto
//  (pé de cabra na prateleira). O guarda-roupa do quarto (lençóis).
//  A conversa grande com a Clara: com confiança alta, ela vai ajudar.
//  Tarde: o Pai sobe e tranca o porão (só depois que o Arthur pegou o pé de
//  cabra; antes disso ele esquece aberto, pra não travar o jogo).
//  Jantar (só de tarde) quando ele tiver os dois itens e falado com a Clara, ou depois de
//  fazer muita coisa — mas NUNCA sem os dois itens (sem eles não tem fuga):
//  aí aparece um aviso (T.faltaAlgo) e o dia continua → Noite 3.
//  Textos: textos/dia3.js
// ============================================================================

import { TEXTOS_DIA3 as T, TEXTOS_CASA as C, JANTARES, TEXTOS_PUZZLES as Z } from '../textos.js';
import { falas, porVez, virada, contarHora, conversaComEscolha, puzzle, mudarConfianca } from './comum.js';

const ATE_O_JANTAR = 18;
// passou da hora e ainda faltam itens: o aviso volta a cada tantas interações
const LEMBRETE_A_CADA = 8;

async function jantar(ctx) {
  if (ctx.state.flag('jantar_d3')) return;
  ctx.state.set('jantar_d3');
  await falas(ctx, T.chamaJantar);
  await virada(ctx, 'n3', { jantar: JANTARES.d3 });
}

/** A Clara vê a foto montada: +1 de confiança (uma vez só). */
async function claraVeFoto(ctx) {
  ctx.state.set('foto_clara_viu');
  const agora = mudarConfianca(ctx, 1);
  await falas(ctx, Z.foto.claraViu);
  // já tinham conversado e foi a foto que fez ela decidir
  if (agora) await falas(ctx, T.conversaClara.oferece);
}

export const D3 = {
  async intro(ctx) {
    await ctx.wait(500);
    ctx.sfx('door_locked');
    await ctx.wait(300);
    ctx.sfx('door_locked');
    await falas(ctx, T.acorda);
    ctx.save();
  },

  async aoEntrar(ctx, roomId) {
    if (roomId === 'basement' && ctx.state.touch('d3_porao') === 1) {
      await ctx.wait(400);
      await falas(ctx, T.paredeAberta);
    }
  },

  interacoes: {
    async kt_basement(ctx) {
      // de manhã aberto (o Pai está lá embaixo); de tarde, trancado
      const temPeDeCabra = ctx.state.has('pe_de_cabra') || ctx.state.flag('pe_de_cabra_pego');
      if (ctx.hora() >= 1 && temPeDeCabra) { ctx.sfx('door_locked'); return falas(ctx, C.portaDoPoraoTrancadaDia); }
      // "As marteladas vêm de lá" só de manhã (de tarde elas pararam: T.tarde)
      if (ctx.state.touch('d3_porta_porao') === 1 && ctx.hora() < 1) await falas(ctx, T.poraoAberto);
      return ctx.useDoor();
    },
    async gr_wardrobe(ctx) {
      const L = T.lencois;
      if (ctx.state.has('lencois') || ctx.state.flag('lencois_pegos')) return falas(ctx, L.depois);
      await falas(ctx, L.acha);
      // PUZZLE: dar os nós (a ordem das voltas)
      const r = await puzzle(ctx, 'nos');
      if (r !== 'ok') return falas(ctx, Z.nos.desistiu);
      await falas(ctx, Z.nos.pronto);
      ctx.give('lencois');
      ctx.state.set('lencois_pegos');
      ctx.sfx('item');
      ctx.toast(ctx.textoItem('lencois'));
      ctx.save();
    },
    // PUZZLE: a foto rasgada na gaveta da Clara (+1 de confiança se ela vir)
    async cr_desk(ctx) {
      const F = Z.foto;
      if (ctx.state.flag('foto_montada')) {
        // montou com ela fora do quarto: ela ainda pode ver depois (o +1 não se perde)
        if (ctx.npc('clara') && !ctx.state.flag('foto_clara_viu')) return claraVeFoto(ctx);
        ctx.state.touch('cr_desk');
        return ctx.read('clara_diary');
      }
      await falas(ctx, F.acha);
      const r = await puzzle(ctx, 'foto');
      if (r !== 'ok') return falas(ctx, F.desistiu);
      ctx.state.set('foto_montada');
      ctx.sfx('page');
      // "a mesma foto do corredor" (1ª linha) só se ele já viu a foto do corredor
      await falas(ctx, ctx.state.times('hw_photo_old') > 0 ? F.montou : F.montou.slice(1));
      if (ctx.npc('clara')) await claraVeFoto(ctx);
    },
    async talk_clara(ctx) {
      const R = T.conversaClara;
      if (ctx.state.times('d3_clara') > 0) {
        return falas(ctx, ctx.state.flag('clara_oferta') ? R.depois : R.fria);
      }
      // ela só cobra a promessa se prometeu (2ª conversa do Dia 2)
      const prometeu = ctx.state.times('d2_clara') >= 2;
      const conversa = prometeu ? R : { ...R, inicio: [R.semPromessa, ...R.inicio.slice(1)] };
      await conversaComEscolha(ctx, 'd3_clara', conversa);
      // marca a conversa só depois de FEITA
      ctx.state.set('falou_clara_d3');
      // mudarConfianca(0) só confere se ela já chegou no mínimo
      if (ctx.state.flag('clara_oferta') || mudarConfianca(ctx, 0)) await falas(ctx, R.oferece);
      else await falas(ctx, R.fria);
    },
    async talk_mae(ctx) {
      ctx.state.set('falou_mae_d3');
      await conversaComEscolha(ctx, 'd3_mae', T.conversaMae);
    },
    async talk_pai(ctx) { await porVez(ctx, 'd3_pai', T.conversaPai); },
  },

  async depois(ctx) {
    const n = contarHora(ctx, T.tarde);
    const itens = ctx.state.has('pe_de_cabra') && ctx.state.has('lencois');
    // o jantar é de noite: nunca de manhã (hora 0), mesmo com tudo pronto
    if (itens && ctx.hora() >= 1 && (ctx.state.flag('falou_clara_d3') || n >= ATE_O_JANTAR)) return jantar(ctx);
    // passou da hora sem os itens: avisa agora e de tantas em tantas interações.
    // Só se ele já viu a claraboia (o aviso fala dos pregos "lá de cima").
    if (n >= ATE_O_JANTAR && (n - ATE_O_JANTAR) % LEMBRETE_A_CADA === 0 && ctx.state.times('at_claraboia') > 0) {
      await falas(ctx, T.faltaAlgo);
    }
  },
};
