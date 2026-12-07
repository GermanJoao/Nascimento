// ============================================================================
//  DOM — pegar elementos da página (index.html) sem quebrar se faltar algum
// ============================================================================
//  pegar('id') devolve o elemento. Se ele não existir no HTML (id apagado ou
//  renomeado), avisa no console e devolve um elemento solto, fora da página:
//  o jogo continua abrindo, só aquela parte da interface não aparece.
// ============================================================================

const avisados = new Set();

export function pegar(id) {
  const el = document.getElementById(id);
  if (el) return el;
  if (!avisados.has(id)) { avisados.add(id); console.warn(`[interface] #${id} não existe no index.html`); }
  return document.createElement('div');
}
