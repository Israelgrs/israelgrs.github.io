// Decorative hero backdrop: a fine printed-circuit texture drawn once from a fixed seed,
// a green copy revealed around the pointer, and a few pulses running along the traces.
import { reducedMotion } from '../dom.js';

const W = 1600, H = 900, STEP = 20, COUNT = 320, PAD = 2;
const DIRS = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];

function random(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Traces on a grid with 45° turns and a pad at each end; no two traces share a point.
export function traces(rnd) {
  const cols = W / STEP, rows = H / STEP;
  const taken = new Set();
  const lines = [], ends = [];
  for (let n = 0; n < COUNT; n++) {
    let x = Math.floor(rnd() * cols), y = Math.floor(rnd() * rows);
    if (taken.has(`${x},${y}`)) continue;
    let d = Math.floor(rnd() * 4) * 2; // start straight
    const pts = [[x, y]];
    taken.add(`${x},${y}`);
    for (let i = 0, len = 4 + Math.floor(rnd() * 14); i < len; i++) {
      if (rnd() < 0.3) d = (d + (rnd() < 0.5 ? 1 : 7)) % 8;
      const nx = x + DIRS[d][0], ny = y + DIRS[d][1];
      if (nx < 0 || ny < 0 || nx > cols || ny > rows || taken.has(`${nx},${ny}`)) break;
      x = nx; y = ny;
      pts.push([x, y]);
      taken.add(`${x},${y}`);
    }
    if (pts.length < 3) continue;
    lines.push(`M${pts.map(([a, b]) => `${a * STEP} ${b * STEP}`).join(' L')}`);
    ends.push(pts[0], pts.at(-1));
  }
  return { lines, ends };
}

export function mountBackdrop(root) {
  const { lines, ends } = traces(random(7));
  const rnd = random(11);
  const pulses = lines.filter(() => rnd() < 0.18).map((d, i) =>
    `<path class="pulse" d="${d}" pathLength="1000" style="animation-delay:-${(i * 1.7) % 6}s"/>`);
  const art = lines.map((d) => `<path d="${d}"/>`).join('')
    + ends.map(([a, b]) => `<circle cx="${a * STEP}" cy="${b * STEP}" r="${PAD}"/>`).join('');
  root.innerHTML = `
    <svg class="bd-base" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">${art}${pulses.join('')}</svg>
    <svg class="bd-lit" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">${art}</svg>`;

  // Keep the traces off the person: the CSS mask cuts a hole matching the portrait's
  // own visible oval (see .portrait in layout.css), with some margin.
  const hero = root.parentElement;
  const portrait = hero.querySelector('.portrait');
  const place = () => {
    const h = hero.getBoundingClientRect(), p = portrait.getBoundingClientRect();
    root.style.setProperty('--hole-x', `${p.left - h.left + p.width / 2}px`);
    root.style.setProperty('--hole-y', `${p.top - h.top + p.height * 0.56}px`);
    root.style.setProperty('--hole-rx', `${p.width * 0.42}px`);
    root.style.setProperty('--hole-ry', `${p.height * 0.54}px`);
  };
  const resize = new ResizeObserver(place);
  resize.observe(hero);

  // The green copy follows the pointer; touch screens and reduced motion skip it.
  if (reducedMotion() || !matchMedia('(hover: hover)').matches) return () => resize.disconnect();
  const move = (e) => {
    const r = root.getBoundingClientRect();
    root.style.setProperty('--mx', `${e.clientX - r.left}px`);
    root.style.setProperty('--my', `${e.clientY - r.top}px`);
    root.classList.add('on');
  };
  const leave = () => root.classList.remove('on');
  hero.addEventListener('pointermove', move);
  hero.addEventListener('pointerleave', leave);
  return () => {
    resize.disconnect();
    hero.removeEventListener('pointermove', move);
    hero.removeEventListener('pointerleave', leave);
  };
}
