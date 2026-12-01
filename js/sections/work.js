import { tr } from '../i18n.js';
import { h, heading, newTab } from '../dom.js';
import { profile } from '../data/profile.js';
import { work } from '../data/work.js';

const copy = {
  title: tr("Products I've shipped", 'Produtos que entreguei'),
  lead: tr('Tap an app to see what I built behind it.', 'Toque em um app para ver o que construí por trás.'),
  shipped: tr('Shipped', 'Entregues'),
  built: tr('What I built', 'O que construí'),
  what: tr('What it is', 'O que é'),
  open: tr('Open', 'Abrir'),
  back: tr('Back', 'Voltar')
};

const icon = (a) => `<span class="icon" style="background:${a.color}">${h(a.mono)}</span>`;

const home = () => `
  <div class="me"><span class="me-pic" style="background-image:url(${profile.photo})"></span><div><b>${h(profile.name)}</b><small>${h(profile.role)}</small></div></div>
  <dl class="me-stats">${profile.stats.map((s) => `<div><dt>${h(s.label)}</dt><dd>${h(s.value)}</dd></div>`).join('')}</dl>
  <h3>${h(copy.shipped)}</h3>
  <div class="apps">${work.map((a) => `<button class="app" data-app="${a.key}">${icon(a)}${h(a.name)}</button>`).join('')}</div>`;

const detail = (a) => `
  <button class="back">‹ ${h(copy.back)}</button>
  <div class="app-head">${icon(a)}${h(a.name)}</div>
  <div class="detail"><h3>${h(copy.what)}</h3>${h(a.kind)}</div>
  <div class="detail"><h3>${h(copy.built)}</h3><ul>${a.built.map((b) => `<li>· ${h(b)}</li>`).join('')}</ul></div>
  <div class="detail"><h3>${h(copy.open)}</h3><div class="stores">${a.links.map(([label, url]) => `<a href="${url}" ${newTab}>${h(label)}</a>`).join('')}</div></div>`;

let openKey = null; // survives a language switch

export function render(root) {
  root.innerHTML = `
    <div class="wrap">${heading(copy.title, copy.lead)}
      <div class="stage"><div class="phone"><div class="screen">
        <div class="status"><span id="phone-clock"></span><i aria-hidden="true"></i></div>
        <div class="view"></div>
        <nav class="dock" aria-label="Social"><a href="${profile.github}" ${newTab}>GitHub</a><a href="${profile.linkedin}" ${newTab}>LinkedIn</a></nav>
      </div></div></div>
    </div>`;

  const view = root.querySelector('.view');
  function show(key, focus) {
    const previous = openKey;
    openKey = key;
    const app = work.find((a) => a.key === key);
    view.innerHTML = app ? detail(app) : home();
    view.scrollTop = 0;
    if (focus) view.querySelector(app ? '.back' : `[data-app="${previous}"]`)?.focus({ preventScroll: true });
  }
  view.addEventListener('click', (e) => {
    const app = e.target.closest('[data-app]');
    if (app) show(app.dataset.app, true);
    else if (e.target.closest('.back')) show(null, true);
  });
  show(openKey, false);

  const clock = root.querySelector('#phone-clock');
  const tick = () => { clock.textContent = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }); };
  tick();
  const timer = setInterval(tick, 5000);
  return () => clearInterval(timer);
}
