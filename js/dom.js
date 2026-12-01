import { t } from './i18n.js';

const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
// Translate and escape any copy before it goes into innerHTML.
export const h = (value) => String(t(value)).replace(/[&<>"']/g, (c) => entities[c]);
export const newTab = 'target="_blank" rel="noopener noreferrer"';
export const tags = (list) => `<div class="tags">${list.map((x) => `<span class="tag">${h(x)}</span>`).join('')}</div>`;
export const heading = (title, lead) =>
  `<div class="head"><h2 class="title">${h(title)}<span class="dot"></span></h2>${lead ? `<p class="lead">${h(lead)}</p>` : ''}</div>`;
export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
