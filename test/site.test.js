import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { t, tr } from '../js/i18n.js';
import { h } from '../js/dom.js';
import { createQueue } from '../js/widgets/queue-core.js';
import { workdayOverlap } from '../js/widgets/overlap-core.js';
import { profile } from '../js/data/profile.js';
import { work } from '../js/data/work.js';
import { projects } from '../js/data/projects.js';
import { experience } from '../js/data/experience.js';
import * as fragments from '../js/data/fragments.js';
import { nodes, edges } from '../js/data/architecture.js';
import { edgePath, isEdgeLit, litNodes, toolsFor } from '../js/widgets/map-core.js';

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
  [profile, work, projects, experience, nodes, { ...fragments }].forEach(walk);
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

test('the map only refers to pieces and products that exist', () => {
  const ids = nodes.map((n) => n.id);
  const keys = work.map((p) => p.key);
  assert.equal(new Set(ids).size, ids.length);
  edges.flat().forEach((id) => assert.ok(ids.includes(id), id));
  nodes.forEach((n) => Object.entries(n.toolUse ?? {}).forEach(([tool, used]) => {
    assert.ok(n.tools.includes(tool), tool);
    used.forEach((k) => assert.ok(keys.includes(k), k));
  }));
  nodes.forEach((n) => Object.keys(n.usedIn).forEach((k) => assert.ok(keys.includes(k), k)));
});

test('every product lights at least one piece', () => {
  for (const p of work) assert.ok(litNodes(nodes, { type: 'product', id: p.key }).size > 0, p.key);
});

test('a product lights edges between its pieces, a piece lights its own edges', () => {
  const product = { type: 'product', id: 'ploomes' };
  const lit = litNodes(nodes, product);
  assert.ok(isEdgeLit(['web', 'api'], lit, product));
  assert.ok(!isEdgeLit(['api', 'ai'], lit, product));
  const node = { type: 'node', id: 'db' };
  assert.ok(isEdgeLit(['cache', 'db'], litNodes(nodes, node), node));
  assert.equal(edgePath({ x: 1, y: 2 }, { x: 5, y: 2 }), 'M1 2 L5 2');
});

test('each product lists only the databases it uses', () => {
  const db = nodes.find((n) => n.id === 'db');
  assert.deepEqual(toolsFor(db, 'ploomes'), ['SQL Server', 'PostgreSQL', 'MongoDB']);
  assert.deepEqual(toolsFor(db, 'haistack'), ['PostgreSQL', 'MySQL', 'MongoDB']);
  assert.deepEqual(toolsFor(db, 'truckpag'), ['MongoDB']);
  assert.ok(litNodes(nodes, { type: 'product', id: 'iconic' }).has('db'));
});

test('observability covers every product, with its own tools', () => {
  const ops = nodes.find((n) => n.id === 'ops');
  for (const p of work) {
    assert.deepEqual(toolsFor(ops, p.key), p.key === 'ploomes' ? ['Datadog', 'Dynatrace'] : ['New Relic', 'LogDNA']);
  }
});
