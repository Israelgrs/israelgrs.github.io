import { tr } from '../i18n.js';
import { h, heading, tags } from '../dom.js';
import { experience } from '../data/experience.js';

const title = tr('Experience', 'Experiência');
const lead = tr('B.Sc. in Software Engineering (Unicesumar).', 'Bacharelado em Engenharia de Software (Unicesumar).');

export function render(root) {
  root.innerHTML = `
    <div class="wrap">${heading(title, lead)}
      <div class="rail">${experience.map((j) => `
        <article class="box job${j.now ? ' now' : ''}">
          <span class="job-badge" aria-hidden="true">${h(j.mono)}</span>
          <div class="job-top"><h3>${h(j.role)}</h3><span class="mono">${h(j.org)}${j.period ? ` · ${h(j.period)}` : ''}</span></div>
          <ul>${j.points.map((p) => `<li>${h(p)}</li>`).join('')}</ul>${j.tags ? tags(j.tags) : ''}
        </article>`).join('')}</div>
    </div>`;
}
