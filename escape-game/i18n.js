/* Languages. English text is the key; lang-data.js holds the other languages.
   L`Act ${n} of ${m}` looks up "Act {0} of {1}" and fills the blanks; tr('Join') looks up plain text.
   Anything without a translation falls back to English. */
(() => {
  const D = window.KH_LANG || (window.KH_LANG = {});
  const LANGS = [['en', 'English'], ['fr', 'Français'], ['es', 'Español'], ['de', 'Deutsch'], ['it', 'Italiano']];
  let lang = 'en';
  try { lang = localStorage.getItem('keyhole_lang') || (navigator.language || 'en').slice(0, 2); } catch {}
  if (!LANGS.some(l => l[0] === lang)) lang = 'en';
  const tr = s => (typeof s === 'string' && lang !== 'en' && D[lang] && typeof D[lang][s] === 'string' && D[lang][s]) || s;
  const L = (strs, ...vals) => tr(strs.reduce((a, s, i) => a + '{' + (i - 1) + '}' + s)).replace(/\{(\d+)\}/g, (_, i) => tr(vals[i]));
  const ORD = { fr: n => n + (n === 1 ? 'er' : 'e'), es: n => n + '.º', de: n => n + '.', it: n => n + 'º' };
  window.I18N = {
    LANGS, tr, L, get lang() { return lang; },
    set(l) { lang = l; try { localStorage.setItem('keyhole_lang', l); } catch {} document.documentElement.lang = l; },
    ord: n => ORD[lang] ? ORD[lang](n) : n + (['th', 'st', 'nd', 'rd'][(n % 100 > 10 && n % 100 < 14) ? 0 : n % 10] || 'th'),
    // word lists for ciphers: plain A–Z so every cipher still works
    list(name, en) { const v = lang !== 'en' && D[lang] && D[lang]['__' + name]; return Array.isArray(v) && v.length ? v.map(s => s.toUpperCase().normalize('NFD').replace(/[^A-Z ]/g, '')) : en; },
  };
})();
