import { businessHandlers } from '../_lib/business-storage.js';
import { wrapUnifiedHandler } from '../_lib/unified-origin-proxy.js';
import { dependencies, settings, requireSession, sameOrigin, safeEqual, storeFor, reply, handleError, payload } from '../_lib/workbench.js';
import { check, ledgerEntries, mergePush, mutateTask } from '../_lib/cockpit.js';

import { readCockpit, commitCockpit } from '../_lib/cockpit-store.js';

export function createCockpitHandlers(options = {}) {
  if (!options.businessContext) {
    const owner = businessHandlers(options, createCockpitHandlers);
    const runner = businessHandlers(options, createCockpitHandlers, 'runner');
    return Object.fromEntries(Object.keys(owner).map(method => [method, context =>
      (context.request.headers.has('authorization') ? runner : owner)[method](context)]));
  }
  const deps = dependencies(options);
  async function handle({ request, env = {} }, write) {
    try {
      const store = storeFor(deps), config = settings(env), date = deps.nowImpl();
      const machine = request.headers.has('authorization');
      if (machine) {
        const secret = env.WORKBENCH_RUNNER_SECRET;
        check(typeof secret === 'string' && Buffer.byteLength(secret) >= 32 && safeEqual(request.headers.get('authorization'), 'Bearer ' + secret), '同步身份无效。', 401);
        if (write) {
          if (request.headers.has('origin') || request.headers.has('sec-fetch-site')) sameOrigin(request, config);
          check(request.headers.get('content-type')?.split(';')[0] === 'application/json', '请使用 JSON。', 415);
        }
      } else {
        await requireSession(request, config, store, date, write);
        if (write) sameOrigin(request, config);
      }
      if (!write) return reply(200, await readCockpit(store));
      const body = await payload(request, 2 * 1024 * 1024);
      check(!machine || body.action === 'sync_push', '同步凭证仅可同步看板。', 403);
      const snapshot = await readCockpit(store);
      const { board } = snapshot;
      check(body.expectedRevision === undefined || body.expectedRevision === board.revision, '看板版本已变化，请刷新后重新核对。', 409);
      const now = new Date(Math.max(date.getTime(), (Date.parse(board.updatedAt) || 0) + 1)).toISOString();
      let result;
      if (body.action === 'sync_push') {
        const entries = ledgerEntries(body.ledger);
        result = mergePush(board, body);
        snapshot.ledger = { updatedAt: now, entries };
        board.lastSyncedAt = now;
      } else {
        check(['create_task', 'decision', 'update_task'].includes(body.action), '未知操作。');
        result = { task: mutateTask(board, body, now) };
      }
      board.revision++;
      board.updatedAt = now;
      await commitCockpit(store, board, snapshot.ledger);
      return reply(body.action === 'create_task' ? 201 : 200, { board, ...result });
    } catch (error) {
      if (options.transactional) throw error;
      return handleError(error);
    }
  }
  return { onRequestGet: context => handle(context, false), onRequestPost: context => handle(context, true) };
}
const handlers = createCockpitHandlers();
export const onRequestGet = wrapUnifiedHandler(handlers.onRequestGet);
export const onRequestPost = wrapUnifiedHandler(handlers.onRequestPost);
