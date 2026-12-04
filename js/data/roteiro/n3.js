// ============================================================================
//  NOITE 3 — terceira noite (a última chance de fugir antes da vigília)
// ============================================================================
//  Se a Clara confia nele (ver puzzles.js → finais), ela abre a porta:
//    "Vou."  → FINAL CLARA
//    "Não."  → ela deixa a porta aberta e vai embora
//  Senão: grampo na porta, como na Noite 2.
//  Pelo sótão: claraboia com pé de cabra + lençóis → FINAL FUGA
//  (a Mãe no sótão é o easter egg: só se ele falou com ela todos os dias).
//  Deitar → Dia 4 (o caminho do final verdadeiro).
//  Textos: textos/noite3.js e textos/casa.js
// ============================================================================

import { TEXTOS_NOITE3 as T, TEXTOS_NOITE2 as N2 } from '../textos.js';
import { falas, dormir, pegoDeNoite, portaComGrampo, final } from './comum.js';

export const N3 = {
  async intro(ctx) {
    await ctx.wait(800);
    await falas(ctx, T.acorda);
    if (ctx.state.flag('clara_oferta')) await claraAbre(ctx);
    ctx.save();
  },

  // sótão sem fósforos: avisa (a caixa reserva fica no fogão da cozinha)
  async aoEntrar(ctx, roomId) {
    if (roomId !== 'attic' || ctx.state.has('fosforos')) return;
    await ctx.wait(400);
    await falas(ctx, N2.semFosforos);
  },

  interacoes: {
    gr_door: portaComGrampo,
    async gr_dormir(ctx) { return dormir(ctx); },
  },

  pego: (ctx, who) => pegoDeNoite(ctx, who),
};

/** A Clara abre a porta e chama ele pra fugir. */
async function claraAbre(ctx) {
  const C = T.clara;
  ctx.sfx('unlock');
  await ctx.wait(700);
  ctx.sfx('door_open');
  ctx.spawnNpcMudo('clara', 'clara', 1440, 532, -1);
  ctx.facePlayerTo(1440);
  await ctx.walkNpc('clara', Math.min(1330, ctx.playerX() + 170), 560, 90);
  await falas(ctx, C.chega);
  const i = await ctx.choose(C.pergunta[0], C.pergunta[1], C.opcoes);
  if (i === 0) {
    await ctx.tela(true, 900);
    ctx.sfx('step_wood');
    await falas(ctx, C.foram);
    ctx.sfx('unlock');
    await ctx.wait(400);
    ctx.sfx('door_open');
    await final(ctx, 'clara');
    return;
  }
  await falas(ctx, C.recusou);
  await ctx.walkNpc('clara', 1440, 532, 110);
  ctx.removeNpc('clara');
  ctx.state.set('porta_quarto_aberta');
}
