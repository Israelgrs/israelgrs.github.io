import { i18n } from '../i18n.js';
import { h } from '../dom.js';
import { profile } from '../data/profile.js';

export function render(root, { setLang }) {
  const button = (lang) =>
    `<button data-lang="${lang}" aria-pressed="${i18n.lang === lang}">${lang.toUpperCase()}</button>`;
  root.innerHTML = `
    <div class="wrap bar">
      <a class="brand" href="#hero"><span class="mark"></span>${h(profile.firstName.toLowerCase())}.</a>
      <div class="bar-side">
        <div class="place">${h(profile.place)}<span class="mono" id="clock"></span></div>
        <div class="lang" role="group" aria-label="Language">${button('en')}${button('pt')}</div>
      </div>
    </div>`;
  root.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));

  const clock = root.querySelector('#clock');
  const format = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: profile.timeZone });
  const tick = () => { clock.textContent = `${format.format(new Date())} GMT-3`; };
  tick();
  const timer = setInterval(tick, 5000);
  return () => clearInterval(timer);
}
