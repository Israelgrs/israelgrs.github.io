import { t, tr } from '../i18n.js';
import { h } from '../dom.js';
import { createQueue } from './queue-core.js';

const copy = {
  publish: tr('Publish ×5', 'Publicar ×5'),
  published: tr('published', 'publicadas'),
  acked: tr('acked', 'com ack'),
  redelivered: tr('redelivered', 'reentregues'),
  waiting: tr('waiting', 'na fila'),
  up: tr('up', 'no ar'),
  down: tr('down', 'fora do ar')
};

export function mountQueue(root) {
  const queue = createQueue();
  const { state } = queue;
  root.innerHTML = `
    <div class="mq">
      <button class="mq-publish">${h(copy.publish)}</button>
      <div class="mq-lane" aria-hidden="true"></div>
      <div class="mq-workers">${state.workers.map((_, i) => `<button class="worker">consumer-${i + 1}<em></em><u></u></button>`).join('')}</div>
    </div>
    <div class="mq-stats mono"></div>`;
  const publish = root.querySelector('.mq-publish');
  const lane = root.querySelector('.mq-lane');
  const stats = root.querySelector('.mq-stats');
  const workers = [...root.querySelectorAll('.worker')];

  const label = (w) => {
    if (!w.up) return `× ${t(copy.down)}`;
    return w.message ? `● msg #${w.message.id}` : `● ${t(copy.up)}`;
  };

  // Progress bars move every tick; the rest is only redrawn when something visible changed.
  let last = '';
  function draw() {
    workers.forEach((el, i) => {
      const w = state.workers[i];
      el.querySelector('u').style.transform = `scaleX(${w.message ? Math.min(1, w.elapsed / queue.workMs) : 0})`;
    });
    const signature = JSON.stringify([state.ready, state.acked, state.workers.map((w) => [w.up, w.message?.id])]);
    if (signature === last) return;
    last = signature;

    const known = new Map([...lane.children].map((el) => [el.dataset.id, el]));
    lane.replaceChildren(...state.ready.map((m) => {
      const el = known.get(String(m.id)) ?? document.createElement('i');
      el.dataset.id = m.id;
      el.classList.toggle('retry', m.retry);
      return el;
    }));
    workers.forEach((el, i) => {
      el.classList.toggle('down', !state.workers[i].up);
      el.querySelector('em').textContent = label(state.workers[i]);
    });
    publish.disabled = state.ready.length >= state.limit;
    stats.innerHTML = ['published', 'acked', 'redelivered'].map((k) => `<span>${h(copy[k])} <b>${state[k]}</b></span>`).join('')
      + `<span>${h(copy.waiting)} <b>${state.ready.length}</b></span>`;
  }

  publish.addEventListener('click', () => { queue.publish(5); draw(); });
  workers.forEach((el, i) => el.addEventListener('click', () => { queue.toggle(i); draw(); }));
  const timer = setInterval(() => { queue.tick(50); draw(); }, 50);
  draw();
  return () => clearInterval(timer);
}
