/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { importTierQuote, orderTierLabel } from "../../lib/product-order-tier";
import { isWholesaleSlug } from "../../lib/public-locales";
import { inquiryQuantity } from "../../lib/quote-quantities";
import { parseQuickContact } from "../../lib/quick-contact";
import OptionalInquiryDetails from "../../components/OptionalInquiryDetails";
import InquiryAttachmentUploader from "../../components/InquiryAttachmentUploader";
import ContactPreferenceFields, {
  EMPTY_CONTACT_PREFERENCES,
  type ContactPreferences,
} from "../../components/ContactPreferenceFields";
import AdaptationBriefFields, { EMPTY_ADAPTATION_BRIEF, type AdaptationBrief } from "../../components/AdaptationBriefFields";
import CommercialStartingPoints from "../../components/CommercialStartingPoints";
import QuoteListShare from "../../components/QuoteListShare";
import { factZh, productNameZh } from "../../data/products-zh";
import { products } from "../../data/products";
import { getInquiryAttribution, trackEvent } from "../../lib/tracking";
import {
  readQuoteList,
  saveQuoteList,
  quoteProductHref,
  quoteProductSizeNote,
  quoteUsesOriginalSizeLabels,
  type QuoteLine,
} from "../../lib/quote-list";
import { readPrivateLabelConcept } from "../../lib/private-label-concept";
import { buyerTypeFromFinder, clearProductFinderBrief, finderBriefLabels, readProductFinderBrief, salesChannelFromFinder, type ProductFinderBrief } from "../../lib/product-finder-brief";
import { clearQuoteRequestDraft, readQuoteRequestDraft, saveQuoteRequestDraft, type QuoteRequestDraft } from "../../lib/quote-request-draft";
import { mergeSharedQuoteList, parseSharedQuoteCodes, parseSharedQuoteSelection } from "../../lib/quote-list-share";
import { sharedImportMessage } from "../../lib/quote-share-copy";
import ResourceInquiryContext from "../../components/ResourceInquiryContext";
import { buyerResources } from "../../data/resources";
import { chineseBuyerResources } from "../../data/resources-zh";
import { findInquiryResource, resourceFromProgram } from "../../lib/resource-inquiry";

type Status = {
  kind: "idle" | "sending" | "success" | "error";
  message: string;
};

const QUICK_ROUTES_ZH = [
  { id: "sample", label: "2 双现货试单", qty: "2 双现货拿样（1–5 天发货）" },
  { id: "logo", label: "50–100 双 Logo 贴牌", qty: "50–100 双/款加 Logo 轻定制" },
  { id: "color", label: "300+ 双免底模换色", qty: "300+ 双/色现款换色 OEM" },
  { id: "fba", label: "Amazon FBA / 独立站专供", qty: "Amazon FBA / Shopify 备货（25 双胶袋装）" },
] as const;

export default function ChineseQuoteRequestBuilder() {
  const [lines, setLines] = useState<QuoteLine[]>([]);
  const [contact, setContact] = useState("");
  const [selectedRoute, setSelectedRoute] = useState<string>("logo");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [buyerType, setBuyerType] = useState("Amazon / TikTok seller");
  const [market, setMarket] = useState("");
  const [channel, setChannel] = useState("");
  const [contactPreferences, setContactPreferences] = useState<ContactPreferences>(EMPTY_CONTACT_PREFERENCES);
  const [projectPath, setProjectPath] = useState("base_style_adaptation");
  const [sampleQuantity, setSampleQuantity] = useState("");
  const [bulkQuantity, setBulkQuantity] = useState("");
  const [buyerTargetCost, setBuyerTargetCost] = useState("");
  const [preferredTradeTerm, setPreferredTradeTerm] = useState("not_sure");
  const [deliveryDestination, setDeliveryDestination] = useState("");
  const [deliveryTiming, setDeliveryTiming] = useState("");
  const [existingSole, setExistingSole] = useState("Unsure / discuss first");
  const [changesRequired, setChangesRequired] = useState("");
  const [targetValues, setTargetValues] = useState("");
  const [ndaRequired, setNdaRequired] = useState("No");
  const [requirements, setRequirements] = useState("");
  const [adaptationBrief, setAdaptationBrief] = useState<AdaptationBrief>(EMPTY_ADAPTATION_BRIEF);
  const [sourcingProgram, setSourcingProgram] = useState("");
  const [finderBrief, setFinderBrief] = useState<ProductFinderBrief | null>(null);
  const [website, setWebsite] = useState("");
  const [consent, setConsent] = useState(true);
  const [draftReady, setDraftReady] = useState(false);
  const [shareImportMessage, setShareImportMessage] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle", message: "" });
  const [accessDetails, setAccessDetails] = useState<{ reference: string; accessCode: string } | null>(null);
  const startedAt = useRef(0);

  function applyDraft(draft: QuoteRequestDraft) {
    setName(draft.name);
    setCompany(draft.company);
    setBuyerType(draft.buyerType);
    setMarket(draft.market);
    setChannel(draft.channel);
    const mergedContact = [draft.email, draft.whatsapp].filter(Boolean).join(" / ");
    if (mergedContact) setContact(mergedContact);
    setContactPreferences(draft.contactPreferences);
    setProjectPath(draft.projectPath);
    setSampleQuantity(draft.sampleQuantity);
    setBulkQuantity(draft.bulkQuantity);
    setBuyerTargetCost(draft.buyerTargetCost);
    setPreferredTradeTerm(draft.preferredTradeTerm);
    setDeliveryDestination(draft.deliveryDestination);
    setDeliveryTiming(draft.deliveryTiming);
    setExistingSole(draft.existingSole);
    setChangesRequired(draft.changesRequired);
    setTargetValues(draft.targetValues);
    setNdaRequired(draft.ndaRequired);
    setRequirements(draft.requirements);
    setAdaptationBrief(draft.adaptationBrief);
    setSourcingProgram(draft.sourcingProgram);
  }

  useEffect(() => {
    startedAt.current = Date.now() - 2200;
    trackEvent("quote_builder_view", { context: "quote_builder_zh" });
    const params = new URLSearchParams(window.location.search);
    const requestedProgram = params.get("program") || "";
    const requestedResource = params.get("resource") || "";
    const requestedPath = params.get("path");
    const requestedConcept = params.get("concept") === "1";
    const sharedShortlist = params.get("shortlist");
    const timer = window.setTimeout(() => {
      const currentLines = readQuoteList();
      const tierQuote = importTierQuote(new URL(window.location.href), currentLines, products, "zh");
      if (tierQuote) {
        setLines(tierQuote.lines);
        setShareImportMessage(tierQuote.message);
      } else if (sharedShortlist !== null) {
        const codes = parseSharedQuoteCodes(sharedShortlist, products.map(product => product.code));
        const selections = parseSharedQuoteSelection(window.location.hash, codes);
        const merged = mergeSharedQuoteList(currentLines, codes, products, selections);
        setLines(merged.lines);
        if (merged.imported || merged.updated) saveQuoteList(merged.lines);
        setShareImportMessage(sharedImportMessage("zh", codes, merged.imported, currentLines, selections, merged.updated));
        const cleanUrl = new URL(window.location.href);
        cleanUrl.searchParams.delete("shortlist");
        const fragment = new URLSearchParams(cleanUrl.hash.slice(1));
        if (fragment.has("selection")) { fragment.delete("selection"); cleanUrl.hash = fragment.toString(); }
        window.history.replaceState({}, "", `${cleanUrl.pathname}${cleanUrl.search}${cleanUrl.hash}`);
      } else {
        setLines(currentLines);
      }

      const savedDraft = readQuoteRequestDraft();
      if (savedDraft) applyDraft(savedDraft);

      const savedFinderBrief = readProductFinderBrief();
      if (savedFinderBrief?.mode === "matched_shortlist") {
        setFinderBrief(savedFinderBrief);
        setBuyerType(buyerTypeFromFinder(savedFinderBrief.buyerChannel));
        setChannel(current => current || salesChannelFromFinder(savedFinderBrief.buyerChannel));
      }
      if (/^[a-z0-9-]{1,80}$/.test(requestedProgram)) {
        setSourcingProgram(requestedProgram);
        if (requestedProgram === "amazon-fba-shopify-shoe-supplier") setSelectedRoute("fba");
      } else if (findInquiryResource(requestedResource, buyerResources)) {
        setSourcingProgram(`resource-${requestedResource}`);
      }
      if (["base_style_adaptation", "technical_development"].includes(requestedPath || "")) {
        setProjectPath(requestedPath!);
      }
      if (requestedConcept) {
        const concept = readPrivateLabelConcept();
        if (concept) {
          setProjectPath("base_style_adaptation");
          setAdaptationBrief({
            intent: "private_label",
            artworkStatus: concept.artworkStatus,
            brandingPlacement: `${concept.placement}${concept.brandText ? `；品牌文字：${concept.brandText}` : ""}`.slice(0, 300),
            colorDirection: "",
            packingLabeling: concept.notes,
          });
          setRequirements(current =>
            current || `为 ${concept.styleCode} 定制贴牌方案。${concept.notes ? `说明：${concept.notes}` : ""}`.slice(0, 1000),
          );
        }
      }
      if (isWholesaleSlug(requestedProgram) && params.get("sample") === "2") {
        setSelectedRoute("sample");
        setSampleQuantity("2 双");
      }
      setDraftReady(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!draftReady || accessDetails) return;
    const { email, whatsapp } = parseQuickContact(contact);
    const timer = window.setTimeout(() => saveQuoteRequestDraft({
      name, company, buyerType, market, channel, email, whatsapp, contactPreferences, projectPath,
      sampleQuantity, bulkQuantity, buyerTargetCost, preferredTradeTerm, deliveryDestination, deliveryTiming,
      existingSole, changesRequired, targetValues, ndaRequired, requirements, adaptationBrief, sourcingProgram,
    }), 250);
    return () => window.clearTimeout(timer);
  }, [
    draftReady, accessDetails, name, company, buyerType, market, channel, contact, contactPreferences,
    projectPath, sampleQuantity, bulkQuantity, buyerTargetCost, preferredTradeTerm, deliveryDestination,
    deliveryTiming, existingSole, changesRequired, targetValues, ndaRequired, requirements, adaptationBrief, sourcingProgram,
  ]);

  function updateLine(index: number, field: keyof QuoteLine, value: string) {
    const next = lines.map((line, lineIndex) => (lineIndex === index ? { ...line, [field]: value } : line));
    setLines(next);
    saveQuoteList(next);
  }

  function removeLine(code: string) {
    const next = lines.filter(line => line.code !== code);
    setLines(next);
    saveQuoteList(next);
    trackEvent("quote_list_remove", { styleCode: code, context: "quote_builder_zh" });
  }

  const technical = projectPath === "technical_development";
  const activeRoute = QUICK_ROUTES_ZH.find(r => r.id === selectedRoute) ?? QUICK_ROUTES_ZH[1];
  const requestedQuantity = inquiryQuantity(bulkQuantity, sampleQuantity, lines) || activeRoute.qty;

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const { email, whatsapp } = parseQuickContact(contact);
    if (!email && !whatsapp) {
      setStatus({ kind: "error", message: "请填写邮箱或 WhatsApp 号码，方便泉州厂方 24 小时内回复。" });
      return;
    }
    if (preferredTradeTerm === "DDP_request" && !deliveryDestination.trim() && !market.trim()) {
      setStatus({ kind: "error", message: "请填写目标国家或指定国内货代仓，方便核实货运方案。" });
      return;
    }

    const resolvedMarket = market.trim() || deliveryDestination.trim() || "To confirm";
    const resolvedName = name.trim() || (email ? email.split("@")[0].slice(0, 80) : "") || "B2B 买家";
    const resolvedCompany = company.trim() || resolvedMarket;
    const resolvedStyleCode = lines.length ? lines.map(line => line.code).join(", ") : "CATALOG-2026";
    const resolvedStyleLabel = lines.length
      ? lines.map(line => `${line.code} — ${line.name}`).join(" | ")
      : `${activeRoute.label} 询价`;
    const combinedRequirements = [`合作方式：${activeRoute.label}`, requirements.trim()].filter(Boolean).join("\n");

    setStatus({ kind: "sending", message: "正在保存询价需求……" });
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: resolvedName,
          company: resolvedCompany,
          buyerType: selectedRoute === "fba" ? "Amazon / TikTok seller" : buyerType,
          market: `${resolvedMarket}${channel ? ` / ${channel}` : ""}`,
          quantity: requestedQuantity,
          email,
          whatsapp,
          ...contactPreferences,
          preferredResponseLanguage: contactPreferences.preferredResponseLanguage || "zh",
          requirements: combinedRequirements,
          website,
          consent,
          styleCode: resolvedStyleCode,
          styleLabel: resolvedStyleLabel,
          context: lines.length ? "quote_list" : "quick_inquiry",
          sourcingProgram: sourcingProgram || (selectedRoute === "fba" ? "amazon-fba-shopify-shoe-supplier" : "quick-inquiry"),
          finderBrief,
          page: `${window.location.pathname}${window.location.search}`,
          formStartedAt: startedAt.current || Date.now() - 3000,
          attribution: getInquiryAttribution(),
          projectPath,
          sampleQuantity: sampleQuantity || (selectedRoute === "sample" ? "2 双" : ""),
          bulkQuantity: bulkQuantity || (selectedRoute !== "sample" ? activeRoute.qty : ""),
          buyerTargetCost,
          preferredTradeTerm,
          deliveryDestination: deliveryDestination.trim() || resolvedMarket,
          deliveryTiming,
          existingSole: technical ? existingSole : "",
          changesRequired: technical ? changesRequired : "",
          targetValues: technical ? targetValues : "",
          ndaRequired: technical ? ndaRequired : "No",
          adaptationBrief: technical ? EMPTY_ADAPTATION_BRIEF : adaptationBrief,
          items: lines.map(({ code, sourceModel, name: productName, orderTier, quantity: q, colors, sizes, notes }) => ({
            code, sourceModel, name: productName, orderTier, quantity: q, colors, sizes, notes,
          })),
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) throw new Error(result.message || "询价单暂时无法保存。");
      const details = { reference: result.reference, accessCode: result.accessCode || "" };
      setAccessDetails(details);
      if (details.accessCode) {
        try { localStorage.setItem("beiqiang_last_inquiry_access", JSON.stringify(details)); } catch { /* ignore */ }
      }
      setStatus({
        kind: "success",
        message: `需求已保存（编号：${result.reference}）。私密查询码：${details.accessCode || "将另行发送"}。我们将在 24 小时内直复。`,
      });
      trackEvent("quick_quote_submit", { reference: result.reference, styleCount: lines.length, projectPath, context: "quote_builder_zh" });
      trackEvent("quote_request_submit", { reference: result.reference, styleCount: lines.length, projectPath, context: "quote_builder_zh" });
      saveQuoteList([]);
      clearQuoteRequestDraft();
      clearProductFinderBrief();
      setFinderBrief(null);
      setLines([]);
    } catch (error) {
      setStatus({
        kind: "error",
        message: error instanceof Error ? error.message : "询价单暂时无法保存，请直接使用 WhatsApp 或邮件 sales@beiqiang.online。",
      });
    }
  }

  return (
    <>
      <section className="quote-builder-hero">
        <p className="eyebrow">泉州源头鞋厂直联询价</p>
        <h1>30 秒提交拿样或 50–100 双贴牌询价。</h1>
        <p>
          无需先凑齐款号清单即可直接提交。适合国内跨境卖家（Shopify / Amazon FBA）与海外品牌，泉州厂方 24 小时内直复。
        </p>
        <div className="quote-builder-steps">
          <span>01 选择合作阶梯</span>
          <span>02 留下邮箱或 WhatsApp</span>
          <span>03 24 小时内厂方核价</span>
        </div>
      </section>
      <section className="section quote-builder-layout">
        <div className="quote-lines">
          <div className="quote-section-heading">
            <div>
              <p className="eyebrow">候选款清单（选填）</p>
              <h2>{lines.length ? `已加入 ${lines.length} 款` : "暂未添加款号（可直接提交）"}</h2>
            </div>
            <Link className="text-link" href="/zh/products/">浏览全部产品 →</Link>
          </div>
          {lines.length > 0 && <QuoteListShare lines={lines} locale="zh" importMessage={shareImportMessage} />}
          {lines.length ? (
            lines.map((line, index) => {
              const product = products.find(item => item.code === line.code);
              const sizeNote = quoteProductSizeNote(line);
              return (
                <article className="quote-line" key={line.code}>
                  <img src={line.image} alt={`${line.code} ${product ? productNameZh(product) : line.name}`} />
                  <div className="quote-line-copy">
                    <small>{line.code}</small>
                    <h3>{product ? productNameZh(product) : line.name}</h3>
                    {line.orderTier && <p>{orderTierLabel(line.orderTier, "zh")}</p>}
                    {sizeNote && <p>{factZh(sizeNote)}</p>}
                    <Link href={quoteProductHref(line, "zh")}>查看产品详情</Link>
                  </div>
                  <div className="quote-line-fields">
                    <label>
                      预计双数
                      <input inputMode="numeric" value={line.quantity} onChange={event => updateLine(index, "quantity", event.target.value)} placeholder="例如 100" />
                    </label>
                    <label>
                      颜色
                      <input value={line.colors} onChange={event => updateLine(index, "colors", event.target.value)} placeholder="例如 黑色、灰色" />
                    </label>
                    <label>
                      尺码 / 配比
                      <input value={line.sizes} onChange={event => updateLine(index, "sizes", event.target.value)} placeholder={quoteUsesOriginalSizeLabels(line) ? "填写原尺码标签" : "例如 EU 39–46"} />
                    </label>
                    <label>
                      单款备注
                      <input value={line.notes} onChange={event => updateLine(index, "notes", event.target.value)} placeholder="加 Logo 或袋装/盒装备注" />
                    </label>
                  </div>
                  <button className="quote-remove" type="button" onClick={() => removeLine(line.code)} aria-label={`移除${line.code}`}>移除</button>
                </article>
              );
            })
          ) : (
            <div className="quote-empty">
              <p>
                <strong>不用选款也可以直接发需求</strong>——在右侧写明目标鞋型、宽鞋头或跨境备货数量即可；若已有心仪款号，也可去产品目录点击“加入询价”。
              </p>
              <Link className="button button-secondary" href="/zh/products/">选填：浏览并添加款号</Link>
            </div>
          )}
        </div>

        <form
          className="quote-request-form quote-request-form-streamlined"
          onSubmit={submit}
          onFocus={() => {
            if (!startedAt.current) startedAt.current = Date.now() - 2200;
          }}
        >
          <div>
            <p className="eyebrow eyebrow-light">快速工厂询价单</p>
            <h2>告诉我们您的采购计划。</h2>
            {sourcingProgram && !resourceFromProgram(sourcingProgram, chineseBuyerResources) && (
              <p className="quote-program-origin">方案：{sourcingProgram.replaceAll("-", " ")}</p>
            )}
          </div>
          <ResourceInquiryContext resource={resourceFromProgram(sourcingProgram, chineseBuyerResources)} locale="zh" offerReview />
          {finderBrief && (() => {
            const labels = finderBriefLabels(finderBrief, "zh");
            return (
              <section className="finder-brief-handoff" aria-label="已带入候选款">
                <div><p className="eyebrow">已带入候选款</p><h3>{finderBrief.styleCodes.join("、")}</h3></div>
                <dl>
                  <div><dt>渠道</dt><dd>{labels.buyer}</dd></div>
                  <div><dt>方向</dt><dd>{labels.priority}</dd></div>
                </dl>
                <button type="button" onClick={() => { clearProductFinderBrief(); setFinderBrief(null); }}>移除</button>
              </section>
            );
          })()}

          <div className="form-grid quote-core-fields">
            <label className="form-full">
              1. 邮箱或 WhatsApp *
              <input
                type="text"
                required
                autoComplete="email"
                value={contact}
                onChange={event => setContact(event.target.value)}
                maxLength={180}
                placeholder="name@company.com 或带区号 WhatsApp"
              />
            </label>

            <div className="form-full inquiry-route-selector" role="group" aria-label="选择合作阶梯">
              <span className="inquiry-route-label">2. 合作方式</span>
              <div className="inquiry-route-buttons">
                {QUICK_ROUTES_ZH.map(route => (
                  <button
                    key={route.id}
                    type="button"
                    className={selectedRoute === route.id ? "is-active" : ""}
                    aria-pressed={selectedRoute === route.id}
                    onClick={() => setSelectedRoute(route.id)}
                  >
                    {route.label}
                  </button>
                ))}
              </div>
            </div>

            <label className="form-full">
              3. 目标款式、数量或需求简述
              <textarea
                value={requirements}
                onChange={event => setRequirements(event.target.value)}
                maxLength={3000}
                rows={4}
                placeholder="例如：BQ002 宽鞋头一脚蹬 / BQ-OX01 飞织牛津，先拿 2 双测版型，后续 100 双鞋垫印 Logo，25 双胶袋装发国内货代仓……"
              />
            </label>

            <label className="form-full">
              4. 目标国家或国内货代仓
              <input
                value={market}
                onChange={event => setMarket(event.target.value)}
                maxLength={120}
                placeholder="例如：美国 Amazon FBA / 欧洲 Shopify / 送指定国内货代仓"
              />
            </label>

            <label>
              联系人（选填）
              <input value={name} onChange={event => setName(event.target.value)} autoComplete="name" maxLength={100} placeholder="您的称呼" />
            </label>
            <label>
              公司 / 品牌名（选填）
              <input value={company} onChange={event => setCompany(event.target.value)} autoComplete="organization" maxLength={160} placeholder="公司或店铺名" />
            </label>
          </div>

          <OptionalInquiryDetails title="补充详细尺码配比、贸易术语、Logo 方案或技术包说明（选填）">
            <fieldset className="form-grid">
              <legend>订单与贸易细节</legend>
              <label>
                项目路径
                <select value={projectPath} onChange={event => setProjectPath(event.target.value)}>
                  <option value="base_style_adaptation">现款试单 / Logo 贴牌 / 现款换色</option>
                  <option value="technical_development">新鞋楦 / 开底模 / 技术包开发</option>
                </select>
              </label>
              <label>
                买家类型
                <select value={buyerType} onChange={event => setBuyerType(event.target.value)}>
                  <option value="Amazon / TikTok seller">Amazon / Shopify / TikTok 卖家</option>
                  <option value="Importer / wholesaler">进口商 / 批发商</option>
                  <option value="Brand / private label">自有品牌客户</option>
                  <option value="Sourcing agent">外贸代理</option>
                </select>
              </label>
              <label>
                销售渠道
                <input value={channel} onChange={event => setChannel(event.target.value)} maxLength={100} placeholder="独立站、Amazon FBA、线下批发……" />
              </label>
              <label>
                样品双数 / 尺码
                <input value={sampleQuantity} onChange={event => setSampleQuantity(event.target.value)} maxLength={80} placeholder="例如：2 双 EU 42/44" />
              </label>
              <label>
                预计大货双数
                <input value={bulkQuantity} onChange={event => setBulkQuantity(event.target.value)} maxLength={80} placeholder="例如：100 双/款 或 300 双/色" />
              </label>
              <label>
                目标 FOB 单价（选填）
                <input value={buyerTargetCost} onChange={event => setBuyerTargetCost(event.target.value)} maxLength={120} placeholder="例如：USD 9.50/双" />
              </label>
              <label>
                贸易术语偏好
                <select value={preferredTradeTerm} onChange={event => setPreferredTradeTerm(event.target.value)}>
                  <option value="not_sure">不确定，请建议</option>
                  <option value="EXW">EXW 泉州出厂</option>
                  <option value="FOB">FOB 中国港口</option>
                  <option value="FCA">FCA 指定货代</option>
                  <option value="DDP_request">送国内指定货代仓 / 按目的地核实国际货运</option>
                </select>
              </label>
              <label>
                交付目的地 / 货代仓
                <input value={deliveryDestination} onChange={event => setDeliveryDestination(event.target.value)} maxLength={240} placeholder="目的国家、港口或指定国内货代仓" />
              </label>
              <label className="form-full">
                期望交付窗口
                <input value={deliveryTiming} onChange={event => setDeliveryTiming(event.target.value)} maxLength={160} placeholder="例如：本周发样，下月出大货" />
              </label>
            </fieldset>

            {technical ? (
              <fieldset className="form-grid technical-fields">
                <legend>技术开发 / NDA 说明</legend>
                <label>
                  是否接受现有公模底？
                  <select value={existingSole} onChange={event => setExistingSole(event.target.value)}>
                    <option value="Unsure / discuss first">不确定，先沟通</option>
                    <option value="Yes, if sample is acceptable">样品满意即可</option>
                    <option value="No, new tooling may be required">需评估开新底模</option>
                  </select>
                </label>
                <label>
                  是否需要 NDA / 技术包？
                  <select value={ndaRequired} onChange={event => setNdaRequired(event.target.value)}>
                    <option value="No">不需要</option>
                    <option value="Yes">需要</option>
                  </select>
                </label>
                <label className="form-full">
                  结构或材质改动
                  <textarea value={changesRequired} onChange={event => setChangesRequired(event.target.value)} maxLength={1200} rows={3} placeholder="飞织纱线、鞋楦宽度、鞋底、Logo、包装……" />
                </label>
                <label className="form-full">
                  目标参数 / 检测要求
                  <textarea value={targetValues} onChange={event => setTargetValues(event.target.value)} maxLength={1600} rows={2} placeholder="如有单双克重、硬度或检测标准请注明" />
                </label>
              </fieldset>
            ) : (
              <AdaptationBriefFields locale="zh" value={adaptationBrief} onChange={setAdaptationBrief} />
            )}

            <ContactPreferenceFields locale="zh" value={contactPreferences} onChange={setContactPreferences} legend="联系偏好（选填）" />
          </OptionalInquiryDetails>

          <label className="form-honeypot" aria-hidden="true">
            Website
            <input tabIndex={-1} value={website} onChange={event => setWebsite(event.target.value)} />
          </label>
          <label className="quote-consent">
            <input type="checkbox" checked={consent} onChange={event => setConsent(event.target.checked)} required />
            <span>我同意贝强使用以上信息回复拿样安排与 FOB 报价。</span>
          </label>
          <button className="button btn-primary quote-submit-primary" type="submit" disabled={status.kind === "sending" || status.kind === "success"}>
            {status.kind === "sending" ? "正在保存……" : status.kind === "success" ? "需求已保存" : "提交询价需求"}
          </button>
          <p className="quote-friendly-assurance">
            每份需求均由泉州厂方专人评估，24 小时内直接回复样品方案、起订量与 FOB 报价。
          </p>
          {status.message && (
            <p className={`quote-status quote-status-${status.kind}`} aria-live="polite">
              {status.message}
            </p>
          )}
          {accessDetails?.accessCode && (
            <>
              <Link className="inquiry-status-link inquiry-status-link-light" href="/zh/inquiry-status/">
                查看项目进度 →
              </Link>
              <InquiryAttachmentUploader reference={accessDetails.reference} accessCode={accessDetails.accessCode} tone="light" locale="zh" />
            </>
          )}
        </form>
      </section>
      <CommercialStartingPoints locale="zh" />
    </>
  );
}
