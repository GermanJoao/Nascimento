// ============================================================================
//  DIA 3 — faltam dois dias
// ============================================================================
//  Manhã: o Pai lá embaixo, quebrando a parede; o porão aberto
//  (pé de cabra na prateleira). O guarda-roupa do quarto (lençóis).
//  A conversa grande com a Clara: com confiança alta, ela vai ajudar.
//  Tarde: o Pai sobe e tranca o porão.
//  Jantar quando ele tiver os dois itens e falado com a Clara (ou depois
//  de fazer muita coisa) → Noite 3.
//  Textos: textos/dia3.js
// ============================================================================

import { TEXTOS_DIA3 as T, TEXTOS_CASA as C, JANTARES, TEXTOS_PUZZLES as Z } from '../textos.js';
import { PUZZLES } from '../puzzles.js';
import { falas, porVez, virada, contarHora, conversaComEscolha, puzzle } from './comum.js';

const ATE_O_JANTAR = 18;

async function jantar(ctx) {
  if (ctx.state.flag('jantar_d3')) return;
  ctx.state.set('jantar_d3');
  await falas(ctx, T.chamaJantar);
  await virada(ctx, 'n3', { jantar: JANTARES.d3 });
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
      if (ctx.hora() >= 1) { ctx.sfx('door_locked'); return falas(ctx, C.portaDoPoraoTrancadaDia); }
      if (ctx.state.touch('d3_porta_porao') === 1) await falas(ctx, T.poraoAberto);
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
      if (ctx.state.flag('foto_montada')) { ctx.state.touch('cr_desk'); return ctx.read('clara_diary'); }
      const F = Z.foto;
      await falas(ctx, F.acha);
      const r = await puzzle(ctx, 'foto');
      if (r !== 'ok') return falas(ctx, F.desistiu);
      ctx.state.set('foto_montada');
      ctx.sfx('page');
      await falas(ctx, F.montou);
      if (ctx.npc('clara')) {
        ctx.state.add('confianca_clara', 1);
        await falas(ctx, F.claraViu);
      }
    },
    async talk_clara(ctx) {
      const R = T.conversaClara;
      if (ctx.state.times('d3_clara') > 0) {
        return falas(ctx, ctx.state.flag('clara_oferta') ? R.depois : R.fria);
      }
      await conversaComEscolha(ctx, 'd3_clara', R);
      ctx.state.set('falou_clara_d3');
      if (ctx.state.num('confianca_clara') >= PUZZLES.finais.confiancaDaClara) {
        ctx.state.set('clara_oferta');
        await falas(ctx, R.oferece);
      } else {
        await falas(ctx, R.fria);
      }
    },
    async talk_mae(ctx) {
      ctx.state.set('falou_mae_d3');
      await conversaComEscolha(ctx, 'd3_mae', T.conversaMae);
    },
    async talk_pai(ctx) { await porVez(ctx, 'd3_pai', T.conversaPai); },
  },

  async depois(ctx) {
    const n = contarHora(ctx, T.tarde);
    const pronto = ctx.state.has('pe_de_cabra') && ctx.state.has('lencois') && ctx.state.flag('falou_clara_d3');
    if (n >= ATE_O_JANTAR || pronto) await jantar(ctx);
  },
};
