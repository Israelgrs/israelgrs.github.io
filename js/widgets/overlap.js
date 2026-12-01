import { tr } from '../i18n.js';
import { h } from '../dom.js';
import { profile } from '../data/profile.js';
import { workdayOverlap } from './overlap-core.js';

const EAST = 'America/New_York';
const shared = tr('shared working hours (9 to 18)', 'horas de trabalho em comum (9h às 18h)');
const pct = (hours) => `${(hours / 24) * 100}%`;

export function mountOverlap(root) {
  const clock = (zone, now) => new Intl.DateTimeFormat('en-GB', { timeZone: zone, hour: '2-digit', minute: '2-digit' }).format(now);
  function draw() {
    const now = new Date();
    const o = workdayOverlap(profile.timeZone, EAST, now);
    const [hh, mm] = clock(profile.timeZone, now).split(':').map(Number);
    const bar = ([from, to], cls = '') => `<i class="${cls}" style="left:${pct(from)};width:${pct(to - from)}"></i>`;
    const row = (name, zone, span) => `
      <div class="tz-row mono"><span>${name}</span>
        <div class="tz-track" aria-hidden="true">${bar(span)}${bar(o.both, 'both')}<s style="left:${pct(hh + mm / 60)}"></s></div>
        <time>${clock(zone, now)}</time></div>`;
    root.innerHTML = row('Brasília', profile.timeZone, o.home) + row('New York', EAST, o.other)
      + `<span class="mono">${o.hours}h · ${h(shared)}</span>`;
  }
  draw();
  const timer = setInterval(draw, 30000);
  return () => clearInterval(timer);
}
