import { tr } from '../i18n.js';
import { h, heading, tags } from '../dom.js';
import { stack } from '../data/fragments.js';
import { mountTerminal } from '../widgets/terminal.js';
import { mountQueue } from '../widgets/queue.js';
import { mountOverlap } from '../widgets/overlap.js';

const copy = {
  title: tr('Fragments of me', 'Fragmentos de mim'),
  term: tr('Ship it, then watch it', 'Publicar e acompanhar'),
  queue: tr('Break my queue', 'Quebre minha fila'),
  queueText: tr('Publish messages, then click a consumer to kill it. Unacked work is redelivered.', 'Publique mensagens e clique em um consumidor para derrubá-lo. O que não teve ack é reentregue.'),
  remote: tr('Remote, on your hours', 'Remoto, no seu horário'),
  remoteText: tr('Near-full overlap with US Eastern Time. Portuguese (native), English (fluent), Spanish (intermediate).', 'Sobreposição quase total com o horário da costa leste dos EUA. Português (nativo), inglês (fluente), espanhol (intermediário).'),
  stack: tr('Stack', 'Stack')
};

export function render(root) {
  root.innerHTML = `
    <div class="wrap">${heading(copy.title)}
      <div class="grid">
        <div class="box"><div class="term"></div><h3>${h(copy.term)}</h3></div>
        <div class="box w2"><div data-queue></div><h3>${h(copy.queue)}</h3><p>${h(copy.queueText)}</p></div>
        <div class="box w2"><div class="tz"></div><h3>${h(copy.remote)}</h3><p>${h(copy.remoteText)}</p></div>
        <div class="box"><div class="words"><span>design.</span><span>build.</span><span>operate.</span></div></div>
        <div class="box w3"><h3>${h(copy.stack)}</h3>
          <dl class="stack">${stack.map(([name, list]) => `<div><dt>${h(name)}</dt><dd>${tags(list)}</dd></div>`).join('')}</dl>
        </div>
      </div>
    </div>`;
  const stops = [
    mountTerminal(root.querySelector('.term')),
    mountQueue(root.querySelector('[data-queue]')),
    mountOverlap(root.querySelector('.tz'))
  ];
  return () => stops.forEach((stop) => stop());
}
