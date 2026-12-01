import { i18n, loadLang, saveLang } from './i18n.js';
import * as header from './sections/header.js';
import * as hero from './sections/hero.js';
import * as work from './sections/work.js';
import * as projects from './sections/projects.js';
import * as fragments from './sections/fragments.js';
import * as experience from './sections/experience.js';
import * as footer from './sections/footer.js';

const sections = { header, hero, work, projects, fragments, experience, footer };
let cleanups = [];

// Each render(root) may return a cleanup function; it runs before the next render.
function renderAll() {
  cleanups.forEach((fn) => fn());
  cleanups = [];
  document.documentElement.lang = i18n.lang === 'pt' ? 'pt-BR' : 'en';
  for (const [id, section] of Object.entries(sections)) {
    const cleanup = section.render(document.getElementById(id), { setLang });
    if (cleanup) cleanups.push(cleanup);
  }
}

function setLang(lang) {
  if (lang === i18n.lang) return;
  saveLang(lang);
  renderAll();
  document.querySelector(`[data-lang="${lang}"]`)?.focus();
}

function revealOnScroll() {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('seen');
      observer.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -80px' });
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

loadLang();
renderAll();
revealOnScroll();
