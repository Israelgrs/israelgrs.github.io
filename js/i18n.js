// Copy is written as tr('english', 'português') and resolved with t() at render time.
const KEY = 'portfolio.lang';
export const tr = (en, pt) => ({ en, pt });
export const i18n = { lang: 'en' };

export function t(value, lang = i18n.lang) {
  return value && typeof value === 'object' ? value[lang] ?? value.en : value;
}

export function loadLang() {
  try {
    if (localStorage.getItem(KEY) === 'pt') i18n.lang = 'pt';
  } catch { /* storage blocked: stay on English */ }
}

export function saveLang(lang) {
  i18n.lang = lang;
  try { localStorage.setItem(KEY, lang); } catch { /* not persisted */ }
}
