// ============================================================================
//  A VIGÍLIA — a sala de baixo do porão (FINAL VERDADEIRO)
// ============================================================================
//  Cena sem controle:
//    1. o Arthur acorda zonzo, preso na mesa de pedra (fica fora de vista,
//       como se a câmera fosse ele); cultistas cantando
//    2. o Leo arromba a porta da frente e desce; os cultistas vão pra cima
//       dele e a tela apaga (ele é devorado fora da câmera)
//    3. tela preta: o nascimento; o Adão mata todos (só som, texto e
//       relances de sangue e da aparição)
//  Depois o Arthur acorda sozinho e anda até a porta da frente → FINAL.
//  Textos: textos/dia4.js (TEXTOS_VIGILIA) e textos/finais.js
// ============================================================================

import { TEXTOS_VIGILIA as T, TEXTOS_PUZZLES as Z } from '../textos.js';
import { falas, final, puzzle } from './comum.js';

// onde cada um fica na sala (x, y, para onde olha)
const LUGARES = {
  c1: [230, 575, 1], c2: [380, 590, 1], c3: [1110, 590, -1], c4: [1260, 575, -1],
  pai: [560, 640, 1], mae: [960, 640, -1], clara: [1040, 670, -1],
};
const CULTISTAS = ['c1', 'c2', 'c3', 'c4'];

/** O sangue que fica na sala de baixo depois. */
function sangueNaSala(ctx) {
  const sangue = [
    ['mancha_3', 300, 420, 0.9], ['mancha_1', 760, 560, 0.8], ['mancha_4', 1150, 400, 0.9],
    ['mancha_2', 520, 300, 0.45], ['mancha_1', 980, 320, 0.4], ['mancha_3', 640, 660, 0.7],
    // no chão, onde o Leo e os outros estavam quando a tela apagou
    ['mancha_4', 1150, 610, 0.6], ['mancha_2', 1000, 665, 0.5],
  ];
  for (const [k, x, y, sc] of sangue) ctx.decal(k, x, y, { scale: sc, alpha: 0.9, depth: -899 });
}

export const VIGILIA = {
  async intro(ctx) {
    ctx.furtivo(false); // sem barra de barulho na vigília
    await ctx.tela(true, 10);
    // ele está deitado e preso na mesa de pedra: não aparece em pé até acordar depois
    ctx.arthurVisivel(false);
    for (const [id, [x, y, f]] of Object.entries(LUGARES)) {
      ctx.spawnNpcMudo(id, CULTISTAS.includes(id) ? 'cultista' : id, x, y, f);
    }
    ctx.sfx('canto');
    await ctx.wait(1200);
    await ctx.tela(false, 2500);
    if (ctx.state.flag('nao_comeu')) await falas(ctx, Z.acordaSemComer);
    await falas(ctx, T.acorda);
    // PUZZLE: as correias (não tem como vencer; acaba sozinho)
    await falas(ctx, Z.correias.antes);
    await puzzle(ctx, 'correias', { aoErrar: () => ctx.sfx('creak') });
    await falas(ctx, Z.correias.depois);
    ctx.sfx('canto');
    await falas(ctx, T.pai);

    // ------------------------------------------------------------ o Leo
    for (let i = 0; i < 3; i++) { ctx.sfx('bater_porta'); await ctx.wait(650); }
    await falas(ctx, T.leoChega);
    ctx.sfx('arrombar');
    ctx.shake(400, 0.006);
    await ctx.wait(900);
    for (let i = 0; i < 6; i++) { ctx.sfx('step_wood'); await ctx.wait(330); }
    ctx.spawnNpcMudo('leo', 'leo', 1420, 560, -1);
    await ctx.walkNpc('leo', 1200, 600, 140);
    await falas(ctx, T.leo);
    await falas(ctx, T.leoSome);
    // todos vão pra cima dele
    const indo = CULTISTAS.map((id, i) => ctx.walkNpc(id, 1080 + i * 50, 590 + (i % 2) * 30, 200));
    indo.push(ctx.walkNpc('pai', 1000, 620, 180));
    await Promise.all(indo);
    await ctx.tela(true, 250);
    ctx.sfx('grito');
    await ctx.wait(400);
    ctx.sfx('carne');
    ctx.shake(300, 0.004);
    // (ninguém some aqui: todos saem de cena juntos, no fim do escuro, mais abaixo)
    for (let i = 0; i < 3; i++) { ctx.sfx('carne'); await ctx.wait(500); }
    await ctx.cartela(T.leoEscuro, true);

    // ------------------------------------------------ o nascimento (no escuro)
    ctx.sfx('respiracao');
    await ctx.wait(1400);
    ctx.sfx('heartbeat');
    await ctx.flash('adao_aparicao', { ms: 160, fundoPreto: true });
    await ctx.wait(900);
    ctx.sfx('adao');
    ctx.shake(900, 0.008);
    await ctx.cartela(T.nascimento.slice(0, 2), true);
    // o massacre: só som e relances de sangue
    const relances = ['sangue_slash1', 'sangue_splat', 'sangue_slash_heavy', 'sangue_spray', 'sangue_slash2'];
    for (let i = 0; i < relances.length; i++) {
      ctx.sfx(i % 2 ? 'grito' : 'carne');
      ctx.shake(250, 0.007);
      await ctx.flash(relances[i], { ms: 140, fundoPreto: true });
      await ctx.wait(350 + Math.random() * 400);
      if (i === 2) { ctx.sfx('adao'); await ctx.flash('adao_aparicao', { ms: 110, fundoPreto: true }); }
    }
    ctx.sfx('squelch');
    await ctx.cartela(T.nascimento.slice(2), true);
    ctx.sfx('uivo');
    await ctx.wait(2500);

    // ------------------------------------------------------- depois
    // ainda no escuro: o Leo, o Pai, os cultistas, a Mãe e a Clara saem de cena juntos
    for (const id of ['leo', ...Object.keys(LUGARES)]) ctx.removeNpc(id);
    sangueNaSala(ctx);
    ctx.state.set('vigilia_acabou');
    ctx.save();
    ctx.arthurVisivel(true);
    await ctx.tela(false, 3000);
    await falas(ctx, T.depois);
  },

  // depois da vigília: a casa vazia, as pessoas sumiram
  async aoEntrar(ctx, roomId) {
    if (roomId === 'sub_basement' && ctx.state.flag('vigilia_acabou')) sangueNaSala(ctx);
    if (roomId === 'livingroom' && ctx.state.flag('vigilia_acabou') && ctx.state.touch('vig_sala') === 1) {
      await ctx.wait(500);
      await falas(ctx, T.saida);
    }
  },

  interacoes: {
    // a porta da frente arrombada: FINAL VERDADEIRO
    async lr_front_door(ctx) {
      ctx.sfx('door_open');
      await final(ctx, 'verdadeiro');
    },
  },
};
