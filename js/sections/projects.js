import { tr } from '../i18n.js';
import { h, heading, newTab, tags } from '../dom.js';
import { projects } from '../data/projects.js';

const title = tr('Open code', 'Código aberto');
const lead = tr('A couple of things you can read on my GitHub.', 'Alguns projetos que você pode ler no meu GitHub.');

export function render(root) {
  root.innerHTML = `
    <div class="wrap">${heading(title, lead)}
      <div class="cards">${projects.map((p) => `
        <a class="box card" href="${p.url}" ${newTab}>
          <h3>${h(p.name)}<span aria-hidden="true">↗</span></h3><p>${h(p.text)}</p>${tags(p.tags)}
        </a>`).join('')}</div>
    </div>`;
}
