import { t, tr } from '../i18n.js';
import { h, newTab, reducedMotion } from '../dom.js';
import { createApi, traceLength } from './api-core.js';

const copy = {
  send: tr('Send', 'Enviar'),
  sending: tr('Sending', 'Enviando'),
  endpoints: tr('Endpoints', 'Endpoints'),
  view: tr('Result view', 'Visualização do resultado'),
  response: tr('Response', 'Resposta'),
  trace: tr('Trace', 'Trace'),
  preview: tr('Preview', 'Tela'),
  illustrative: tr('Illustrative trace. Not the architecture or timings of any real system.', 'Trace ilustrativo. Não representa a arquitetura nem os tempos de nenhum sistema real.'),
  built: tr('What I built', 'O que construí')
};
const tabs = ['trace', 'response', 'preview'];

// Survive a language switch, which renders the whole page again.
let currentId = null;
let currentTab = 'trace';

// One span per JSON line, escaped first and then coloured.
function json(body) {
  return JSON.stringify(body, null, 2).split('\n').map((line, i) => {
    const match = line.match(/^(\s*)(?:("[^"]+")(: ))?(.*)$/);
    const [, indent, key, colon, rest] = match;
    const value = /^"/.test(rest) ? `<b>${h(rest)}</b>` : h(rest);
    return `<span class="line" style="--i:${i}">${indent}${key ? `<em>${h(key)}</em>${colon}` : ''}${value}</span>`;
  }).join('');
}

const link = ([label, url]) => `<a class="link" href="${h(url)}" ${url.startsWith('mailto:') ? '' : newTab}>${h(label)}</a>`;

const views = {
  response: (r) => `<pre class="json">${json(r.body)}</pre>`,
  trace(r) {
    const total = traceLength(r.trace);
    const row = (s) => `
      <li class="span ${s.kind}">
        <span class="span-name"><b>${h(s.service)}</b> ${h(s.operation)}</span>
        <span class="span-track"><i style="left:${(s.start / total) * 100}%;width:${(s.duration / total) * 100}%;--delay:${s.start * 6}ms;--time:${s.duration * 6}ms"></i></span>
        <span class="span-ms">${s.duration} ms</span>
      </li>`;
    return `<ul class="trace">${r.trace.map(row).join('')}</ul><p class="mono trace-note">${h(copy.illustrative)}</p>`;
  },
  preview(r) {
    const p = r.endpoint.product;
    const links = r.body.links ? `<div class="preview-links">${Object.entries(r.body.links).map(link).join('')}</div>` : '';
    if (!p) return `<div class="preview"><p class="preview-code">${r.status}</p><p>${h(r.body.message)}</p>${links}</div>`;
    return `
      <div class="preview">
        <div class="preview-head"><span class="icon" style="background:${p.color}">${h(p.mono)}</span><div><h3>${h(p.name)}</h3><p>${h(p.kind)}</p></div></div>
        <h4>${h(copy.built)}</h4>
        <ul>${p.built.map((b) => `<li>${h(b)}</li>`).join('')}</ul>${links}
      </div>`;
  }
};

export function mountApiClient(root, products, profile) {
  const api = createApi(products, profile);
  currentId ??= api.endpoints[0].id;
  const verb = (m) => `<span class="verb ${m.toLowerCase()}">${m}</span>`;

  root.innerHTML = `
    <div class="client">
      <div class="client-bar" aria-hidden="true"><i></i><i></i><i></i><span class="mono">api.israel.local</span></div>
      <nav class="client-list" aria-label="${h(copy.endpoints)}">
        ${api.endpoints.map((e) => `<button data-id="${e.id}">${verb(e.method)}<span>${h(e.path)}</span></button>`).join('')}
      </nav>
      <div class="client-main">
        <div class="request">
          <span class="request-line"></span>
          <select aria-label="${h(copy.endpoints)}">${api.endpoints.map((e) => `<option value="${e.id}">${e.method} ${h(e.path)}</option>`).join('')}</select>
          <button class="send"></button>
        </div>
        <div class="result-bar">
          <div class="tabs" role="group" aria-label="${h(copy.view)}">${tabs.map((k) => `<button data-tab="${k}">${h(copy[k])}</button>`).join('')}</div>
          <span class="status mono" role="status"></span>
        </div>
        <div class="result"></div>
      </div>
    </div>`;

  const $ = (selector) => root.querySelector(selector);
  const result = $('.result');
  const status = $('.status');
  const sendButton = $('.send');
  let timer = null;
  let response = null;

  function showTab() {
    root.querySelectorAll('[data-tab]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tab === currentTab)));
    if (response) result.innerHTML = views[currentTab](response);
  }

  function show() {
    response = api.send(currentId);
    const ms = response.trace[0].duration;
    status.textContent = `${response.status} ${response.label} · ${ms} ms`;
    status.classList.toggle('bad', response.status >= 400);
    sendButton.textContent = t(copy.send);
    result.classList.remove('busy');
    showTab();
  }

  function select() {
    const endpoint = api.endpoints.find((e) => e.id === currentId);
    root.querySelectorAll('[data-id]').forEach((b) => {
      if (b.dataset.id === currentId) b.setAttribute('aria-current', 'true');
      else b.removeAttribute('aria-current');
    });
    $('select').value = currentId;
    $('.request-line').innerHTML = `${verb(endpoint.method)}<span>${h(endpoint.path)}</span>`;
  }

  function send() {
    clearTimeout(timer);
    select();
    if (reducedMotion()) return show();
    sendButton.textContent = `${t(copy.sending)}…`;
    result.classList.add('busy');
    timer = setTimeout(show, 320);
  }

  root.querySelectorAll('[data-id]').forEach((b) => b.addEventListener('click', () => { currentId = b.dataset.id; send(); }));
  $('select').addEventListener('change', (e) => { currentId = e.target.value; send(); });
  root.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => { currentTab = b.dataset.tab; showTab(); }));
  sendButton.addEventListener('click', send);

  select();
  show();
  return () => clearTimeout(timer);
}
