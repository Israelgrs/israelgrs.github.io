import { tr } from '../i18n.js';
import { h, newTab, tags } from '../dom.js';
import { edgePath, isEdgeLit, isUsed, litNodes, toolsFor } from './map-core.js';

const copy = {
  products: tr('Products', 'Produtos'),
  built: tr('What I built', 'O que construí'),
  tools: tr('Tools I work with', 'Ferramentas que uso'),
  used: tr('Where I used it', 'Onde usei'),
  yes: tr('used', 'usado'),
  no: tr('not used', 'não usado'),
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
            <b>${h(n.label)}</b><span>${n.tools.slice(0, n.wide || n.toolUse ? 4 : 2).map((x) => `<i data-tool="${h(x)}">${h(x)}</i>`).join(' · ')}</span>
          </button>`).join('')}
      </div>
      <aside class="arch-panel" aria-live="polite"></aside>
    </div>
    <p class="mono arch-note">${h(copy.note)}</p>`;

  const productPanel = (p) => `
    <div class="panel-head"><span class="icon" style="background:${p.color}">${h(p.mono)}</span><div><h3>${h(p.name)}</h3><p>${h(p.kind)}</p></div></div>
    <h4>${h(copy.built)}</h4>
    <ul class="panel-list">${p.built.map((b) => `<li>${h(b)}</li>`).join('')}</ul>
    ${nodes.filter((n) => toolsFor(n, p.key).length).map((n) => `<h4>${h(n.label)}</h4>${tags(toolsFor(n, p.key))}`).join('')}
    <div class="panel-links">${p.links.map(([label, url]) => `<a class="link" href="${url}" ${newTab}>${h(label)}</a>`).join('')}</div>`;

  // Tools in rows, products in columns.
  const matrix = (n) => `
    <table class="matrix">
      <thead><tr><td></td>${products.map((p) => `<th scope="col"><button data-product="${p.key}" title="${h(p.name)}" aria-label="${h(p.name)}" style="background:${p.color}">${h(p.mono)}</button></th>`).join('')}</tr></thead>
      <tbody>${n.tools.map((tool) => `<tr><th scope="row">${h(tool)}</th>${products.map((p) => {
        const on = toolsFor(n, p.key).includes(tool);
        return `<td><i class="${on ? 'on' : ''}" role="img" aria-label="${h(on ? copy.yes : copy.no)}"></i></td>`;
      }).join('')}</tr>`).join('')}</tbody>
    </table>`;

  function nodePanel(n) {
    if (n.toolUse) return `<h3>${h(n.label)}</h3><h4>${h(copy.used)}</h4>${matrix(n)}`;
    const used = products.filter((p) => isUsed(n, p.key));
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
      // With a product selected, dim the tools it does not use.
      const node = byId[el.dataset.node];
      const tools = selection.type === 'product' && node.toolUse ? toolsFor(node, selection.id) : null;
      el.querySelectorAll('[data-tool]').forEach((x) => {
        x.classList.toggle('on', Boolean(tools?.includes(x.dataset.tool)));
        x.classList.toggle('off', Boolean(tools && !tools.includes(x.dataset.tool)));
      });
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
