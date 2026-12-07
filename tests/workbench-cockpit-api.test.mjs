import test from 'node:test';
import assert from 'node:assert/strict';
import { createCockpitHandlers, onRequestGet, onRequestPost } from '../edgeone-deploy/cloud-functions/api/workbench-cockpit.js';
import { COOKIE, hash, sign } from '../edgeone-deploy/cloud-functions/_lib/workbench.js';
import { isUnifiedHandler } from '../edgeone-deploy/cloud-functions/_lib/unified-origin-proxy.js';
import { loadRoutes } from '../self-hosted/routes.mjs';

function fixture() {
  const records = new Map();
  const store = {
    get: async k => structuredClone(records.get(k) ?? null),
    setJSON: async (k, v, options) => {
      if (options.onlyIfNew && records.has(k)) throw Object.assign(new Error(), { code: 'PRECONDITION_FAILED' });
      records.set(k, structuredClone(v));
    },
    delete: async k => records.delete(k)
  };
  const env = { WORKBENCH_OWNER_EMAIL: 'owner@example.com', WORKBENCH_SESSION_SECRET: 's'.repeat(32),
    WORKBENCH_RUNNER_SECRET: 'r'.repeat(32), WORKBENCH_ORIGIN: 'https://work.example.com' };
  const raw = 'a'.repeat(64);
  records.set('sessions/' + hash(raw) + '.json', { expires_at: '2030-01-01', email: env.WORKBENCH_OWNER_EMAIL, csrf_token: 'test-csrf' });
  const owner = { cookie: COOKIE + '=' + raw + '.' + sign(raw, env.WORKBENCH_SESSION_SECRET), origin: env.WORKBENCH_ORIGIN, 'x-workbench-token': 'test-csrf' };
  const bearer = { authorization: 'Bearer ' + env.WORKBENCH_RUNNER_SECRET };
  const api = createCockpitHandlers({ getStoreImpl: () => store, nowImpl: () => new Date('2026-12-07T07:00:00Z') });
  async function call(body, headers = owner) {
    const write = body !== undefined;
    const request = new Request(env.WORKBENCH_ORIGIN + '/api/workbench-cockpit', { method: write ? 'POST' : 'GET',
      headers: { 'content-type': 'application/json', ...headers }, body: write ? JSON.stringify(body) : undefined });
    const response = await api[write ? 'onRequestPost' : 'onRequestGet']({ request, env });
    return { status: response.status, ...await response.json() };
  }
  return { call, owner, bearer, env, records, store };
}
const push = (tasks, browserLock = {}) => ({ action: 'sync_push', mergeMode: 'prefer_newer_decisions',
  board: { schemaVersion: 1, browserLock, tasks }, ledger: { entries: [{ action: 'verified', credentials: 'omit-me' }] } });
const local = { id: 'T-001', title: 'RFQ', createdAt: '2026-12-06T08:00:00+08:00', updatedAt: '2026-12-06T08:00:00+08:00',
  status: 'needs_approval', summary: '产品规格', priority: 'P0', channels: ['国际站'], needsBrowser: true, contact: 'omit-me' };

test('both adapters expose GET/POST with owner auth, CSRF and restricted runner credentials', async () => {
  const { call, owner, bearer, env } = fixture();
  const routes = await loadRoutes();
  assert.deepEqual(routes.get('/api/workbench-cockpit'), { GET: onRequestGet, POST: onRequestPost });
  assert.ok(isUnifiedHandler(onRequestGet) && isUnifiedHandler(onRequestPost));
  for (const headers of [{}, { authorization: 'Bearer invalid' }]) {
    assert.equal((await call(undefined, headers)).status, 401);
    assert.equal((await call(push([]), headers)).status, 401);
  }
  for (const headers of [owner, bearer]) assert.equal((await call(undefined, headers)).board.revision, 0);
  for (const headers of [{ ...owner, origin: 'https://other.test' }, { ...owner, 'x-workbench-token': '' },
    { ...bearer, origin: 'https://other.test' }]) assert.equal((await call(push([]), headers)).status, 403);
  assert.equal((await call({ action: 'create_task', title: 'x' }, bearer)).status, 403);
  env.WORKBENCH_RUNNER_SECRET = 'short';
  assert.equal((await call(undefined, { authorization: 'Bearer short' })).status, 401);
});

test('stale revisions, decisions, two-way merge, task edits and browser lock', async () => {
  const { call, bearer, records } = fixture();
  const lock = { holderTaskId: local.id, holderChannel: '国际站', holderOrigin: 'private-machine' };
  const initial = await call(push([local], lock), bearer);
  assert.equal(initial.status, 200);
  const created = await call({ action: 'create_task', title: '新任务', approvalQuestion: '批准？' });
  assert.equal(created.task.id, 'T-002');
  assert.equal(created.task.status, 'needs_approval');
  const decide = (decision, revision) => call({ action: 'decision', taskId: local.id, note: '请推进', decision, expectedRevision: revision });
  assert.equal((await decide('approved', 1)).status, 409);
  assert.equal((await decide('approved', 2)).task.status, 'ready');
  const sync = await call(push([{ ...local, summary: '保留本地最新规格' }], lock), bearer);
  assert.deepEqual(sync.mergedFromCloud, ['T-001', 'T-002']);
  assert.equal(sync.board.tasks[0].summary, '保留本地最新规格');
  assert.equal(sync.board.tasks[0].decisionNote, '请推进');
  assert.equal(sync.board.tasks[0].decision, 'approved');
  assert.equal((await decide('rejected', 4)).task.status, 'needs_approval');
  assert.equal((await decide('abandoned', 5)).board.browserLock.holderTaskId, null);
  assert.equal((await call(push([local], lock), bearer)).board.browserLock.holderTaskId, null);
  const edit = await call({ action: 'update_task', taskId: created.task.id, patch: { priority: 'P0', summary: 'cookie: omit-me' } });
  assert.equal(edit.task.priority, 'P0');
  assert.equal((await call({ action: 'update_task', taskId: local.id, patch: { credentials: 'omit-me' } })).status, 400);
  const result = await call();
  assert.equal(result.board.lastSyncedAt, edit.board.lastSyncedAt);
  assert.deepEqual(result.ledger.entries, [{ action: 'verified' }]);
  assert.doesNotMatch(JSON.stringify(result), /omit-me|private-machine/);
  assert.ok(records.has('cockpit/board.json') && records.has('cockpit/ledger.json'));
});

test('independent offline and cloud creations survive an ID collision and a lost sync response', async () => {
  const { call, bearer } = fixture();
  const { task } = await call({ action: 'create_task', title: '云端新任务' });
  const packet = push([local], { holderTaskId: local.id });
  const sync = await call(packet, bearer);
  assert.equal(sync.status, 200);
  assert.deepEqual(sync.board.tasks.map(t => [t.id, t.title]), [['T-002', local.title], ['T-001', task.title]]);
  assert.deepEqual(sync.mergedFromCloud, ['T-001']);
  assert.equal(sync.board.browserLock.holderTaskId, 'T-002');
  assert.deepEqual((await call(packet, bearer)).localIdChanges, sync.localIdChanges);
});

test('a failed projection write can be retried without losing a committed cloud decision', async () => {
  const { call, store } = fixture();
  await call(push([local]));
  const write = store.setJSON;
  store.setJSON = async (key, ...args) => {
    if (key === 'cockpit/board.json') throw new Error('fixture write interruption');
    return write(key, ...args);
  };
  assert.equal((await call({ action: 'decision', decision: 'approved', taskId: local.id })).status, 503);
  store.setJSON = write;
  assert.equal((await call()).board.tasks[0].decision, 'approved');
  assert.deepEqual((await call(push([local]))).mergedFromCloud, [local.id]);
});

test('concurrent stale writes cannot silently overwrite an approval', async () => {
  const { call } = fixture();
  await call(push([local]));
  const results = await Promise.all(['approved', 'rejected'].map(decision => call({ action: 'decision', decision, taskId: local.id, expectedRevision: 1 })));
  assert.deepEqual(results.map(r => r.status).sort(), [200, 409]);
});
