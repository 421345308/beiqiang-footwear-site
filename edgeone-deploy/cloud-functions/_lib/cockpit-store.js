import { getJSON, putJSON } from './workbench.js';
import { emptyBoard } from './cockpit.js';

const BOARD = 'cockpit/board.json';
const LEDGER = 'cockpit/ledger.json';
const slot = revision => 'cockpit/revisions/' + revision + '.json';

// The Blob SDK offers create-if-absent but no compare-and-swap or multi-key
// transaction. One conditional insert commits the whole revision. Fixed keys
// are its projections. A crash between writes can be recovered by any reader.
export async function readCockpit(store) {
  const board = await getJSON(store, BOARD) || emptyBoard();
  let revision = board.revision;
  let snapshot = revision ? await getJSON(store, slot(revision)) : null;
  for (;;) {
    const next = await getJSON(store, slot(revision + 1));
    if (!next) break;
    snapshot = next;
    revision++;
  }
  if (snapshot?.board) return snapshot;
  return { board, ledger: await getJSON(store, LEDGER) || { updatedAt: null, entries: [] } };
}

export async function commitCockpit(store, board, ledger) {
  const revision = board.revision;
  await putJSON(store, slot(revision), { board, ledger }, true);
  // Concurrent finishers and retried requests can repair a lagging projection.
  let current = { board, ledger };
  for (;;) {
    await putJSON(store, LEDGER, current.ledger);
    await putJSON(store, BOARD, current.board);
    const next = await getJSON(store, slot(current.board.revision + 1));
    if (!next) break;
    current = next.board ? next : await readCockpit(store);
  }
  // Retain the reservation to reject stale writers, without retaining old cards.
  if (revision > 1) await putJSON(store, slot(revision - 1), { supersededBy: revision });
}
