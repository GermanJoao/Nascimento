// ============================================================================
//  DIA 2 — faltam três dias
// ============================================================================
//  Manhã: a Mãe deitada no quarto dela (conversa), a cozinha livre (fósforos).
//  Tarde: a Mãe vai pra cozinha; o guarda-roupa dos pais fica livre (vara).
//  Levar a vara pro quarto (ou fazer muita coisa, mas só se já tiver a vara:
//  sem ela não dá pra subir no sótão; aí aparece T.faltaAlgo) → jantar → Noite 2.
//  Textos: textos/dia2.js
// ============================================================================

import { TEXTOS_DIA2 as T, JANTARES, TEXTOS_PUZZLES as Z } from '../textos.js';
import { falas, porVez, virada, contarHora, conversaComEscolha, puzzle } from './comum.js';

// interações no dia até o jantar acontecer sozinho (se ele não levar a vara)
const ATE_O_JANTAR = 18;
// passou da hora e ainda falta a vara: o aviso volta a cada tantas interações
const LEMBRETE_A_CADA = 8;

async function jantar(ctx) {
  if (ctx.state.flag('jantar_d2')) return;
  ctx.state.set('jantar_d2');
  await falas(ctx, T.chamaJantar);
  await virada(ctx, 'n2', { jantar: JANTARES.d2 });
}

export const D2 = {
  async intro(ctx) {
    await ctx.wait(700);
    ctx.sfx('unlock');
    await ctx.wait(400);
    ctx.sfx('door_open');
    await falas(ctx, T.acorda);
    ctx.save();
  },

  // voltou pro quarto com a vara: esconde e já é noite
  async aoEntrar(ctx, roomId) {
    if (roomId === 'guestroom' && ctx.state.has('vara')) {
      await ctx.wait(500);
      await falas(ctx, T.escondeVara);
      await jantar(ctx);
    }
  },

  interacoes: {
    async kt_drawer(ctx) {
      const F = T.fosforos;
      if (ctx.state.has('fosforos') || ctx.state.flag('fosforos_pegos')) return falas(ctx, F.depois);
      if (ctx.npc('mae')) return falas(ctx, F.comAMaeOlhando);
      await falas(ctx, F.acha);
      ctx.give('fosforos');
      ctx.state.flags.fosforos = Math.max(ctx.state.num('fosforos'), 8);
      ctx.state.set('fosforos_pegos');
      ctx.sfx('item');
      ctx.toast(ctx.textoItem('fosforos'));
      ctx.save();
    },
    async talk_mae(ctx) {
      ctx.state.set('falou_mae_d2');
      if (ctx.roomId() === 'kitchen') return falas(ctx, T.conversaMae.naCozinha);
      const primeira = ctx.state.times('d2_mae') === 0;
      await conversaComEscolha(ctx, 'd2_mae', T.conversaMae);
      // PUZZLE (opcional): ela pede ajuda com os comprimidos
      if (!ctx.state.flag('comprimidos_feitos') && (primeira || ctx.state.flag('comprimidos_pediu'))) {
        const Q = Z.comprimidos;
        ctx.state.set('comprimidos_pediu');
        if (await ctx.choose(Q.pergunta[0], Q.pergunta[1], Q.opcoes) !== 0) return falas(ctx, Q.recusou);
        const r = await puzzle(ctx, 'comprimidos');
        if (r !== 'ok') return falas(ctx, Q.errado);
        ctx.state.set('comprimidos_feitos');
        await falas(ctx, Q.certo);
      }
    },
    async talk_clara(ctx) {
      // se ele já foi no quarto dela no d1, a 2ª linha ("Só a mamãe vem aqui") sai
      const C = T.conversaClara;
      const inicio = ctx.state.flag('foi_quarto_clara_d1') ? C.inicio.slice(0, 1) : C.inicio;
      await conversaComEscolha(ctx, 'd2_clara', { ...C, inicio });
    },
    async talk_pai(ctx) { await porVez(ctx, 'd2_pai', T.conversaPai); },
  },

  // depois de cada interação: o tempo passa
  async depois(ctx) {
    const n = contarHora(ctx, T.tarde);
    if (n < ATE_O_JANTAR) return;
    if (ctx.state.has('vara')) return jantar(ctx);
    // passou da hora sem a vara: lembra do que falta agora e de tantas em tantas interações
    if ((n - ATE_O_JANTAR) % LEMBRETE_A_CADA === 0) await falas(ctx, T.faltaAlgo);
  },
};
