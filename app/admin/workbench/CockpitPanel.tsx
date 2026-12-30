"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import s from "./cockpit.module.css";

type Task = { id: string; title: string; channels: string[]; priority: string; status: string; summary: string;
  nextAction: string; approvalQuestion: string; decision: string | null; decisionNote: string; needsBrowser: boolean;
  detailNotes?: { title: string; text: string }[] };
type Board = { tasks: Task[]; revision: number; lastSyncedAt: string | null; browserLock: { holderTaskId: string | null } };
type LedgerRow = { ts?: string; domain?: string; channel?: string; action?: string; result?: string };
type Snapshot = { board: Board; ledger: { entries: LedgerRow[] } };
type RequestFn = <T,>(path: string, body?: object) => Promise<T>;
const path = "/api/workbench-cockpit";
const statuses: Record<string, string> = { needs_approval: "待拍板", ready: "待执行", running: "执行中", done: "已完成", paused: "已暂停", abandoned: "已废弃" };
const choices = { approved: "批准推进", rejected: "退回修改", abandoned: "暂停废弃" };
const tabs = ["待我拍板", "并行看板", "变更台账"] as const;
const errorText = (error: unknown) => error instanceof Error ? error.message : "请求失败，请重试。";

export default function CockpitPanel({ request }: { request: RequestFn }) {
  const [tab, setTab] = useState<typeof tabs[number]>("待我拍板");
  const [snapshot, setSnapshot] = useState<Snapshot>();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [notes, setNotes] = useState<Record<string, string>>({});
  const modal = useRef<HTMLDialogElement>(null);
  const reload = useCallback(async () => {
    const next = await request<Snapshot>(path);
    setSnapshot(current => current && current.board.revision > next.board.revision ? current : next);
  }, [request]);
  useEffect(() => {
    let active = true;
    void request<Snapshot>(path)
      .then(next => {
        if (!active) return;
        setSnapshot(current => current && current.board.revision > next.board.revision ? current : next);
      })
      .catch(e => {
        if (active) setMessage(errorText(e));
      });
    return () => { active = false; };
  }, [request]);

  async function save(body: object) {
    if (!snapshot || busy) return false;
    setBusy(true); setMessage("");
    try {
      const { board, task } = await request<{ board: Board; task: Task }>(path, { ...body, expectedRevision: snapshot.board.revision });
      setSnapshot({ ...snapshot, board });
      setMessage(task.id + " 已保存");
      setNotes(old => ({ ...old, [task.id]: "" }));
      return true;
    } catch (e) {
      setMessage(errorText(e));
      await reload().catch(() => {});
      return false;
    } finally { setBusy(false); }
  }
  async function create(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget, data = new FormData(form);
    const ok = await save({ ...Object.fromEntries(data), action: "create_task",
      channels: String(data.get("channels")).split(/[、，,]/).map(v => v.trim()).filter(Boolean),
      needsBrowser: data.has("needsBrowser") });
    if (ok) { form.reset(); modal.current?.close(); setTab("并行看板"); }
  }
  const board = snapshot?.board;
  const tasks = board?.tasks ?? [];
  function card(task: Task) {
    return <article className={s.card} key={task.id}>
      <div className={s.meta}><span>{task.id}</span><b>{task.priority}</b>{task.channels.map((c, i) => <span key={i}>{c}</span>)}
        <strong data-status={task.status}>{statuses[task.status]}</strong></div>
      <h3>{task.title}</h3><p>{task.summary}</p>
      {task.nextAction && <p><b>下一步　</b>{task.nextAction}</p>}
      {board?.browserLock.holderTaskId === task.id && <small>正在使用本机浏览器</small>}
      {task.detailNotes?.map((note, i) => <details key={i}><summary>{note.title}</summary><pre>{note.text}</pre></details>)}
      {task.approvalQuestion && <p className={s.question}>{task.approvalQuestion}</p>}
      {task.decision && <p><b>{choices[task.decision as keyof typeof choices]}</b>　{task.decisionNote}</p>}
      {!["done", "abandoned"].includes(task.status) && <div className={s.decision}>
        <label>批复备注<input maxLength={3000} value={notes[task.id] || ""} onChange={e => setNotes({ ...notes, [task.id]: e.target.value })}/></label>
        <div className={s.actions}>{Object.entries(choices).map(([decision, label]) =>
          <button type="button" disabled={busy} key={decision} data-choice={decision} onClick={() => void save({ action: "decision", taskId: task.id, decision, note: notes[task.id] || "" })}>{label}</button>)}</div>
      </div>}
    </article>;
  }
  const pending = tasks.filter(t => t.status === "needs_approval");
  return <section className={s.panel}>
    <header><div><small>云端决策面 · 本地主力机同步执行</small><h1>AI 作战总控台</h1>
      <p>最近同步　{board?.lastSyncedAt ? new Date(board.lastSyncedAt).toLocaleString("zh-CN", { hour12: false }) : board ? "尚未同步" : "读取中"}　·　版本 {board?.revision ?? "—"}</p></div>
      <div className={s.actions}><button disabled={busy} onClick={() => void reload().then(() => setMessage("已刷新")).catch(e => setMessage(errorText(e)))}>刷新</button>
      <button className={s.primary} disabled={!board || busy} onClick={() => modal.current?.showModal()}>+ 新建跨部门任务</button></div></header>
    <nav aria-label="总控台视图">{tabs.map(t => <button aria-pressed={tab === t} key={t} onClick={() => setTab(t)}>{t}{t === "待我拍板" && board ? " · " + pending.length : ""}</button>)}</nav>
    <div role="status">{message}</div>
    {board && tab === "待我拍板" && <div className={s.grid}>{pending.length ? pending.map(card) : <p>当前没有待拍板的任务。</p>}</div>}
    {board && tab === "并行看板" && (tasks.length ? Object.entries(statuses).map(([status, label]) => {
      const group = tasks.filter(t => t.status === status);
      return group.length ? <section key={status}><h2>{label} · {group.length}</h2><div className={s.grid}>{group.map(card)}</div></section> : null;
    }) : <p>看板暂无任务。</p>)}
    {snapshot && tab === "变更台账" && (snapshot.ledger.entries.length ? <ol className={s.ledger}>{[...snapshot.ledger.entries].reverse().map((row, i) =>
      <li key={i}><small>{row.ts}　{row.channel || row.domain}</small><h3>{row.action}</h3><p>{row.result}</p></li>)}</ol> : <p>暂无已同步的变更记录。</p>)}
    <dialog ref={modal} className={s.modal} aria-labelledby="cockpit-create-title"><form onSubmit={create}>
      <h2 id="cockpit-create-title">新建跨部门任务</h2>
      <label>任务名称<input name="title" maxLength={240} required autoFocus/></label>
      <label>渠道（多个用顿号分隔）<input name="channels" defaultValue="全渠道协同" required/></label>
      <label>优先级<select name="priority" defaultValue="P1"><option>P0</option><option>P1</option><option>P2</option></select></label>
      <label>摘要<textarea name="summary" maxLength={3000}/></label><label>下一步<input name="nextAction" maxLength={3000}/></label>
      <label>需要拍板的问题<input name="approvalQuestion" maxLength={3000}/></label>
      <label><input type="checkbox" name="needsBrowser"/> 需要本机浏览器</label>
      <div role="status">{message}</div><div className={s.actions}><button type="button" onClick={() => modal.current?.close()}>取消</button><button className={s.primary} disabled={busy}>创建任务</button></div>
    </form></dialog>
  </section>;
}
