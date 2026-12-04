import { tr } from '../i18n.js';
import { h } from '../dom.js';
import { profile } from '../data/profile.js';
import { mountBackdrop } from '../widgets/backdrop.js';

const hi = tr('Hi there', 'Olá');
const iAm = tr(`I'm ${profile.firstName}`, `Sou ${profile.firstName}`);
const building = tr('years building distributed systems and B2B SaaS', 'anos construindo sistemas distribuídos e SaaS B2B');

export function render(root) {
  root.innerHTML = `
    <div class="backdrop" aria-hidden="true"></div>
    <div class="portrait" aria-hidden="true"></div>
    <div class="wrap hero-copy">
      <h1><span>${h(hi)}</span><span>${h(iAm)}<i class="dot"></i></span></h1>
      <p><b>${h(profile.years)}</b> ${h(building)}</p>
      <p><b>${h(profile.role)}</b></p>
    </div>`;
  return mountBackdrop(root.querySelector('.backdrop'));
}
