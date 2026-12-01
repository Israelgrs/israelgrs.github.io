import { tr } from '../i18n.js';
import { h, newTab } from '../dom.js';
import { profile } from '../data/profile.js';

const title = tr("Let's talk", 'Vamos conversar');
const note = tr('Open to remote Backend / Software Engineer roles.', 'Aceito propostas remotas de Backend / Engenharia de Software.');

export function render(root) {
  root.innerHTML = `
    <div class="wrap foot">
      <div><h2>${h(title)}<span class="dot"></span></h2><p class="foot-note">${h(note)}</p></div>
      <nav class="foot-links" aria-label="Contact">
        ${profile.email ? `<a class="link" href="mailto:${h(profile.email)}">email</a>` : ''}
        <a class="link" href="${profile.linkedin}" ${newTab}>linkedin</a>
        <a class="link" href="${profile.github}" ${newTab}>github</a>
      </nav>
    </div>`;
}
