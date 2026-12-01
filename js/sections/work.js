import { tr } from '../i18n.js';
import { heading } from '../dom.js';
import { profile } from '../data/profile.js';
import { work } from '../data/work.js';
import { mountApiClient } from '../widgets/api-client.js';

const title = tr("Products I've shipped", 'Produtos que entreguei');
const lead = tr('Call my work like an API: pick an endpoint and follow the request.', 'Consuma meu trabalho como uma API: escolha um endpoint e acompanhe a requisição.');

export function render(root) {
  root.innerHTML = `<div class="wrap">${heading(title, lead)}<div data-client></div></div>`;
  return mountApiClient(root.querySelector('[data-client]'), work, profile);
}
