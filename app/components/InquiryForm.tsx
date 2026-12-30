"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import OptionalInquiryDetails from "./OptionalInquiryDetails";
import { getInquiryAttribution, trackEvent } from "../lib/tracking";
import { parseQuickContact } from "../lib/quick-contact";
import InquiryAttachmentUploader from "./InquiryAttachmentUploader";
import ContactPreferenceFields, { EMPTY_CONTACT_PREFERENCES, type ContactPreferences } from "./ContactPreferenceFields";
import type { ProductFinderBrief } from "../lib/product-finder-brief";
import { colorZh } from "../data/products-zh";

type InquiryFormProps = {
  styleCode: string;
  styleLabel: string;
  context: "homepage" | "product" | "sourcing_review";
  variant?: "full" | "compact";
  locale?: "en" | "zh";
  initialBuyerType?: string;
  initialMarket?: string;
  initialRequirements?: string;
  finderBrief?: ProductFinderBrief | null;
  sourcingProgram?: string;
  selectedColour?: string;
};

type FormStatus = { kind: "idle" | "sending" | "success" | "error"; message: string };

export default function InquiryForm({
  styleCode,
  styleLabel,
  context,
  variant = "full",
  locale = "en",
  initialBuyerType = "Importer / wholesaler",
  initialMarket = "",
  initialRequirements = "",
  finderBrief = null,
  sourcingProgram = "",
  selectedColour = "",
}: InquiryFormProps) {
  const zh = locale === "zh";
  const compact = variant === "compact";
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [buyerType, setBuyerType] = useState(initialBuyerType);
  const [market, setMarket] = useState(initialMarket);
  const [quantity, setQuantity] = useState("");
  const [selectedRoute, setSelectedRoute] = useState<string>(compact ? "logo" : "");
  const orderRoutes = zh
    ? [
        { id: "sample", label: "2 双现货拿样", qty: "2 双现货试单（1–5 天发货）" },
        { id: "logo", label: "50–100 双 Logo 贴牌", qty: "50–100 双/款加 Logo 贴牌" },
        { id: "color", label: "300+ 双免底模换色", qty: "300+ 双/色现款换色 OEM" },
        { id: "fba", label: "FBA / 独立站大货", qty: "Amazon FBA / Shopify 备货报价" },
      ]
    : [
        { id: "sample", label: "2-Pair Sample", qty: "2 pairs ready-stock trial (1–5d dispatch)" },
        { id: "logo", label: "50–100 Logo OEM", qty: "50–100 pairs/style custom logo OEM" },
        { id: "color", label: "300+ Custom Color", qty: "300+ pairs/colour custom colorway" },
        { id: "fba", label: "FBA / Bulk Quote", qty: "Amazon FBA / Shopify bulk quote" },
      ];
  const [quickContact, setQuickContact] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [contactPreferences, setContactPreferences] = useState<ContactPreferences>(EMPTY_CONTACT_PREFERENCES);
  const [requirements, setRequirements] = useState(initialRequirements);
  const [website, setWebsite] = useState("");
  const [consent, setConsent] = useState(true);
  const [status, setStatus] = useState<FormStatus>({
    kind: "idle",
    message: zh
      ? "每份需求均由泉州厂方专人评估，24 小时内直接回复样品方案、起订量与 FOB 报价。"
      : "We review every brief personally and reply within 24 hours with sample options, MOQ and FOB quotation.",
  });
  const [accessDetails, setAccessDetails] = useState<{ reference: string; accessCode: string } | null>(null);
  const startedAt = useRef(0);
  const formStartedTracked = useRef(false);

  useEffect(() => {
    startedAt.current = Date.now() - 2200;
  }, []);

  function markStarted() {
    if (!startedAt.current) startedAt.current = Date.now() - 2200;
    if (formStartedTracked.current) return;
    formStartedTracked.current = true;
    trackEvent("form_start", { context, styleCode });
  }

  async function submitInquiry(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    let finalEmail = email.trim();
    let finalWhatsapp = whatsapp.trim();
    if (compact) {
      const parsed = parseQuickContact(quickContact);
      finalEmail = parsed.email;
      finalWhatsapp = parsed.whatsapp;
    }
    if (!finalEmail && !finalWhatsapp) {
      setStatus({
        kind: "error",
        message: zh
          ? "请留下邮箱或 WhatsApp 号码，方便泉州厂方 24 小时内回复。"
          : "Please enter an email address or WhatsApp number so our Quanzhou team can reply.",
      });
      return;
    }

    const activeRoute = orderRoutes.find(route => route.id === selectedRoute);
    const resolvedMarket = market.trim() || "To confirm";
    const resolvedName = name.trim() || (finalEmail ? finalEmail.split("@")[0].slice(0, 80) : "") || "B2B Buyer";
    const resolvedCompany = company.trim() || resolvedMarket;
    const resolvedQuantity = quantity.trim() || activeRoute?.qty || "To discuss";
    const submittedRequirements = [
      selectedColour ? `Requested colour: ${selectedColour}` : "",
      activeRoute ? `Selected route: ${activeRoute.label}` : "",
      requirements.trim(),
    ]
      .filter(Boolean)
      .join("\n");

    setStatus({ kind: "sending", message: zh ? "正在保存采购需求……" : "Sending your request…" });
    try {
      const submitContext = compact ? "quick_inquiry" : context;
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: resolvedName,
          company: resolvedCompany,
          buyerType,
          market: resolvedMarket,
          quantity: resolvedQuantity,
          email: finalEmail,
          whatsapp: finalWhatsapp,
          requirements: submittedRequirements,
          ...contactPreferences,
          website,
          consent,
          preferredResponseLanguage: contactPreferences.preferredResponseLanguage || locale,
          styleCode: styleCode || "CATALOG-2026",
          styleLabel: styleLabel || "Beiqiang Footwear Inquiry",
          context: submitContext,
          finderBrief,
          sourcingProgram: sourcingProgram || (compact ? "wide-toe-hero" : ""),
          projectPath: "base_style_adaptation",
          formStartedAt: startedAt.current || Date.now() - 3000,
          attribution: getInquiryAttribution(),
          page: window.location.pathname,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) {
        throw new Error(result.message || (zh ? "询盘暂时无法保存。" : "The request could not be saved."));
      }

      setAccessDetails({ reference: result.reference, accessCode: result.accessCode || "" });
      if (result.accessCode) {
        try {
          localStorage.setItem("beiqiang_last_inquiry_access", JSON.stringify({ reference: result.reference, accessCode: result.accessCode }));
        } catch { /* ignore */ }
      }
      setStatus({
        kind: "success",
        message: zh
          ? `需求已保存（编号：${result.reference}）。我们将在 24 小时内直接回复。`
          : `Request saved (Ref: ${result.reference}). Our Quanzhou team will reply within 24 hours.`,
      });
      if (compact) trackEvent("quick_quote_submit", { context: "homepage_fast_quote", styleCode, reference: result.reference });
      trackEvent("form_submit", { context: submitContext, styleCode, reference: result.reference });
    } catch (error) {
      setStatus({
        kind: "error",
        message: error instanceof Error ? error.message : (zh ? "询盘暂时无法保存，请改用 WhatsApp 或邮件。" : "The request could not be saved. Please use WhatsApp or email."),
      });
    }
  }

  if (compact) {
    return (
      <form
        className="inquiry-form inquiry-form-compact"
        aria-label={zh ? "10 秒快速工厂询价" : "10-second fast factory quote"}
        onSubmit={submitInquiry}
        onFocus={markStarted}
      >
        <div className="form-full inquiry-route-selector" role="group" aria-label={zh ? "选择合作阶梯" : "Select order route"}>
          <span className="inquiry-route-label">{zh ? "1. 选择合作方式" : "1. Order route"}</span>
          <div className="inquiry-route-buttons">
            {orderRoutes.map(route => (
              <button
                key={route.id}
                type="button"
                className={selectedRoute === route.id ? "is-active" : ""}
                aria-pressed={selectedRoute === route.id}
                onClick={() => {
                  markStarted();
                  setSelectedRoute(route.id);
                  setQuantity(route.qty);
                }}
              >
                {route.label}
              </button>
            ))}
          </div>
        </div>
        <label className="form-full">
          {zh ? "2. 邮箱或 WhatsApp *" : "2. Email or WhatsApp *"}
          <input
            type="text"
            required
            autoComplete="email"
            maxLength={180}
            value={quickContact}
            onChange={event => setQuickContact(event.target.value)}
            placeholder={zh ? "name@company.com 或 +86 / +1 WhatsApp" : "name@company.com or +1 ... WhatsApp"}
          />
        </label>
        <label className="form-full">
          {zh ? "3. 目标款号、数量或简短需求（选填）" : "3. Styles, quantity or logo note (optional)"}
          <textarea
            rows={2}
            maxLength={1200}
            value={requirements}
            onChange={event => setRequirements(event.target.value)}
            placeholder={zh ? "例如：BQ002 / BQ-OX01，2 双拿样或 100 双加鞋垫 Logo" : "e.g. BQ002 / BQ-OX01, 2-pair sample or 100 pairs insole logo"}
          />
        </label>
        <label className="form-full">
          {zh ? "4. 目标国家或国内货代仓（选填）" : "4. Target country or China forwarder (optional)"}
          <input
            maxLength={120}
            value={market}
            onChange={event => setMarket(event.target.value)}
            placeholder={zh ? "例如：美国 Amazon FBA / 德国 / 送指定国内货代仓" : "e.g. USA Amazon FBA, UK, or China forwarder warehouse"}
          />
        </label>
        <label className="form-honeypot" aria-hidden="true">
          Website
          <input tabIndex={-1} autoComplete="off" value={website} onChange={event => setWebsite(event.target.value)} />
        </label>
        <label className="form-consent">
          <input type="checkbox" checked={consent} onChange={event => setConsent(event.target.checked)} required />
          <span>{zh ? "同意贝强联系我回复样品与 FOB 报价。" : "Beiqiang may reply to me with sample options and FOB pricing."}</span>
        </label>
        <button className="button btn-primary form-button" type="submit" disabled={status.kind === "sending" || status.kind === "success"}>
          {status.kind === "sending"
            ? (zh ? "正在发送……" : "Sending…")
            : status.kind === "success"
              ? (zh ? "已提交" : "Request saved")
              : (zh ? "获取 24 小时厂方报价" : "Get Factory Quote (≤24h)")}
        </button>
        <p className={`form-note form-note-${status.kind}`} aria-live="polite">{status.message}</p>
        {status.kind === "success" && accessDetails?.accessCode && (
          <Link className="inquiry-status-link" href={zh ? "/zh/inquiry-status/" : "/inquiry-status/"}>
            {zh ? "查看项目进度 →" : "Check this request status →"}
          </Link>
        )}
      </form>
    );
  }

  return (
    <form className="inquiry-form" aria-label={zh ? `${styleCode}样品和报价需求` : `${styleCode} sample and quotation request`} onSubmit={submitInquiry} onFocus={markStarted}>
      {selectedColour && (
        <p className="form-full selected-colour-summary" role="status">
          {zh ? "本次咨询配色" : "Colour in this enquiry"}：<strong>{zh ? colorZh(selectedColour) : selectedColour}</strong>
        </p>
      )}
      <div className="form-full inquiry-route-selector" role="group" aria-label={zh ? "快速选择合作起点" : "Quick order route"}>
        <span className="inquiry-route-label">{zh ? "选择合作方式" : "Select order route"}</span>
        <div className="inquiry-route-buttons">
          {orderRoutes.map(route => (
            <button
              key={route.id}
              type="button"
              className={selectedRoute === route.id ? "is-active" : ""}
              aria-pressed={selectedRoute === route.id}
              onClick={() => {
                markStarted();
                setSelectedRoute(route.id);
                setQuantity(route.qty);
              }}
            >
              {route.label}
            </button>
          ))}
        </div>
      </div>
      <p className="form-instructions">
        {zh
          ? "只需填写邮箱或 WhatsApp 即可快速提交；姓名、公司与预计数量选填，方便更精准核价。"
          : "Just add your email or WhatsApp to send — name, company and quantity are optional if you want a quick ballpark quote first."}
      </p>
      <label>
        Email
        <input type="email" value={email} onChange={event => setEmail(event.target.value)} autoComplete="email" maxLength={180} placeholder="name@company.com" />
      </label>
      <label>
        WhatsApp
        <input value={whatsapp} onChange={event => setWhatsapp(event.target.value)} autoComplete="tel" maxLength={80} placeholder="Country code + number" />
      </label>
      <label>
        {zh ? "目标国家或国内货代仓（选填）" : "Target country / forwarder (optional)"}
        <input value={market} onChange={event => setMarket(event.target.value)} maxLength={120} placeholder={zh ? "国家 / Amazon FBA / 货代仓" : "USA, EU, or China forwarder"} />
      </label>
      <label>
        {zh ? "预计数量（选填）" : "Estimated quantity (optional)"}
        <input value={quantity} onChange={event => setQuantity(event.target.value)} maxLength={80} placeholder={zh ? "例如 2 双拿样 / 100 双贴牌" : "e.g. 2-pair sample, 100 pairs logo OEM"} />
      </label>
      <label className="form-full">
        {zh ? "尺码、配色或加标说明（选填）" : "Sizes, colours or branding notes (optional)"}
        <textarea
          value={requirements}
          onChange={event => setRequirements(event.target.value)}
          maxLength={2000}
          placeholder={zh ? "尺码配比、Logo 位置、胶袋装或盒装要求……" : "EU sizes, logo spot (insole/heel/tongue), 25-pair OPP polybag or boxed…"}
          rows={3}
        />
      </label>
      <OptionalInquiryDetails title={zh ? "补充姓名、公司与联系偏好（选填）" : "Add name, company or contact preferences (optional)"}>
        <label>
          {zh ? "联系人姓名" : "Contact name"}
          <input value={name} onChange={event => setName(event.target.value)} autoComplete="name" maxLength={100} placeholder={zh ? "您的姓名" : "Your name"} />
        </label>
        <label>
          {zh ? "公司 / 品牌名称" : "Company / brand"}
          <input value={company} onChange={event => setCompany(event.target.value)} autoComplete="organization" maxLength={160} placeholder={zh ? "公司或品牌名称" : "Your company or brand"} />
        </label>
        <label>
          {zh ? "买家类型" : "Buyer type"}
          <select value={buyerType} onChange={event => setBuyerType(event.target.value)}>
            <option value="Importer / wholesaler">{zh ? "进口商 / 批发商" : "Importer / wholesaler"}</option>
            <option value="Amazon / TikTok seller">{zh ? "Amazon / Shopify / TikTok 卖家" : "Amazon / TikTok seller"}</option>
            <option value="Brand / private label">{zh ? "品牌客户" : "Brand / private label"}</option>
            <option value="Sourcing agent">{zh ? "采购代理" : "Sourcing agent"}</option>
          </select>
        </label>
        <ContactPreferenceFields locale={locale} value={contactPreferences} onChange={setContactPreferences} />
      </OptionalInquiryDetails>
      <label className="form-honeypot" aria-hidden="true">
        Website
        <input tabIndex={-1} autoComplete="off" value={website} onChange={event => setWebsite(event.target.value)} />
      </label>
      <label className="form-consent">
        <input type="checkbox" checked={consent} onChange={event => setConsent(event.target.checked)} required />
        <span>{zh ? "我同意贝强使用以上信息联系我并回复本次采购需求。" : "I agree that Beiqiang may use these details to respond to this sourcing request."}</span>
      </label>
      <button className="button btn-primary form-button" type="submit" disabled={status.kind === "sending" || status.kind === "success"}>
        {status.kind === "sending" ? (zh ? "正在保存……" : "Saving request…") : status.kind === "success" ? (zh ? "需求已保存" : "Request saved") : (zh ? "提交样品 / 报价需求" : "Submit Sample / Quote Request")}
      </button>
      <p className={`form-note form-note-${status.kind}`} aria-live="polite">{status.message}</p>
      {status.kind === "success" && accessDetails?.accessCode && (
        <>
          <Link className="inquiry-status-link" href={zh ? "/zh/inquiry-status/" : "/inquiry-status/"}>
            {zh ? "查看项目进度 →" : "Check this request status →"}
          </Link>
          <InquiryAttachmentUploader reference={accessDetails.reference} accessCode={accessDetails.accessCode} locale={locale} />
        </>
      )}
    </form>
  );
}
