// ============================================================================
//  ROTEIRO — a casa (vale em qualquer capítulo)
// ============================================================================
//  Interações dos cômodos novos e das portas que mudam conforme o capítulo.
//  Um capítulo pode trocar qualquer uma delas (ver os arquivos dos capítulos:
//  o que estiver lá tem prioridade).
//  Os textos estão em textos/casa.js.
// ============================================================================

import { TEXTOS_CASA as C, TEXTOS_NOITE2 as N2, TEXTOS_DIA2 as D2, TEXTOS_DIA3 as D3, TEXTOS_NOITE3 as N3, TEXTOS_PUZZLES as Z } from '../textos.js';
import { falas, porVez, final, puzzle } from './comum.js';
import { ondeEsta } from '../rotina.js';
import { PUZZLES } from '../puzzles.js';

/**
 * Easter egg da Mãe: na Noite 3, se ele falou com ela todos os dias e já tem
 * tudo pra fugir, ela está no sótão. (Dias em puzzles.js → finais.)
 */
function maeNoSotao(s) {
  if (s.cap !== 'n3' || !s.has('pe_de_cabra') || !s.has('lencois')) return;
  if (PUZZLES.finais.diasFalandoComAMae.every((d) => s.flag(`falou_mae_${d}`))) s.set('mae_no_sotao');
}

const B = C.banheiro;
const P = C.pais;
const S = C.sotao;

export const INTERACOES_CASA = {
  // ------------------------------------------------------------- corredor
  async hw_door_pais(ctx) {
    if (ctx.cap() === 'd1') { ctx.sfx('door_locked'); return falas(ctx, C.portaPaisTrancada); }
    if (ctx.noite()) { ctx.sfx('door_locked'); ctx.noise(0.1); return falas(ctx, C.portaPaisNoite); }
    return ctx.useDoor();
  },
  async hw_alcapao(ctx) {
    const T = C.alcapao;
    if (ctx.state.flag('alcapao_aberto')) { ctx.noise(0.05); maeNoSotao(ctx.state); return ctx.useDoor(); }
    if (!ctx.state.has('vara')) return falas(ctx, T.semVara);
    if (!ctx.noite()) return falas(ctx, T.deDia);
    await falas(ctx, T.abre);
    // PUZZLE: puxar a cordinha devagar (rápido demais = estrondo)
    const r = await puzzle(ctx, 'cordinha');
    if (r === 'ouvido') return; // barulho demais: alguém veio
    if (r !== 'ok') return falas(ctx, Z.cordinha.desistiu);
    ctx.sfx('creak');
    ctx.state.set('alcapao_aberto');
    maeNoSotao(ctx.state);
    return ctx.useDoor();
  },

  // ------------------------------------------------------------- banheiro
  async ba_espelho(ctx) { ctx.state.touch('ba_espelho'); await falas(ctx, B.espelho); },
  async ba_armario(ctx) { ctx.state.touch('ba_armario'); await falas(ctx, B.armario); },
  async ba_ralo(ctx) {
    if (ctx.state.times('ba_ralo') === 1) ctx.sfx('squelch');
    await porVez(ctx, 'ba_ralo', B.ralo);
    // PUZZLE (opcional): puxar o que está preso no ralo
    if (ctx.state.times('ba_ralo') >= 2 && !ctx.state.flag('ralo_puxado')) {
      const T = Z.ralo;
      if (await ctx.choose(T.pergunta[0], T.pergunta[1], T.opcoes) !== 0) return;
      const r = await puzzle(ctx, 'ralo');
      if (r === 'ouvido') return;
      if (r !== 'ok') return falas(ctx, T.largou);
      ctx.sfx('squelch');
      ctx.state.set('ralo_puxado');
      await falas(ctx, T.puxou);
    }
  },
  async ba_teto(ctx) {
    ctx.sfx('carne');
    await porVez(ctx, 'ba_teto', B.teto);
  },
  async ba_banheira(ctx) { ctx.state.touch('ba_banheira'); await falas(ctx, B.banheira); },

  // ------------------------------------------------------ quarto dos pais
  async pq_comoda(ctx) { ctx.state.touch('pq_comoda'); await falas(ctx, P.comoda); },
  async pq_retrato(ctx) { ctx.state.touch('pq_retrato'); await falas(ctx, P.retrato); },
  async pq_cama(ctx) { await porVez(ctx, 'pq_cama', P.cama); },
  async pq_janela(ctx) { ctx.state.touch('pq_janela'); await falas(ctx, P.janela); },
  async pq_desenho(ctx) { ctx.state.touch('pq_desenho'); await falas(ctx, P.desenho); },
  async pq_espelho(ctx) { ctx.state.touch('pq_espelho'); await falas(ctx, P.espelho); },
  async pq_berco(ctx) {
    const n = ctx.state.touch('pq_berco');
    if (n === 1 || ctx.state.flag('caixinha_aberta')) return falas(ctx, P.berco.vezes[Math.min(n, P.berco.vezes.length) - 1]);
    // PUZZLE: a caixinha de música (repetir a melodia) guarda as pulseirinhas
    await falas(ctx, Z.caixinha.acha);
    const r = await puzzle(ctx, 'caixinha');
    if (r !== 'ok') return falas(ctx, Z.caixinha.desistiu);
    ctx.state.set('caixinha_aberta');
    await falas(ctx, Z.caixinha.abriu);
    ctx.sfx('page');
    await ctx.read('pulseiras');
    await falas(ctx, D2.pulseiras);
  },
  async pq_guarda(ctx) {
    ctx.state.touch('pq_guarda');
    // a vara do alçapão: só quando a Mãe não está no quarto
    if (!ctx.state.has('vara') && !ctx.state.flag('vara_pega') && ['d2', 'd3', 'n2', 'n3'].includes(ctx.cap())) {
      if (ctx.npc('mae')) return falas(ctx, D2.vara.comAMae);
      await falas(ctx, D2.vara.acha);
      // PUZZLE: tirar a vara sem bater os cabides
      const r = await puzzle(ctx, 'cabides');
      if (r === 'ouvido') return;
      if (r === 'caiu') { ctx.sfx('creak'); return falas(ctx, Z.cabides.caiu); }
      if (r !== 'ok') return;
      ctx.give('vara');
      ctx.state.set('vara_pega');
      ctx.sfx('item');
      ctx.toast(ctx.textoItem('vara'));
      ctx.save();
      return;
    }
    await falas(ctx, P.guarda);
  },

  // ---------------------------------------------------------------- sótão
  async at_caixas(ctx) {
    const n = ctx.state.touch('at_caixas');
    if (n === 1) return falas(ctx, S.caixas);
    // PUZZLE (opcional): cortar a fita da caixa BEBÊ 2
    const T = Z.fita;
    if (ctx.state.flag('fita_cortada')) return falas(ctx, T.depois);
    if (await ctx.choose(T.pergunta[0], T.pergunta[1], T.opcoes) !== 0) return falas(ctx, S.caixas.slice(-1));
    const r = await puzzle(ctx, 'fita');
    if (r === 'ouvido') return;
    if (r !== 'ok') return falas(ctx, T.desistiu);
    ctx.state.set('fita_cortada');
    await falas(ctx, T.abriu);
  },
  async at_bau(ctx) {
    // PUZZLE: o cadeado de desenhos (pista nas caixas)
    if (!ctx.state.flag('bau_aberto')) {
      await falas(ctx, Z.bau.trancado);
      const r = await puzzle(ctx, 'bau', { aoErrar: () => ctx.noise(0.04) });
      if (r === 'ouvido') return;
      if (r !== 'ok') return falas(ctx, Z.bau.desistiu);
      ctx.sfx('unlock');
      ctx.state.set('bau_aberto');
      await falas(ctx, Z.bau.abriu);
    }
    const primeira = ctx.state.touch('at_bau') === 1;
    ctx.sfx('page');
    await ctx.read('registros');
    if (primeira) await falas(ctx, N2.registros);
  },
  async at_carne(ctx) {
    const primeira = ctx.state.times('at_carne') === 0;
    ctx.sfx('squelch');
    await porVez(ctx, 'at_carne', S.carne);
    if (primeira) {
      // alguma coisa responde, do outro lado do sótão
      await ctx.wait(500);
      ctx.sfx('adao');
      ctx.shake(700, 0.004);
      await falas(ctx, N2.carneResponde);
      ctx.noise(0.15);
    }
  },
  async at_claraboia(ctx) {
    const T = S.claraboia;
    if (!ctx.state.has('pe_de_cabra')) return falas(ctx, T.semFerramenta);
    // PUZZLE: arrancar os pregos (cada erro faz barulho)
    if (!ctx.state.flag('claraboia_aberta')) {
      const r = await puzzle(ctx, 'pregos');
      if (r === 'ouvido') return;
      if (r !== 'ok') return falas(ctx, Z.pregos.desistiu);
      ctx.sfx('arrombar');
      ctx.state.set('claraboia_aberta');
      if (!ctx.state.has('lencois')) return falas(ctx, T.semLencol);
    } else if (!ctx.state.has('lencois')) return falas(ctx, T.aberta);
    // FINAL: FUGA — PUZZLE: descer pelos lençóis no vento
    await falas(ctx, N3.sai);
    const r = await puzzle(ctx, 'descer');
    if (r === 'caiu') { ctx.sfx('door_locked'); ctx.noise(0.3); return falas(ctx, Z.descer.caiu); }
    if (r !== 'ok') return falas(ctx, Z.descer.desistiu);
    ctx.sfx('creak');
    await final(ctx, 'fuga', ctx.state.flag('viu_mae') ? 'comAMae' : 'linhas');
  },
  async at_mae(ctx) {
    ctx.state.set('viu_mae');
    ctx.sfx('heartbeat');
    await falas(ctx, N3.mae);
  },
  async at_alcapao(ctx) {
    // depois de ver a Mãe ele não volta pra cama: só resta o telhado
    if (ctx.state.flag('viu_mae')) return falas(ctx, N3.naoVolta);
    ctx.noise(0.05);
    return ctx.useDoor();
  },

  // ------------------------------------------------------ sala de baixo
  async sb_altar(ctx) { ctx.state.touch('sb_altar'); await falas(ctx, C.salaDeBaixo.altar); },
  async sb_marcas(ctx) { ctx.state.touch('sb_marcas'); await falas(ctx, C.salaDeBaixo.marcas); },

  // ------------------------------------------------- porão (Dia 3)
  async bs_ferramentas(ctx) {
    const T = D3.ferramentas;
    if (ctx.state.has('pe_de_cabra') || ctx.state.flag('pe_de_cabra_pego')) return falas(ctx, T.depois);
    await falas(ctx, T.acha);
    // PUZZLE: puxar o pé de cabra sem derrubar a prateleira
    const r = await puzzle(ctx, 'prateleira');
    if (r === 'caiu') { ctx.sfx('door_locked'); return falas(ctx, Z.prateleira.caiu); }
    if (r !== 'ok') return;
    ctx.give('pe_de_cabra');
    ctx.state.set('pe_de_cabra_pego');
    ctx.sfx('item');
    ctx.toast(ctx.textoItem('pe_de_cabra'));
    ctx.save();
  },
  async bs_buraco(ctx) {
    // de dia o Pai está lá embaixo e não deixa
    if (ctx.cap() === 'd3') {
      ctx.state.touch('bs_buraco');
      ctx.sfx('step_wood');
      ctx.spawnNpc('pai', 'pai', 975, 545, 1);
      await ctx.wait(400);
      ctx.facePlayerTo(975);
      await falas(ctx, D3.paiBarra);
      ctx.removeNpc('pai');
      return;
    }
    return ctx.useDoor();
  },

  // ------------------------------------------------- reservas de noite
  async gr_criado_noite(ctx) {
    const T = N2.criadoMudo;
    if (ctx.state.has('grampo')) return falas(ctx, T.vazio);
    await falas(ctx, T.acha);
    ctx.give('grampo');
    ctx.sfx('item');
    ctx.toast(ctx.textoItem('grampo'));
  },
  async kt_fogao_noite(ctx) {
    await falas(ctx, N2.fogao);
    ctx.noise(0.05);
    ctx.give('fosforos');
    ctx.state.flags.fosforos = Math.max(ctx.state.num('fosforos'), 8);
    ctx.state.set('fosforos_fogao');
    ctx.sfx('item');
    ctx.toast(ctx.textoItem('fosforos'));
  },
};

/** O Pai está lá embaixo agora? (Dia 3 de manhã) */
export function paiLaEmbaixo(s) { return ondeEsta(s, 'pai') === 'sub_basement'; }

/**
 * Detalhes que aparecem na casa conforme os dias passam (sinais do Adão).
 * Chamado toda vez que o Arthur entra num cômodo.
 */
export function sinaisNaCasa(ctx, roomId) {
  const i = ['n1', 'd2', 'n2', 'd3', 'n3', 'd4', 'vigilia'].indexOf(ctx.cap());
  if (i < 0) return;
  if (roomId === 'bathroom') {
    // a mancha do teto cresce a cada capítulo
    ctx.decal('mancha_1', 1060, 60, { scale: 0.35 + i * 0.06, alpha: 0.6 + i * 0.05, depth: -899 });
  }
  if (roomId === 'attic') {
    ctx.decal('mancha_2', 1360, 150, { scale: 0.6, alpha: 0.75, depth: -899 });
  }
}
