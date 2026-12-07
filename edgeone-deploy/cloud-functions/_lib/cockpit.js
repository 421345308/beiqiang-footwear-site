import { ApiError } from './workbench.js';

const statuses = ['needs_approval', 'ready', 'running', 'paused', 'abandoned', 'done'];
const decisions = ['approved', 'rejected', 'abandoned'];
const editable = ['title', 'channels', 'priority', 'needsBrowser', 'owner', 'summary', 'nextAction', 'approvalQuestion', 'decisionNote', 'status'];
const decisionFields = ['status', 'decision', 'decisionNote'];
const idPattern = /^T-\d{3,9}$/;
const clearLock = () => ({ holderTaskId: null, holderChannel: null, holderOrigin: null });
export const emptyBoard = () => ({ schemaVersion: 1, updatedAt: null, lastSyncedAt: null, revision: 0, browserLock: clearLock(), tasks: [] });
export function check(condition, message = '看板字段无效。', status = 400) {
  if (!condition) throw new ApiError(status, message);
}
const record = value => value && typeof value === 'object' && !Array.isArray(value);
function clean(value, max = 3000) {
  check(typeof value === 'string' && value.length <= max);
  const redacted = value.replace(/-----BEGIN [^-\r\n]+-----[\s\S]*?(?:-----END [^-\r\n]+-----|$)/g, '〔已隐去密钥〕')
    .replace(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi, '〔邮箱已隐去〕')
    .replace(/\b[\w+/=-]{32,}\b/g, '〔标识已隐去〕');
  return redacted.trim().split(/\r?\n/).map(line => {
    if (/(?:\.local\b|-----BEGIN .*PRIVATE KEY|(?:bearer|basic)\s+\S+|(?:cookie|password|passwd|csrf|secret|token|api[_ -]?key|credential|密钥|密码|收货地址|联系人|买家姓名|客户姓名|联系电话|电话|手机号|address|phone|buyer[_ ]?name|customer[_ ]?name)\s*["'\x60]*\s*[:：=是]|[A-Z]:[\\/]|[\w.+-]+@[\w.-]+\.[a-z]{2,}|https?:\/\/|\b(?:sk-|ghp_|AKIA)[\w-]{12,}|(?:\+?\d[\s()-]*){10,})/i.test(line)) return '〔已隐去敏感内容〕';
    return line;
  }).join('\n');
}
function stamp(value) {
  check(typeof value === 'string' && /^\d{4}-\d\d-\d\dT.*(?:Z|[+-]\d\d:\d\d)$/.test(value) && Number.isFinite(Date.parse(value)));
  return new Date(value).toISOString();
}
function fields(input, keys) {
  check(record(input));
  const result = {};
  for (const k of keys.filter(k => Object.hasOwn(input, k))) {
    const v = input[k];
    if (k === 'channels') {
      check(Array.isArray(v) && v.length > 0 && v.length <= 16);
      result.channels = v.map(x => clean(x, 80));
      check(result.channels.every(Boolean));
    } else if (k === 'needsBrowser') {
      check(typeof v === 'boolean'); result[k] = v;
    } else if (k === 'status' || k === 'priority' || k === 'decision') {
      const allowed = k === 'status' ? statuses : k === 'priority' ? ['P0', 'P1', 'P2'] : [null, ...decisions];
      check(allowed.includes(v)); result[k] = v;
    } else result[k] = clean(v, k === 'title' ? 240 : 3000);
  }
  if ('title' in result) check(result.title, '请填写任务名称。');
  return result;
}
function baseTask(input) {
  const data = fields(input, editable);
  check(data.title, '请填写任务名称。');
  return { priority: 'P1', needsBrowser: false, channels: ['全渠道协同'], summary: '', nextAction: '', approvalQuestion: '',
    owner: '', decision: null, decisionNote: '', status: data.approvalQuestion ? 'needs_approval' : 'ready', ...data };
}
function incomingTask(input) {
  check(record(input) && idPattern.test(input.id));
  const notes = input.detailNotes ?? [];
  check(Array.isArray(notes) && notes.length <= 8);
  return { ...baseTask(input), ...fields(input, ['decision']), id: input.id, createdAt: stamp(input.createdAt), updatedAt: stamp(input.updatedAt),
    detailNotes: notes.map(note => { check(record(note)); return { title: clean(note.title, 200), text: clean(note.text, 6000) }; }) };
}
function releaseTerminalLock(board) {
  const task = board.tasks.find(t => t.id === board.browserLock.holderTaskId);
  if (!task || ['paused', 'done', 'abandoned'].includes(task.status)) Object.assign(board.browserLock, clearLock());
}
export function mutateTask(board, body, now) {
  let task;
  if (body.action === 'create_task') {
    check(board.tasks.length < 500, '看板任务过多。');
    const next = Math.max(0, ...board.tasks.map(t => Number(t.id.slice(2)))) + 1;
    task = { ...baseTask(body), id: 'T-' + String(next).padStart(3, '0'), cloudCreated: true, detailNotes: [], createdAt: now, updatedAt: now };
    board.tasks.push(task);
  } else {
    task = board.tasks.find(t => t.id === body.taskId);
    check(task, '任务不存在。', 404);
    let patch;
    if (body.action === 'decision') {
      check(decisions.includes(body.decision), '审批结果无效。');
      let status = task.status;
      if (body.decision === 'abandoned') status = 'abandoned';
      if (body.decision === 'rejected') status = 'needs_approval';
      if (body.decision === 'approved' && status === 'needs_approval') status = 'ready';
      patch = { status, decision: body.decision, decisionNote: clean(body.note ?? '') };
    } else {
      check(body.action === 'update_task' && record(body.patch) && Object.keys(body.patch).every(k => editable.includes(k)));
      patch = fields(body.patch, editable);
      check(Object.keys(patch).length);
    }
    Object.assign(task, patch, { updatedAt: now, cloudFields: [...new Set([...(task.cloudFields || []), ...Object.keys(patch)])] });
  }
  releaseTerminalLock(board);
  return task;
}
export function mergePush(board, body) {
  const local = body.board;
  check(body.mergeMode === 'prefer_newer_decisions' && local?.schemaVersion === 1 && Array.isArray(local.tasks) && local.tasks.length <= 500);
  const incoming = local.tasks.map(incomingTask);
  const remoteById = new Map(board.tasks.map(task => [task.id, task]));
  const reserved = new Set([...remoteById.keys(), ...incoming.map(t => t.id)]);
  const localIdChanges = [];
  check(new Set(incoming.map(t => t.id)).size === incoming.length, '本地任务编号重复。');
  let nextId = Math.max(0, ...Array.from(reserved, id => Number(id.slice(2)))) + 1;
  for (const task of incoming) {
    const previous = remoteById.get(task.id);
    if (!previous || previous.createdAt === task.createdAt) continue;
    check(previous.cloudCreated, '任务编号对应的创建时间不一致，请核对 ' + task.id, 409);
    // Independent offline creates can both receive T-NNN. Reuse the same mapping
    // if the previous response was lost before the local atomic replacement.
    const alias = board.tasks.find(t => t.localAlias === task.id && t.createdAt === task.createdAt);
    const id = alias?.id || 'T-' + String(nextId++).padStart(3, '0');
    localIdChanges.push({ from: task.id, to: id, createdAt: task.createdAt });
    task.localAlias = task.id;
    task.id = id;
  }
  const byId = new Map(incoming.map(t => [t.id, t]));
  check(byId.size === incoming.length, '本地任务编号重复。');
  const mergedFromCloud = [];
  for (const remote of board.tasks) {
    const task = byId.get(remote.id);
    if (!task) {
      if (remote.cloudCreated) { incoming.push(remote); mergedFromCloud.push(remote.id); }
      continue;
    }
    check(task.createdAt === remote.createdAt, '两端任务编号冲突，请核对 ' + task.id, 409);
    if (remote.cloudCreated) task.cloudCreated = true;
    if (remote.localAlias) task.localAlias = remote.localAlias;
    const keys = remote.cloudFields || (remote.decision ? decisionFields : []);
    if (keys.length && Date.parse(remote.updatedAt) > Date.parse(task.updatedAt)) {
      for (const k of keys) task[k] = remote[k];
      Object.assign(task, { updatedAt: remote.updatedAt, cloudFields: keys });
      mergedFromCloud.push(task.id);
    }
  }
  const lock = local.browserLock ?? {};
  const holder = localIdChanges.find(change => change.from === lock.holderTaskId)?.to || lock.holderTaskId;
  check(record(lock) && (!holder || byId.has(holder)));
  board.browserLock = { ...clearLock(), holderTaskId: holder || null, holderChannel: lock.holderChannel ? clean(lock.holderChannel, 80) : null };
  if (lock.note) board.browserLock.note = clean(lock.note);
  board.tasks = incoming;
  releaseTerminalLock(board);
  return { mergedFromCloud, localIdChanges };
}
export function ledgerEntries(ledger) {
  const rows = Array.isArray(ledger) ? ledger : ledger?.entries;
  check(Array.isArray(rows), '台账格式无效。');
  return rows.slice(-40).map(row => {
    check(record(row));
    return Object.fromEntries(['ts', 'channel', 'domain', 'action', 'result'].filter(k => typeof row[k] === 'string').map(k => [k, clean(row[k])]));
  });
}
