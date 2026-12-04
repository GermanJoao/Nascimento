// ============================================================================
//  NOITE 2 — o grampo, o alçapão, o sótão no escuro
// ============================================================================
//  Caminho: abrir a porta do quarto com o grampo → corredor → puxar o
//  alçapão com a vara (barulho!) → sótão com fósforos (caixas, baú,
//  claraboia, a viga) → volta pra cama.
//  Textos: textos/noite2.js e textos/casa.js
// ============================================================================

import { TEXTOS_NOITE2 as T } from '../textos.js';
import { falas, dormir, pegoDeNoite, portaComGrampo } from './comum.js';

export const N2 = {
  async intro(ctx) {
    await ctx.wait(800);
    ctx.sfx('door_locked');
    await falas(ctx, ctx.state.has('grampo') ? T.acorda : [T.acorda[0], ...T.acordaSemGrampo]);
    ctx.save();
  },

  async aoEntrar(ctx, roomId) {
    if (roomId !== 'attic') return;
    await ctx.wait(400);
    if (!ctx.state.has('fosforos')) return falas(ctx, T.semFosforos);
    if (ctx.state.touch('n2_sotao') === 1) await falas(ctx, T.sotaoEntra);
  },

  interacoes: {
    gr_door: portaComGrampo,
    async gr_dormir(ctx) { return dormir(ctx); },
  },

  pego: (ctx, who) => pegoDeNoite(ctx, who),
};
