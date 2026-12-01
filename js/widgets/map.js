import { tr } from '../i18n.js';
import { h, newTab, tags } from '../dom.js';
import { edgePath, isEdgeLit, litNodes } from './map-core.js';

const copy = {
  products: tr('Products', 'Produtos'),
  built: tr('What I built', 'O que construí'),
  tools: tr('Tools I work with', 'Ferramentas que uso'),
  used: tr('Where I used it', 'Onde usei'),
  pending: tr('To be filled in', 'A preencher'),
  note: tr('Conceptual map of my work. It does not describe the real architecture of any company.', 'Mapa conceitual do meu trabalho. Não descreve a arquitetura real de nenhuma empresa.')
};

// Survives a language switch, which renders the whole page again.
let selection = null;

export function mountMap(root, { nodes, edges, products }) {
  selection ??= { type: 'product', id: products[0].key };
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

  root.innerHTML = `
    <div class="chips" role="group" aria-label="${h(copy.products)}">
      ${products.map((p) => `<button class="chip" data-product="${p.key}">${h(p.name)}</button>`).join('')}
    </div>
    <div class="arch">
      <div class="arch-map">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          ${edges.map(([a, b]) => `<path d="${edgePath(byId[a], byId[b])}"/>`).join('')}
        </svg>
        ${nodes.map((n) => `
          <button class="node${n.wide ? ' wide' : ''}" data-node="${n.id}" style="--x:${n.x}%;--y:${n.y}%">
            <b>${h(n.label)}</b><span>${n.tools.slice(0, n.wide ? 4 : 2).map(h).join(' · ')}</span>
          </button>`).join('')}
      </div>
      <aside class="arch-panel" aria-live="polite"></aside>
    </div>
    <p class="mono arch-note">${h(copy.note)}</p>`;

  const productPanel = (p) => `
    <div class="panel-head"><span class="icon" style="background:${p.color}">${h(p.mono)}</span><div><h3>${h(p.name)}</h3><p>${h(p.kind)}</p></div></div>
    <h4>${h(copy.built)}</h4>
    <ul class="panel-list">${p.built.map((b) => `<li>${h(b)}</li>`).join('')}</ul>
    <div class="panel-links">${p.links.map(([label, url]) => `<a class="link" href="${url}" ${newTab}>${h(label)}</a>`).join('')}</div>`;

  function nodePanel(n) {
    const used = products.filter((p) => p.key in n.usedIn);
    return `
      <h3>${h(n.label)}</h3>
      <h4>${h(copy.tools)}</h4>${tags(n.tools)}
      <h4>${h(copy.used)}</h4>
      ${used.length
        ? `<ul class="panel-used">${used.map((p) => `<li><button data-product="${p.key}">${h(p.name)}</button><span>${h(n.usedIn[p.key])}</span></li>`).join('')}</ul>`
        : `<p class="pending mono">${h(copy.pending)}</p>`}`;
  }

  const panel = root.querySelector('.arch-panel');
  const paths = [...root.querySelectorAll('path')];

  function draw() {
    const lit = litNodes(nodes, selection);
    root.querySelectorAll('[data-node]').forEach((el) => {
      el.classList.toggle('lit', lit.has(el.dataset.node));
      el.setAttribute('aria-pressed', String(selection.type === 'node' && selection.id === el.dataset.node));
    });
    root.querySelectorAll('.chip').forEach((el) => {
      el.setAttribute('aria-pressed', String(selection.type === 'product' && selection.id === el.dataset.product));
    });
    paths.forEach((el, i) => el.classList.toggle('lit', isEdgeLit(edges[i], lit, selection)));
    panel.innerHTML = selection.type === 'node'
      ? nodePanel(byId[selection.id])
      : productPanel(products.find((p) => p.key === selection.id));
  }

  root.querySelector('.chips').addEventListener('click', pick);
  root.querySelector('.arch').addEventListener('click', pick);
  function pick(e) {
    const el = e.target.closest('[data-node], [data-product]');
    if (!el) return;
    const fromPanel = panel.contains(el);
    selection = el.dataset.node ? { type: 'node', id: el.dataset.node } : { type: 'product', id: el.dataset.product };
    draw();
    // Stacked layout: the panel sits below the map, so bring it into view.
    if (el.dataset.node && matchMedia('(max-width: 960px)').matches) panel.scrollIntoView({ block: 'nearest' });
    // The clicked button was just replaced: keep keyboard users in place.
    if (fromPanel) root.querySelector(`.chip[data-product="${selection.id}"]`).focus({ preventScroll: true });
  }
  draw();
}
