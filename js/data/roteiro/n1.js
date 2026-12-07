// ============================================================================
//  NOITE 1 — a porta aberta, o banheiro, a Mãe atrás da cortina
// ============================================================================
//  Caminho: alguém destranca a porta → banheiro (sinais do Adão) →
//  armarinho (grampo) → a Mãe vem vindo (esconder no box) → volta pra cama.
//  Textos: textos/noite1.js e textos/casa.js
// ============================================================================

import { TEXTOS_NOITE1 as T, TEXTOS_CASA as C, TEXTOS_PUZZLES as Z } from '../textos.js';
import { PUZZLES } from '../puzzles.js';
import { falas, dormir, pegoDeNoite, puzzle } from './comum.js';
import { INTERACOES_CASA } from './casa.js';

export const N1 = {
  async intro(ctx) {
    await ctx.wait(800);
    await falas(ctx, T.acorda.slice(0, 1));
    ctx.sfx('unlock');
    await ctx.wait(600);
    ctx.sfx('creak');
    await falas(ctx, T.acorda.slice(1));
    ctx.state.set('porta_quarto_aberta');
    ctx.toast(T.avisoPorta);
    ctx.save();
  },

  interacoes: {
    async gr_door(ctx) { ctx.noise(0.05); return ctx.useDoor(); },
    async gr_dormir(ctx) { return dormir(ctx); },
    async hw_door_bath(ctx) {
      if (ctx.state.touch('n1_banheiro') === 1) await falas(ctx, T.banheiroAberto);
      ctx.noise(0.05);
      return ctx.useDoor();
    },
    async hw_alcapao(ctx) {
      // ainda sem a vara: só ouve o barulho lá em cima
      if (ctx.state.touch('n1_alcapao') === 1) ctx.sfx('creak');
      await INTERACOES_CASA.hw_alcapao(ctx);
      if (!ctx.state.has('vara')) await falas(ctx, T.alcapaoBarulho);
    },
    // o grampo e, logo depois, a Mãe vem vindo
    async ba_armario(ctx) {
      if (ctx.state.flag('grampo_pego')) return falas(ctx, C.banheiro.armario);
      await falas(ctx, T.achaGrampo);
      ctx.give('grampo');
      ctx.state.set('grampo_pego');
      ctx.sfx('item');
      ctx.toast(ctx.textoItem('grampo'));
      await ctx.wait(1200);
      // SEM await de propósito: a ronda corre solta pra o jogador poder andar até
      // o box e se esconder. Se for pego, o caught() da cena já cancela a ronda.
      rondaDaMae(ctx);
    },
  },

  pego: (ctx, who) => pegoDeNoite(ctx, who),
};

/** A Mãe entra no banheiro. Escondido no box: ouve ela. Senão: pego. */
function rondaDaMae(ctx) {
  ctx.ronda({
    aviso: T.avisoRonda,
    chega: async (c) => {
      c.sfx('door_open');
      c.spawnNpcMudo('mae', 'mae', 150, 560, 1);
    },
    passou: async (c) => {
      await c.walkNpc('mae', 880, 600, 90);
      // PUZZLE: prender a respiração enquanto ela está ali do lado
      await falas(c, T.rondaPassou.slice(0, 1));
      await falas(c, Z.respirarBox.antes);
      let chances = PUZZLES.respirarBox.chances;
      const r = await puzzle(c, 'respirarBox', {
        aoSerOuvido: () => { c.sfx('heartbeat'); return --chances <= 0; },
      });
      if (r !== 'ok') {
        await falas(c, Z.respirarBox.quase);
        c.removeNpc('mae');
        return pegoDeNoite(c, 'mae');
      }
      await falas(c, T.rondaPassou.slice(2));
      await c.walkNpc('mae', 150, 560, 110);
      c.removeNpc('mae');
      c.sfx('door_close');
      c.state.set('ouviu_mae_n1');
      await c.wait(600);
      await falas(c, T.depoisDaRonda);
      c.save();
    },
    achou: async (c) => {
      c.removeNpc('mae');
      await pegoDeNoite(c, 'mae');
    },
  });
}
