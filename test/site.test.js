import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { t, tr } from '../js/i18n.js';
import { h } from '../js/dom.js';
import { createQueue } from '../js/widgets/queue-core.js';
import { createApi, traceLength } from '../js/widgets/api-core.js';
import { workdayOverlap } from '../js/widgets/overlap-core.js';
import { profile } from '../js/data/profile.js';
import { work } from '../js/data/work.js';
import { projects } from '../js/data/projects.js';
import { experience } from '../js/data/experience.js';
import * as fragments from '../js/data/fragments.js';

test('t resolves both languages and passes plain strings through', () => {
  assert.equal(t(tr('hi', 'oi'), 'pt'), 'oi');
  assert.equal(t(tr('hi', 'oi'), 'en'), 'hi');
  assert.equal(t('Ruby', 'pt'), 'Ruby');
});

test('h escapes markup', () => assert.equal(h('<b>"&'), '&lt;b&gt;&quot;&amp;'));

test('every translated string has both languages', () => {
  let seen = 0;
  const walk = (v) => {
    if (!v || typeof v !== 'object') return;
    if ('en' in v || 'pt' in v) {
      seen++;
      assert.ok(v.en && v.pt, JSON.stringify(v));
      return;
    }
    Object.values(v).forEach(walk);
  };
  [profile, work, projects, experience, { ...fragments }].forEach(walk);
  assert.ok(seen > 30);
});

test('links are https and the photo exists', () => {
  const urls = [profile.github, profile.linkedin, ...projects.map((p) => p.url), ...work.flatMap((w) => w.links.map((l) => l[1]))];
  urls.forEach((u) => assert.match(u, /^https:\/\//));
  assert.ok(existsSync(new URL('../assets/portrait.jpg', import.meta.url)));
});

test('queue acks messages after the work time', () => {
  const q = createQueue({ consumers: 2, workMs: 100 });
  q.publish(3);
  assert.equal(q.state.ready.length, 1);
  q.tick(100);
  assert.equal(q.state.acked, 2);
  q.tick(100);
  assert.equal(q.state.acked, 3);
});

test('killing a consumer redelivers its message and loses nothing', () => {
  const q = createQueue({ consumers: 1, workMs: 100 });
  q.publish(2);
  q.toggle(0);
  assert.deepEqual(q.state.ready.map((m) => m.id), [1, 2]);
  assert.equal(q.state.redelivered, 1);
  q.tick(1000);
  assert.equal(q.state.acked, 0);
  q.toggle(0);
  q.tick(100);
  q.tick(100);
  assert.equal(q.state.acked, q.state.published);
});

test('queue stops accepting at its limit', () => {
  const q = createQueue({ consumers: 0, limit: 4 });
  q.publish(10);
  assert.equal(q.state.published, 4);
});

test('overlap follows New York daylight saving time', () => {
  const at = (d) => workdayOverlap('America/Sao_Paulo', 'America/New_York', new Date(d)).hours;
  assert.equal(at('2026-07-01T12:00:00Z'), 8);
  assert.equal(at('2026-12-01T12:00:00Z'), 7);
});

test('every product endpoint answers 200 with its own data', () => {
  const api = createApi(work, profile);
  for (const p of work) {
    const r = api.send(p.key);
    assert.equal(r.status, 200);
    assert.equal(r.body.name, p.name);
    assert.equal(r.body.built.length, p.built.length);
    assert.equal(Object.keys(r.body.links).length, p.links.length);
  }
});

test('contact is accepted, deleting production is not', () => {
  const api = createApi(work, profile);
  const contact = api.send('contact');
  assert.equal(contact.status, 202);
  assert.equal(contact.body.links.LinkedIn, profile.linkedin);
  assert.equal('Email' in contact.body.links, Boolean(profile.email));
  assert.equal(api.send('delete').status, 403);
});

test('endpoint ids are unique and traces start at zero', () => {
  const api = createApi(work, profile);
  const ids = api.endpoints.map((e) => e.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) {
    const { trace } = api.send(id);
    assert.equal(trace[0].start, 0);
    assert.ok(traceLength(trace) >= trace[0].duration);
  }
});
