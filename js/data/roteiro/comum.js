// ============================================================================
//  ROTEIRO — peças que todos os capítulos usam
// ============================================================================
//  falas, porVez         mostrar textos (iguais aos de story.js)
//  virada                tela preta → próximo capítulo
//  pegoDeNoite           alguém pegou o Arthur de noite: a noite acaba
//  mudarConfianca        sobe/desce a confiança da Clara (nunca abaixo de 0)
//  contarHora            de dia, a manhã vira tarde depois de N interações
//  conversaComEscolha    conversa com uma pergunta (e confiança da Clara)
//  dormir                deitar na cama (acaba a noite)
//  portaComGrampo        a porta do quarto trancada (Noites 2 e 3)
//  final                 mostra um final (textos/finais.js)
// ============================================================================

import { VIRADAS, PEGO, TEXTOS_FINAIS, TEXTOS_NOITE1 as N1, TEXTOS_NOITE2 as N2 } from '../textos.js';
import { CAPITULOS, ORDEM, prepararCapitulo } from '../capitulos.js';
import { PUZZLES } from '../puzzles.js';

/** Mostra uma lista de falas, uma depois da outra. */
export async function falas(ctx, lista) {
  for (const [quem, texto] of lista || []) await ctx.say(quem, texto);
}

/** Conta mais uma vez e mostra a lista de falas daquela vez (a última se repete). */
export async function porVez(ctx, id, { vezes }) {
  const n = ctx.state.touch(id);
  await falas(ctx, vezes[Math.min(n, vezes.length) - 1]);
}

/** O capítulo depois deste. */
export function proximoCap(cap) {
  return ORDEM[ORDEM.indexOf(cap) + 1];
}

/**
 * Vira o capítulo: (jantar) → título do próximo → começa no lugar dele.
 * jantar: linhas soltas da tela preta antes (ex.: JANTARES.d2).
 */
export async function virada(ctx, prox, { jantar } = {}) {
  ctx.state.set('ending'); // tira as pessoas de cena até a troca
  if (jantar) await ctx.cartela(jantar);
  await ctx.cartela(VIRADAS[prox] || []);
  prepararCapitulo(ctx.state, prox);
  // salva já no lugar onde o capítulo novo começa (se fechar o jogo agora,
  // o Continuar abre no cômodo certo)
  const c = CAPITULOS[prox].comeco;
  ctx.state.room = c.room;
  ctx.state.pos = { ...c.spawn };
  ctx.state.save();
  await ctx.goto(c.room, c.spawn, { intro: true });
}

// de que lado a pessoa chega quando pega o Arthur
const DE_ONDE = { mae: 1, clara: 1, pai: -1 };

/** Alguém pegou o Arthur de noite. Não é derrota: a noite acaba e vem o dia seguinte. */
export async function pegoDeNoite(ctx, who) {
  if (ctx.escondido()) ctx.sairDoEsconderijo();
  ctx.sfx('heartbeat');
  const from = DE_ONDE[who] || 1;
  const x = ctx.playerX() + from * 320;
  ctx.spawnNpc(who, who, x, 600, -from);
  ctx.facePlayerTo(x);
  await ctx.walkNpc(who, ctx.playerX() + from * 130, 610, 150);
  let linhas = PEGO[who] || PEGO.mae;
  if (who === 'pai') {
    // "De novo." só se o Pai já pegou ele antes (no prólogo ou numa noite)
    const jaPegou = ctx.state.flags.pego_por === 'pai' || ctx.state.flag('pai_ja_pegou');
    linhas = [jaPegou ? linhas[0] : PEGO.paiPrimeiraVez, ctx.roomId() === 'bathroom' ? linhas[1] : PEGO.paiDesculpaForaDoBanheiro, ...linhas.slice(2)];
    ctx.state.set('pai_ja_pegou');
  }
  await falas(ctx, linhas);
  ctx.sfx('heartbeat');
  await ctx.darken(1, 1400);
  await falas(ctx, PEGO.apagou);
  // consequência: a Clara fica sabendo e confia menos
  mudarConfianca(ctx, -1);
  ctx.state.set(`pego_${ctx.cap()}`);
  await virada(ctx, proximoCap(ctx.cap()));
}

/**
 * Sobe ou desce a confiança da Clara. Nunca fica abaixo de 0.
 * Se ela chegar no mínimo do final (puzzles.js → finais) depois da conversa
 * do Dia 3, a Clara decide ajudar (clara_oferta). Devolve true se foi agora.
 */
export function mudarConfianca(ctx, delta) {
  const s = ctx.state;
  s.flags.confianca_clara = Math.max(0, s.num('confianca_clara') + delta);
  if (s.flag('clara_oferta') || !s.flag('falou_clara_d3')) return false;
  if (s.num('confianca_clara') < PUZZLES.finais.confiancaDaClara) return false;
  s.set('clara_oferta');
  return true;
}

/**
 * De dia: conta as interações. Depois de algumas, a manhã vira tarde
 * (as pessoas mudam de cômodo — ver rotina.js). Devolve quantas já foram.
 */
export function contarHora(ctx, avisoTarde) {
  const n = ctx.state.add('interacoes_dia');
  if (ctx.state.num('hora') < 1 && n >= PUZZLES.rotina.interacoesAteATarde) {
    ctx.state.flags.hora = 1;
    ctx.toast(avisoTarde);
    ctx.save();
  }
  return n;
}

/**
 * Conversa com pergunta. T = { inicio?, pergunta, opcoes, respostas, confianca?, depois? }
 * Na 1ª vez: início, pergunta e resposta. Depois: só "depois".
 * Devolve o número da opção escolhida (ou -1 se já tinha conversado).
 */
export async function conversaComEscolha(ctx, id, T) {
  if (ctx.state.touch(id) > 1) { await falas(ctx, T.depois); return -1; }
  await falas(ctx, T.inicio);
  const i = await ctx.choose(T.pergunta[0], T.pergunta[1], T.opcoes);
  if (T.confianca) mudarConfianca(ctx, T.confianca[i] || 0);
  await falas(ctx, T.respostas[i]);
  return i;
}

/** Deitar na cama (noites 1–3): acaba a noite. */
export async function dormir(ctx) {
  const T = N1.dormir;
  const i = await ctx.choose(T.pergunta[0], T.pergunta[1], T.opcoes);
  if (i !== 0) return;
  await falas(ctx, N1.deitou);
  await virada(ctx, proximoCap(ctx.cap()));
}

/** A porta do quarto, trancada, aberta com o grampo (minigame). */
export async function portaComGrampo(ctx) {
  const T = N2.porta;
  if (ctx.state.flag('porta_quarto_aberta')) { ctx.noise(0.05); return ctx.useDoor(); }
  ctx.sfx('door_locked');
  if (!ctx.state.has('grampo')) return falas(ctx, T.semGrampo);
  await falas(ctx, T.tenta);
  const P = PUZZLES.grampo;
  const r = await ctx.minigame('grampo', { ...P, aoEntortar: () => ctx.noise(P.barulhoAoEntortar) });
  if (r === 'ouvido') return; // fez barulho demais: já vieram
  if (r === 'quebrou') return falas(ctx, T.quebrou);
  if (r !== 'ok') return falas(ctx, T.desistiu);
  ctx.sfx('unlock');
  ctx.state.set('porta_quarto_aberta');
  await falas(ctx, T.abriu);
  ctx.save();
}

/**
 * Abre um puzzle de puzzles.js pelo nome (ex.: 'caixinha'). Os textos da
 * caixinha vêm de TEXTOS_MINIGAMES com o mesmo nome. Os erros fazem barulho
 * conforme os números "barulho…" do puzzle (só conta de noite).
 * Devolve 'ok', 'desistiu', 'ouvido', 'caiu', 'quebrou' ou 'tempo'.
 */
export function puzzle(ctx, nome, extras = {}) {
  const P = PUZZLES[nome];
  const op = { ...P, textos: nome, ...extras };
  if (P.barulhoAoErrar) op.aoErrar = () => ctx.noise(P.barulhoAoErrar);
  if (P.barulhoAoEscorregar) op.aoEscorregar = () => ctx.noise(P.barulhoAoEscorregar);
  if (P.barulhoAoSair) op.aoSair = () => ctx.noise(P.barulhoAoSair);
  return ctx.minigame(P.minigame, op);
}

/** Mostra um final. variante: outra lista de linhas do mesmo final (ex.: 'comAMae'). */
export async function final(ctx, id, variante = 'linhas') {
  const F = TEXTOS_FINAIS[id];
  await ctx.ending(F[variante] || F.linhas, F.nome);
}
