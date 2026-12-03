// ============================================================================
//  PINTAR CENÁRIO — SVG (tools/svg_originais) → PNG pintado (assets/…)
// ============================================================================
//
//  Abre o Firefox sem janela, carrega tools/pintura.html (que faz a pintura)
//  e grava o PNG resultante na pasta assets.
//
//  Precisa: o jogo servido em http://localhost:8080 (python3 -m http.server 8080
//  na pasta do projeto), Firefox e Node 22+.
//
//  Uso:
//    node tools/pintar_cenario.mjs backgrounds/bg_attic.svg
//    node tools/pintar_cenario.mjs objects/banheira.svg  (objetos também)
//  Vários de uma vez:  node tools/pintar_cenario.mjs a.svg b.svg …
//  Opcional: --seed=5 muda o desenho do tremido; --saida=/outra/pasta grava lá (teste).
// ============================================================================
import { spawn } from 'node:child_process';
import { writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const seed = (args.find((a) => a.startsWith('--seed=')) || '--seed=3').slice(7);
const pastaSaida = (args.find((a) => a.startsWith('--saida=')) || '').slice(8); // opcional: grava em outra pasta (para testar)
const arquivos = args.filter((a) => !a.startsWith('--'));
if (!arquivos.length) { console.log('uso: node tools/pintar_cenario.mjs backgrounds/bg_x.svg'); process.exit(1); }

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const perfil = mkdtempSync(join(tmpdir(), 'pintura-'));
const porta = 9400 + Math.floor(Math.random() * 400);
const ff = spawn('firefox', ['--headless', '--no-remote', '--profile', perfil, `--remote-debugging-port=${porta}`], { stdio: 'ignore' });
let ws;
for (let i = 0; i < 60 && !ws; i++) {
  try {
    const s = new WebSocket(`ws://127.0.0.1:${porta}/session`);
    await new Promise((ok, bad) => { s.onopen = ok; s.onerror = bad; });
    ws = s;
  } catch { await sleep(500); }
}
if (!ws) { console.log('não consegui abrir o Firefox'); ff.kill(); process.exit(1); }
let id = 0;
const pend = new Map();
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); } };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const avaliar = async (context, expression) => (await send('script.evaluate', { expression, target: { context }, awaitPromise: true })).result?.result?.value;

await send('session.new', { capabilities: {} });
const context = (await send('browsingContext.getTree', {})).result.contexts[0].context;
for (const arq of arquivos) {
  await send('browsingContext.navigate', { context, url: `http://localhost:8080/tools/pintura.html?svg=${encodeURIComponent(arq)}&seed=${seed}`, wait: 'complete' });
  let pronto = false;
  for (let i = 0; i < 120 && !pronto; i++) {
    await sleep(250);
    const erro = await avaliar(context, 'window.__erro || ""');
    if (erro) { console.log(`erro em ${arq}: ${erro}`); break; }
    pronto = await avaliar(context, '!!window.__pronto');
  }
  if (!pronto) continue;
  const b64 = await avaliar(context, 'window.__resultado()');
  const saida = pastaSaida ? join(pastaSaida, arq.split('/').pop().replace(/\.svg$/, '.png')) : join(RAIZ, 'assets', arq.replace(/\.svg$/, '.png'));
  writeFileSync(saida, Buffer.from(b64, 'base64'));
  console.log(`ok: ${saida.replace(RAIZ + '/', '')}`);
}
ws.close();
ff.kill();
await sleep(300);
rmSync(perfil, { recursive: true, force: true });
process.exit(0);
