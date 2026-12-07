// Controles de toque (celular e telas touch).
// Cada botão finge ser uma tecla do teclado: o jogo (Phaser) e a interface
// recebem exatamente os mesmos eventos de quando se usa o teclado.

const KEYS = {
  ArrowLeft: { key: 'ArrowLeft', keyCode: 37 },
  ArrowUp: { key: 'ArrowUp', keyCode: 38 },
  ArrowRight: { key: 'ArrowRight', keyCode: 39 },
  ArrowDown: { key: 'ArrowDown', keyCode: 40 },
  KeyE: { key: 'e', keyCode: 69 },
  ShiftLeft: { key: 'Shift', keyCode: 16 },
  Escape: { key: 'Escape', keyCode: 27 },
};

import { pegar } from './dom.js';

function send(type, code) {
  const k = KEYS[code];
  const ev = new KeyboardEvent(type, { code, key: k.key, bubbles: true, cancelable: true, shiftKey: code === 'ShiftLeft' && type === 'keydown' });
  // o Phaser lê keyCode, que não pode ser passado pelo construtor
  Object.defineProperty(ev, 'keyCode', { get: () => k.keyCode });
  Object.defineProperty(ev, 'which', { get: () => k.keyCode });
  window.dispatchEvent(ev);
}

/** Liga os botões de #touch. Devolve uma função para mostrar/esconder. */
export function setupTouch() {
  const root = pegar('touch');
  const held = new Set();

  const release = (code) => {
    if (!held.has(code)) return;
    held.delete(code);
    send('keyup', code);
  };

  for (const btn of root.querySelectorAll('[data-key]')) {
    const code = btn.dataset.key;
    if (btn.dataset.toggle !== undefined) {
      // "devagar": aperta uma vez para ligar, outra para desligar
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (held.has(code)) { release(code); btn.classList.remove('on'); } else { held.add(code); send('keydown', code); btn.classList.add('on'); }
      });
      continue;
    }
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      btn.setPointerCapture?.(e.pointerId);
      btn.classList.add('on');
      held.add(code);
      send('keydown', code);
    });
    const up = () => { btn.classList.remove('on'); release(code); };
    btn.addEventListener('pointerup', up);
    btn.addEventListener('pointercancel', up);
    btn.addEventListener('lostpointercapture', up);
  }
  // sem menu de contexto / seleção ao segurar o dedo
  root.addEventListener('contextmenu', (e) => e.preventDefault());

  return (on) => {
    document.body.classList.toggle('touch-on', on);
    if (!on) {
      for (const code of [...held]) release(code);
      root.querySelectorAll('.on').forEach((b) => b.classList.remove('on'));
    }
  };
}

/** Palpite inicial: aparelho com tela de toque e sem mouse. */
export function isTouchDevice() {
  return window.matchMedia?.('(pointer: coarse)').matches || false;
}
