"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { versionedCatalogueUrl } from "../lib/catalog-downloads";
import { getInquiryAttribution, trackEvent } from "../lib/tracking";
import { parseQuickContact } from "../lib/quick-contact";
import ContactPreferenceFields, { EMPTY_CONTACT_PREFERENCES, type ContactPreferences } from "./ContactPreferenceFields";
import OptionalInquiryDetails from "./OptionalInquiryDetails";

const DOWNLOAD_PATH = versionedCatalogueUrl("/downloads/beiqiang-footwear-line-sheet-zh-2026.pdf");
type FormStatus = { kind: "idle" | "sending" | "success" | "error"; message: string };

export default function ChineseLineSheetLeadForm() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [buyerType, setBuyerType] = useState("Amazon / TikTok seller");
  const [market, setMarket] = useState("");
  const [direction, setDirection] = useState("宽鞋头舒适步行鞋");
  const [quantity, setQuantity] = useState("");
  const [contact, setContact] = useState("");
  const [notes, setNotes] = useState("");
  const [website, setWebsite] = useState("");
  const [contactPreferences, setContactPreferences] = useState<ContactPreferences>(EMPTY_CONTACT_PREFERENCES);
  const [consent, setConsent] = useState(true);
  const [status, setStatus] = useState<FormStatus>({
    kind: "idle",
    message: "提交后即可直接下载目录，泉州厂方 24 小时内回复现货色码与 FOB 阶梯价。",
  });
  const [access, setAccess] = useState<{ reference: string; accessCode: string } | null>(null);
  const startedAt = useRef(0);
  const startedTracked = useRef(false);

  useEffect(() => { startedAt.current = Date.now() - 2200; }, []);

  function markStarted() {
    if (!startedAt.current) startedAt.current = Date.now() - 2200;
    if (!startedTracked.current) {
      startedTracked.current = true;
      trackEvent("line_sheet_form_start", { context: "line_sheet_zh" });
    }
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const { email, whatsapp } = parseQuickContact(contact);
    if (!email && !whatsapp) {
      setStatus({ kind: "error", message: "请留下邮箱或 WhatsApp，方便我们回复报价。" });
      return;
    }
    setStatus({ kind: "sending", message: "正在保存选款需求……" });
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim() || (email ? email.split("@")[0].slice(0, 80) : "") || "跨境选款买家",
          company: company.trim() || market.trim() || "To confirm",
          buyerType,
          market: market.trim() || "To confirm",
          quantity: quantity.trim() || "To discuss",
          email,
          whatsapp,
          website,
          consent,
          ...contactPreferences,
          preferredResponseLanguage: contactPreferences.preferredResponseLanguage || "zh",
          styleCode: "CATALOG-2026",
          styleLabel: "贝强鞋类批发产品册",
          context: "line_sheet",
          projectPath: "base_style_adaptation",
          requirements: `产品方向：${direction}。${notes || "买家希望获得现款 FOB 阶梯价与选款建议。"}`,
          formStartedAt: startedAt.current || Date.now() - 3000,
          attribution: getInquiryAttribution(),
          page: window.location.pathname,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) throw new Error(result.message || "产品目录需求未能保存。");
      const details = { reference: result.reference, accessCode: result.accessCode || "" };
      setAccess(details);
      if (details.accessCode) {
        try { localStorage.setItem("beiqiang_last_inquiry_access", JSON.stringify(details)); } catch { /* ignore */ }
      }
      setStatus({ kind: "success", message: `需求已保存（编号：${details.reference}）。可立即点击下方下载 PDF 目录。` });
      trackEvent("line_sheet_request", { context: "line_sheet_zh", reference: details.reference });
    } catch (error) {
      setStatus({ kind: "error", message: error instanceof Error ? error.message : "产品目录需求未能保存。" });
    }
  }

  return (
    <form className="line-sheet-form" onSubmit={submit} onFocus={markStarted} aria-label="提交鞋类选款咨询">
      <div className="line-sheet-form-heading">
        <p className="eyebrow">工厂选款目录与 FOB 阶梯价</p>
        <h2>获取产品册与 24 小时直报价。</h2>
        <p>只需 15 秒：提交后立即可下载中文目录，并获取 2 双试单 / 50–100 双贴牌报价。</p>
      </div>
      <div className="line-sheet-form-grid">
        <label className="form-full">
          邮箱或 WhatsApp *
          <input
            type="text"
            required
            value={contact}
            onChange={event => setContact(event.target.value)}
            autoComplete="email"
            maxLength={180}
            placeholder="邮箱或带区号的 WhatsApp 号码"
          />
        </label>
        <label>
          核心品类方向
          <select value={direction} onChange={event => setDirection(event.target.value)}>
            <option>宽鞋头舒适步行鞋</option>
            <option>飞织一脚蹬（50–100 双贴牌）</option>
            <option>商务飞织牛津 / 防泼水工作鞋</option>
            <option>欧美大码鞋（EU 46–48）</option>
            <option>冬季加绒 6E 宽楦</option>
            <option>Amazon FBA / Shopify 独立站选品</option>
          </select>
        </label>
        <label>
          目标市场或国内货代仓（选填）
          <input value={market} onChange={event => setMarket(event.target.value)} maxLength={120} placeholder="例如：欧美独立站 / 美国 FBA" />
        </label>
        <OptionalInquiryDetails title="补充联系人、公司、预计数量与说明（选填）">
          <label>联系人<input value={name} onChange={event => setName(event.target.value)} autoComplete="name" maxLength={100} placeholder="您的姓名" /></label>
          <label>公司 / 品牌<input value={company} onChange={event => setCompany(event.target.value)} autoComplete="organization" maxLength={160} placeholder="公司或品牌名称" /></label>
          <label>
            买家类型
            <select value={buyerType} onChange={event => setBuyerType(event.target.value)}>
              <option value="Amazon / TikTok seller">Amazon / Shopify / TikTok 卖家</option>
              <option value="Importer / wholesaler">进口商 / 批发商</option>
              <option value="Brand / private label">自有品牌客户</option>
              <option value="Sourcing agent">外贸代理</option>
            </select>
          </label>
          <label>预计数量<input value={quantity} onChange={event => setQuantity(event.target.value)} maxLength={80} placeholder="例如：2 双拿样 / 100 双贴牌 / 300 双换色" /></label>
          <ContactPreferenceFields locale="zh" value={contactPreferences} onChange={setContactPreferences} />
          <label className="form-full">采购说明<textarea value={notes} onChange={event => setNotes(event.target.value)} maxLength={1200} rows={3} placeholder="意向款号、尺码、配色或 Logo 要求" /></label>
        </OptionalInquiryDetails>
        <label className="form-honeypot" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={website} onChange={event => setWebsite(event.target.value)} /></label>
        <label className="form-consent">
          <input type="checkbox" checked={consent} onChange={event => setConsent(event.target.checked)} required />
          <span>我同意贝强使用以上资料回复产品目录与 FOB 报价。</span>
        </label>
      </div>
      <button className="button btn-primary" type="submit" disabled={status.kind === "sending" || status.kind === "success"}>
        {status.kind === "sending" ? "正在保存……" : status.kind === "success" ? "已解锁 — 点击下方下载" : "获取产品册与报价"}
      </button>
      <p className={`form-note form-note-${status.kind}`} aria-live="polite">{status.message}</p>
      {status.kind === "success" && access ? (
        <div className="line-sheet-download">
          <a className="button button-light" href={DOWNLOAD_PATH} download onClick={() => trackEvent("line_sheet_download", { context: "line_sheet_zh", reference: access.reference, linkType: "pdf_zh" })}>
            下载中文 PDF 产品目录 ↓
          </a>
          <p><strong>私密查询码：</strong>{access.accessCode || "将另行发送"}</p>
          <Link href="/zh/inquiry-status/">查询后续进度 →</Link>
        </div>
      ) : null}
    </form>
  );
}
