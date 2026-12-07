// Estado do jogo (flags, itens, documentos lidos) e salvamento em localStorage.

// nome próprio do jogo completo: o save da demo (apocrifo_save_v1) não se mistura
const SAVE_KEY = 'nascimento_save_v1';

// Capítulos do jogo, em ordem (detalhes em js/data/capitulos.js).
// As noites são furtivas (barra de barulho); os dias não.
export const NOITES = ['prologo', 'n1', 'n2', 'n3', 'vigilia'];
const SETTINGS_KEY = 'apocrifo_settings_v1';

function safeStorage(fn, fallback = null) {
  try { return fn(window.localStorage); } catch (e) { return fallback; }
}

export class GameState {
  constructor() { this.reset(); }

  reset() {
    this.acabou = false;       // true depois de um final (não salva mais; ver save)
    this.cap = 'prologo';      // capítulo atual (ver js/data/capitulos.js)
    this.room = 'guestroom';
    this.pos = null;           // {x, y} do Arthur ao carregar
    this.flags = {};           // marcos da história
    this.items = [];           // inventário simples
    this.docs = [];            // documentos já lidos (podem ser relidos na pausa)
    this.seen = {};            // contagem de interações por id
  }

  flag(name) { return !!this.flags[name]; }

  /** É noite agora? (noite = furtivo, com barra de barulho) */
  noite() { return NOITES.includes(this.cap); }

  /** Troca de capítulo. fase1/fase2 continuam valendo: fase1 = noite, fase2 = dia. */
  setCap(cap) {
    this.cap = cap;
    this.flags.fase1 = this.noite();
    this.flags.fase2 = !this.noite();
  }

  /** Contador simples guardado nas flags (ex.: confiança da Clara). */
  add(name, v = 1) { this.flags[name] = (this.flags[name] || 0) + v; return this.flags[name]; }
  num(name) { return this.flags[name] || 0; }
  take(item) { this.items = this.items.filter((i) => i !== item); }
  set(name, value = true) { this.flags[name] = value; }
  has(item) { return this.items.includes(item); }
  give(item) { if (!this.has(item)) this.items.push(item); }
  markDoc(id) { if (!this.docs.includes(id)) this.docs.push(id); }

  /** Registra que o jogador interagiu com algo; devolve quantas vezes já foi. */
  touch(id) {
    this.seen[id] = (this.seen[id] || 0) + 1;
    return this.seen[id];
  }
  times(id) { return this.seen[id] || 0; }
  countSeen(prefix) {
    return Object.keys(this.seen).filter((k) => k.startsWith(prefix)).length;
  }

  save() {
    // depois de um final o jogo acabou: nada salva por cima (senão o Continuar
    // voltaria pra antes do final). reset() (jogo novo) libera de novo.
    if (this.acabou) return;
    const data = { cap: this.cap, room: this.room, pos: this.pos, flags: this.flags, items: this.items, docs: this.docs, seen: this.seen, t: Date.now() };
    safeStorage((s) => s.setItem(SAVE_KEY, JSON.stringify(data)));
  }

  load() {
    const raw = safeStorage((s) => s.getItem(SAVE_KEY));
    if (!raw) return false;
    try {
      const d = JSON.parse(raw);
      // confere o tipo de cada parte; o que vier errado não entra (main.js ainda
      // confere se o capítulo e o cômodo existem antes de abrir)
      if (!d || typeof d !== 'object' || typeof d.room !== 'string') return false;
      const objeto = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
      const lista = (v) => (Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []);
      const pos = d.pos && Number.isFinite(d.pos.x) && Number.isFinite(d.pos.y) ? d.pos : null;
      this.reset();
      Object.assign(this, { room: d.room, pos, flags: objeto(d.flags), items: lista(d.items), docs: lista(d.docs), seen: objeto(d.seen) });
      // jogo salvo antes dos capítulos existirem: deduz pelo que já tinha
      this.cap = typeof d.cap === 'string' ? d.cap : (this.flags.fase1 ? 'prologo' : 'd1');
      return true;
    } catch (e) {
      return false;
    }
  }

  /** Tem save que dá pra ler? (save corrompido conta como "não tem") */
  static hasSave() {
    const raw = safeStorage((s) => s.getItem(SAVE_KEY));
    if (!raw) return false;
    try { return typeof JSON.parse(raw)?.room === 'string'; } catch { return false; }
  }
  static clearSave() { safeStorage((s) => s.removeItem(SAVE_KEY)); }

  static loadSettings() {
    const raw = safeStorage((s) => s.getItem(SETTINGS_KEY));
    try { return Object.assign({ volume: 0.7 }, raw ? JSON.parse(raw) : {}); } catch (e) { return { volume: 0.7 }; }
  }
  static saveSettings(settings) { safeStorage((s) => s.setItem(SETTINGS_KEY, JSON.stringify(settings))); }
}
