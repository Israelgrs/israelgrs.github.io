// Pure model behind the API client: which endpoints exist, what they answer and what the trace looks like.
// Nothing here touches the network. Traces are illustrative and do not describe any real system.
import { t, tr } from '../i18n.js';

const copy = {
  contact: tr('Nothing was sent. Reach me here:', 'Nada foi enviado. Fale comigo por aqui:'),
  forbidden: tr('Nice try. Production data stays.', 'Boa tentativa. Dados de produção ficam.')
};

// [service, operation, start ms, duration ms, kind]
const readTrace = [
  ['web', 'fetch', 0, 124, 'web'],
  ['api', 'route + auth', 10, 104, 'api'],
  ['service', 'products.find', 24, 74, 'api'],
  ['redis', 'GET (miss)', 30, 8, 'data'],
  ['postgres', 'SELECT', 42, 38, 'data'],
  ['kafka', 'publish event', 86, 10, 'queue'],
  ['worker', 'consume', 112, 48, 'queue']
];
const writeTrace = [
  ['web', 'fetch', 0, 58, 'web'],
  ['api', 'validate', 10, 40, 'api'],
  ['rabbitmq', 'enqueue', 32, 12, 'queue'],
  ['worker', 'handle message', 62, 70, 'queue'],
  ['postgres', 'INSERT', 84, 36, 'data']
];
const deniedTrace = [
  ['web', 'fetch', 0, 40, 'web'],
  ['api', 'route', 8, 26, 'api'],
  ['auth', 'permission denied', 16, 14, 'error']
];

const spans = (list) => list.map(([service, operation, start, duration, kind]) => ({ service, operation, start, duration, kind }));

export const traceLength = (trace) => Math.max(...trace.map((s) => s.start + s.duration));

export function createApi(products, profile) {
  const endpoints = [
    ...products.map((p) => ({ id: p.key, method: 'GET', path: `/products/${p.key}`, product: p })),
    { id: 'contact', method: 'POST', path: '/contact' },
    { id: 'delete', method: 'DELETE', path: `/products/${products[0].key}` }
  ];

  function send(id) {
    const endpoint = endpoints.find((e) => e.id === id);
    if (endpoint.product) {
      const p = endpoint.product;
      return {
        endpoint, status: 200, label: 'OK', trace: spans(readTrace),
        body: { name: p.name, type: t(p.kind), built: p.built.map((b) => t(b)), links: Object.fromEntries(p.links) }
      };
    }
    if (endpoint.method === 'POST') {
      const links = { LinkedIn: profile.linkedin, GitHub: profile.github };
      if (profile.email) links.Email = `mailto:${profile.email}`;
      return { endpoint, status: 202, label: 'Accepted', trace: spans(writeTrace), body: { message: t(copy.contact), links } };
    }
    return { endpoint, status: 403, label: 'Forbidden', trace: spans(deniedTrace), body: { error: 'forbidden', message: t(copy.forbidden) } };
  }

  return { endpoints, send };
}
