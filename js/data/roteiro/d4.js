// ============================================================================
//  DIA 4 — falta um dia
// ============================================================================
//  O banho (tela preta), a roupa branca. A casa aberta, as últimas conversas.
//  De tarde, sentar à mesa da cozinha (ou fazer muita coisa) → jantar → a vigília.
//  Textos: textos/dia4.js
// ============================================================================

import { TEXTOS_DIA4 as T, TEXTOS_DIA2 as D2, JANTARES, TEXTOS_PUZZLES as Z } from '../textos.js';
import { falas, virada, puzzle, contarHora } from './comum.js';

// interações até o jantar acontecer sozinho
const ATE_O_JANTAR = 10;

async function jantar(ctx) {
  if (ctx.state.flag('jantar_d4')) return;
  ctx.state.set('jantar_d4');
  await falas(ctx, T.chamaJantar);
  // PUZZLE: fingir que come (cuspir quando ninguém olha)
  await ctx.tela(true, 800);
  await falas(ctx, Z.cuspir.antes);
  const r = await puzzle(ctx, 'cuspir');
  if (r === 'ok') { ctx.state.set('nao_comeu'); await falas(ctx, Z.cuspir.cuspiu); }
  else await falas(ctx, Z.cuspir.comeu);
  // JANTARES.d4: a 1ª linha ("servido às nove") fica de fora porque a vigília
  // já abre com "Nove horas."; a 2ª ("Só ele comeu") some se ele cuspiu.
  const linhas = JANTARES.d4.filter((_, i) => i !== 0 && !(i === 1 && ctx.state.flag('nao_comeu')));
  await virada(ctx, 'vigilia', { jantar: linhas });
}

export const D4 = {
  async intro(ctx) {
    // o banho, no escuro. PUZZLE: prender a respiração quando ela afunda a cabeça dele
    await ctx.tela(true, 10);
    await ctx.cartela(T.banho.slice(0, 2), true);
    await falas(ctx, Z.respirarBanho.antes);
    const r = await puzzle(ctx, 'respirarBanho', { aoSerOuvido: () => { ctx.sfx('squelch'); return false; } });
    await falas(ctx, r === 'ok' ? Z.respirarBanho.aguentou : Z.respirarBanho.engasgou);
    await ctx.cartela(T.banho.slice(2), true);
    ctx.vestir('camisa'); // "vestiu nele uma roupa branca de algodão"

    await ctx.tela(false, 600);
    ctx.spawnNpcMudo('mae', 'mae', 1000, 600, -1);
    await ctx.wait(500);
    await falas(ctx, T.acorda);
    await ctx.walkNpc('mae', 1440, 532, 110);
    ctx.removeNpc('mae');
    ctx.sfx('door_open');
    ctx.save();
  },

  interacoes: {
    // 1ª vez a conversa inteira; depois, as falas curtas (…Depois)
    // a promessa ("Eu vou estar lá") só se eles conversaram no Dia 3
    async talk_clara(ctx) {
      const primeira = ctx.state.touch('d4_clara') === 1 && ctx.state.flag('falou_clara_d3');
      await falas(ctx, primeira ? T.conversaClara : T.conversaClaraDepois);
    },
    async talk_mae(ctx) { await falas(ctx, ctx.state.touch('d4_mae') === 1 ? T.conversaMae : T.conversaMaeDepois); },
    async talk_pai(ctx) { await falas(ctx, ctx.state.touch('d4_pai') === 1 ? T.conversaPai : T.conversaPaiDepois); },
    async lr_front_door(ctx) { ctx.sfx('door_locked'); await falas(ctx, T.portaDaFrente); },
    async kt_table(ctx) {
      await falas(ctx, T.mesa);
      // sentar à mesa só chama o jantar depois que vira a tarde
      if (ctx.hora() >= 1) await jantar(ctx);
    },
  },

  async depois(ctx) {
    // o tempo passa como nos outros dias (o aviso da tarde é o mesmo do Dia 2)
    if (contarHora(ctx, D2.tarde) >= ATE_O_JANTAR) await jantar(ctx);
  },
};
