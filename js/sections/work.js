import { tr } from '../i18n.js';
import { heading } from '../dom.js';
import { work } from '../data/work.js';
import { nodes, edges } from '../data/architecture.js';
import { mountMap } from '../widgets/map.js';

const title = tr("Products I've shipped", 'Produtos que entreguei');
const lead = tr('Pick a product to see the pieces I worked on, or click a piece to see where I used it.', 'Escolha um produto para ver as peças em que trabalhei, ou clique em uma peça para ver onde usei.');

export function render(root) {
  root.innerHTML = `<div class="wrap">${heading(title, lead)}<div data-map></div></div>`;
  mountMap(root.querySelector('[data-map]'), { nodes, edges, products: work });
}
