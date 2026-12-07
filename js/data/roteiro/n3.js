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

  async aoEntrar(ctx, roomId) {
    if (roomId !== 'attic') return;
    // a Mãe está aqui em cima (casa.js → maeNoSotao): ninguém mais vem pegar
    // ele, e a barra de barulho some. A única saída é o telhado.
    if (ctx.state.flag('mae_no_sotao')) ctx.furtivo(false);
    // sótão sem fósforos: avisa uma vez só (a caixa reserva fica no fogão da cozinha)
    if (ctx.state.has('fosforos') || ctx.fosforoAceso() || ctx.state.flag('aviso_sotao_n3')) return;
    ctx.state.set('aviso_sotao_n3');
    await ctx.wait(400);
    // a 2ª linha (a caixa do fogão) só se a caixa reserva ainda está lá E ele
    // ainda pode descer pra buscar (com a Mãe aqui em cima não pode)
    const podeBuscar = !ctx.state.flag('fosforos_fogao') && !ctx.state.flag('mae_no_sotao');
    await falas(ctx, podeBuscar ? N2.semFosforos : N2.semFosforos.slice(0, 1));
  },

  interacoes: {
    gr_door: portaComGrampo,
    async gr_dormir(ctx) { return dormir(ctx); },
  },

  pego(ctx, who) {
    // a Clara ofereceu a fuga e deixou a porta aberta; o Pai "dorme pesado
    // depois do remédio": nenhum dos dois pega ele. Quem pega é a Mãe.
    if (ctx.state.flag('clara_oferta') && (who === 'pai' || who === 'clara')) who = 'mae';
    return pegoDeNoite(ctx, who);
  },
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
