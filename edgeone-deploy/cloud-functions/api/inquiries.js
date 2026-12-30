import { extractStyleCodes } from "../_lib/style-code.js";
import { wrapUnifiedHandler } from '../_lib/unified-origin-proxy.js';
import { buildInquiryReceipt } from "../_lib/inquiry-receipt.js";
import { createHash, randomUUID } from "node:crypto";
import { getStore } from "../_lib/platform-store.js";
import nodemailer from "nodemailer";
import { FINDER_STYLE_CODES } from "./catalog-style-codes.js";

const BUYER_TYPES = new Set(["Importer / wholesaler", "Amazon / TikTok seller", "Brand / private label", "Sourcing agent"]);
const PROJECT_PATHS = new Set(["base_style_adaptation", "technical_development"]);
const TRADE_TERM_PREFERENCES = new Set(["not_sure", "EXW", "FOB", "FCA", "DDP_request"]);
const CONTACT_METHODS = new Set(["email", "whatsapp", "either"]);
const RESPONSE_LANGUAGES = new Set(["en", "zh", "de", "fr", "es", "other"]);
const SOURCING_PROGRAMS = new Set(["wholesale-walking-shoes", "private-label-walking-shoes", "oem-knit-shoes", "wide-toe-box-shoes-wholesale", "big-size-eu-48-mens-shoes-factory", "6e-wide-winter-boots-oem", "breathable-knit-walking-shoes-oem", "amazon-fba-shopify-shoe-supplier", "mens-knit-dress-oxford-shoes-wholesale", "water-repellent-standing-work-shoes-oem", "quick-inquiry", "wide-toe-hero", "resource-300-pair-flyknit-private-label-shoe-manufacturing-quanzhou", "resource-china-flyknit-shoe-manufacturing-cost-moq-guide", "resource-wide-toe-box-shoe-fit-insole-return-rate-guide", "resource-launch-private-label-shoe-brand-50-pairs-guide", "resource-open-mold-vs-custom-mold-shoe-factory-comparison", "resource-footwear-rfq-checklist", "resource-shoe-sample-approval-checklist", "resource-private-label-walking-shoes-sourcing-guide", "resource-shoe-moq-guide", "resource-oem-vs-odm-shoes", "resource-shoe-factory-audit-checklist", "resource-how-to-order-shoes-from-china-factory", "resource-wide-fit-shoes-sourcing-guide", "collection-wide-toe-box", "collection-knit-slip-on", "collection-breathable-lace-up", "collection-high-top-shoes", "collection-kids-shoes", "collection-extended-size-shoes", "collection-fleece-lined-shoes"]);
const LOW_FRICTION_CONTEXTS = new Set(["quick_inquiry", "quick_dock", "quote_list", "sample_request", "homepage", "product", "line_sheet"]);
const ADAPTATION_INTENTS = new Set(["not_sure", "existing_style_wholesale", "color_review", "private_label", "packing_labeling", "combined_review"]);
const ARTWORK_STATUSES = new Set(["not_applicable", "not_ready", "reference_only", "vector_ready"]);
const FINDER_BUYER_CHANNELS = new Set(["importer_wholesaler", "online_seller", "brand_private_label", "sourcing_agent"]);
const FINDER_PRIORITIES = new Set(["open", "wide_toe", "easy_on", "breathable_lace_up", "mens", "kids", "cold_weather"]);
const FINDER_CLOSURES = new Set(["any", "Slip-On", "Lace-Up", "Zip-Up", "Dial"]);
const FINDER_MODES = new Set(["matched_shortlist", "human_review"]);

function clean(value, max) {
  return typeof value === "string" ? value.trim().replace(/\0/g, "").slice(0, max) : "";
}

function cleanFinderBrief(value, selectedStyleCodes) {
  if (!value || typeof value !== "object") return null;
  const buyerChannel = FINDER_BUYER_CHANNELS.has(value.buyerChannel) ? value.buyerChannel : "";
  const priority = FINDER_PRIORITIES.has(value.priority) ? value.priority : "";
  const closure = FINDER_CLOSURES.has(value.closure) ? value.closure : "";
  const mode = FINDER_MODES.has(value.mode) ? value.mode : "matched_shortlist";
  const selected = new Set(extractStyleCodes(selectedStyleCodes).filter((code) => FINDER_STYLE_CODES.has(code)));
  const styleCodes = Array.isArray(value.styleCodes) ? [...new Set(value.styleCodes.map((code) => clean(code, 20).toUpperCase()).filter((code) => FINDER_STYLE_CODES.has(code) && (mode === "human_review" ? selectedStyleCodes === "CATALOG-2026" : selected.has(code))))].slice(0, 4) : [];
  const validMode = mode === "human_review" ? selectedStyleCodes === "CATALOG-2026" : styleCodes.length > 0;
  return buyerChannel && priority && closure && validMode ? { mode, buyerChannel, priority, closure, styleCodes } : null;
}

function response(status, body) {
  return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json; charset=UTF-8", "Cache-Control": "no-store" } });
}

export function isAllowedOrigin(origin) {
  if (!origin) return true;
  try {
    const { protocol, hostname } = new URL(origin);
    if (protocol !== "https:") return hostname === "localhost" || hostname === "127.0.0.1";
    return hostname === "www.beiqiang.online" || hostname === "beiqiang.online" || /^beiqiang-footwear-[a-z0-9]+\.edgeone\.dev$/.test(hostname);
  } catch {
    return false;
  }
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[character]);
}

export function validateInquiry(payload, now = Date.now()) {
  if (!payload || typeof payload !== "object") return { error: "Invalid request." };
  if (clean(payload.website, 200)) return { spam: true };

  const startedAt = Number(payload.formStartedAt);
  if (!Number.isFinite(startedAt) || now - startedAt < 1800 || now - startedAt > 86_400_000) return { error: "Please review the form and submit again." };

  const items = Array.isArray(payload.items) ? payload.items.slice(0, 12).map((item) => ({
    ...(["sample", "private-label", "oem"].includes(item?.orderTier) && { orderTier: item.orderTier }),
    code: clean(item?.code, 40), sourceModel: clean(item?.sourceModel, 80), name: clean(item?.name, 200),
    quantity: clean(item?.quantity, 80), colors: clean(item?.colors, 160), sizes: clean(item?.sizes, 160), notes: clean(item?.notes, 500),
  })).filter((item) => item.code) : [];
  const context = clean(payload.context, 40);
  const lowFriction = LOW_FRICTION_CONTEXTS.has(context);
  const rawName = clean(payload.name, 100);
  const rawCompany = clean(payload.company, 160);
  const rawMarket = clean(payload.market, 120);
  const rawDeliveryDestination = clean(payload.deliveryDestination, 240);
  const rawSampleQuantity = clean(payload.sampleQuantity, 80);
  const rawBulkQuantity = clean(payload.bulkQuantity, 80);
  const rawQuantity = clean(payload.quantity, 80);
  const rawStyleCode = clean(payload.styleCode, 300);
  const rawStyleLabel = clean(payload.styleLabel, 2000);
  const styleCode = rawStyleCode || (lowFriction ? (items.length ? items.map((item) => item.code).join(", ").slice(0, 300) : "CATALOG-2026") : "");
  const styleLabel = rawStyleLabel || (lowFriction ? (items.length ? items.map((item) => item.name || item.code).join(", ").slice(0, 2000) : (styleCode === "CATALOG-2026" ? "Beiqiang Footwear Quick Inquiry" : styleCode)) : "");
  const market = rawMarket || (lowFriction ? (rawDeliveryDestination || "To confirm") : "");
  const company = rawCompany || (lowFriction ? (rawMarket || rawDeliveryDestination || "To confirm") : "");
  const name = rawName || (lowFriction ? "B2B Buyer" : "");
  const quantity = rawQuantity || (lowFriction ? (rawSampleQuantity || rawBulkQuantity || "To discuss") : "");
  const inquiry = {
    name,
    company,
    buyerType: BUYER_TYPES.has(payload.buyerType) ? payload.buyerType : "Other B2B buyer",
    market,
    quantity,
    email: clean(payload.email, 180).toLowerCase(),
    whatsapp: clean(payload.whatsapp, 80),
    preferredContactMethod: CONTACT_METHODS.has(payload.preferredContactMethod) ? payload.preferredContactMethod : "",
    preferredResponseLanguage: RESPONSE_LANGUAGES.has(payload.preferredResponseLanguage) ? payload.preferredResponseLanguage : "",
    buyerTimezone: clean(payload.buyerTimezone, 80),
    preferredContactWindow: clean(payload.preferredContactWindow, 160),
    requirements: clean(payload.requirements, 3000),
    styleCode,
    styleLabel,
    context,
    projectPath: PROJECT_PATHS.has(payload.projectPath) ? payload.projectPath : "standard_inquiry",
    sampleQuantity: rawSampleQuantity,
    bulkQuantity: rawBulkQuantity,
    buyerTargetCost: clean(payload.buyerTargetCost, 120),
    preferredTradeTerm: TRADE_TERM_PREFERENCES.has(payload.preferredTradeTerm) ? payload.preferredTradeTerm : "not_sure",
    deliveryDestination: rawDeliveryDestination,
    deliveryTiming: clean(payload.deliveryTiming, 160),
    sourcingProgram: SOURCING_PROGRAMS.has(payload.sourcingProgram) ? payload.sourcingProgram : "",
    finderBrief: cleanFinderBrief(payload.finderBrief, styleCode),
    adaptationBrief: payload.projectPath === "base_style_adaptation" && payload.adaptationBrief && typeof payload.adaptationBrief === "object" ? {
      intent: ADAPTATION_INTENTS.has(payload.adaptationBrief?.intent) ? payload.adaptationBrief.intent : "not_sure",
      artworkStatus: ARTWORK_STATUSES.has(payload.adaptationBrief?.artworkStatus) ? payload.adaptationBrief.artworkStatus : "not_applicable",
      brandingPlacement: clean(payload.adaptationBrief?.brandingPlacement, 300),
      colorDirection: clean(payload.adaptationBrief?.colorDirection, 600),
      packingLabeling: clean(payload.adaptationBrief?.packingLabeling, 600),
    } : null,
    existingSole: clean(payload.existingSole, 100),
    changesRequired: clean(payload.changesRequired, 1200),
    targetValues: clean(payload.targetValues, 1600),
    ndaRequired: clean(payload.ndaRequired, 20),
    items,
    page: clean(payload.page, 300),
    attribution: {
      utmSource: clean(payload.attribution?.utmSource, 100),
      utmMedium: clean(payload.attribution?.utmMedium, 100),
      utmCampaign: clean(payload.attribution?.utmCampaign, 150),
      utmContent: clean(payload.attribution?.utmContent, 150),
      utmTerm: clean(payload.attribution?.utmTerm, 150),
      landingPage: clean(payload.attribution?.landingPage, 300),
      referrer: clean(payload.attribution?.referrer, 300),
    },
  };

  if (!inquiry.name || !inquiry.company || !inquiry.market || !inquiry.quantity || !inquiry.styleCode) return { error: "Please complete the required sourcing details." };
  if (!payload.consent) return { error: "Please agree to the inquiry follow-up notice." };
  if (!inquiry.email && !inquiry.whatsapp) return { error: "Please provide an email address or WhatsApp number." };
  if (inquiry.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiry.email)) return { error: "Please provide a valid email address." };
  if (inquiry.preferredContactMethod === "email" && !inquiry.email) return { error: "Please provide an email address or choose another contact preference." };
  if (inquiry.preferredContactMethod === "whatsapp" && !inquiry.whatsapp) return { error: "Please provide a WhatsApp number or choose another contact preference." };
  if (inquiry.preferredTradeTerm === "DDP_request" && !inquiry.deliveryDestination) return { error: "Please provide the delivery destination for a DDP review." };

  return { inquiry };
}

async function sendNotifications(inquiry, reference, accessCode, env, createTransportImpl) {
  if (!env?.SMTP_PASS) return { notificationSent: false, buyerConfirmationSent: false };
  const recipient = env.INQUIRY_NOTIFY_TO || "421345308@qq.com";
  const transport = createTransportImpl({
    host: env.SMTP_HOST || "smtp.qq.com",
    port: Number(env.SMTP_PORT || 465),
    secure: String(env.SMTP_SECURE || "true") !== "false",
    auth: { user: env.SMTP_USER || "421345308@qq.com", pass: env.SMTP_PASS },
  });
  const lines = [
    `Reference: ${reference}`, `Style: ${inquiry.styleLabel}`, `Name: ${inquiry.name}`,
    `Company: ${inquiry.company}`, `Buyer type: ${inquiry.buyerType}`, `Market: ${inquiry.market}`,
    `Quantity: ${inquiry.quantity}`, `Email: ${inquiry.email || "-"}`, `WhatsApp: ${inquiry.whatsapp || "-"}`,
    `Preferred contact: ${inquiry.preferredContactMethod || "No preference"}`, `Preferred response language: ${inquiry.preferredResponseLanguage || "No preference"}`, `Buyer time zone / city: ${inquiry.buyerTimezone || "-"}`, `Convenient local contact time: ${inquiry.preferredContactWindow || "-"}`,
    `Project path: ${inquiry.projectPath}`, `Sample quantity: ${inquiry.sampleQuantity || "-"}`, `Bulk quantity: ${inquiry.bulkQuantity || "-"}`, `Buyer target cost / price direction: ${inquiry.buyerTargetCost || "-"} (buyer target only; not a Beiqiang quotation)`,
    `Sourcing program: ${inquiry.sourcingProgram || "Direct / catalogue"}`, `Trade-term preference: ${inquiry.preferredTradeTerm}`, `Delivery destination: ${inquiry.deliveryDestination || "-"}`, `Requested delivery timing: ${inquiry.deliveryTiming || "-"}`,
    ...(inquiry.finderBrief ? [`Product-finder review mode: ${inquiry.finderBrief.mode}`, `Product-finder buyer/channel target: ${inquiry.finderBrief.buyerChannel}`, `Product-finder direction target: ${inquiry.finderBrief.priority}`, `Product-finder closure preference: ${inquiry.finderBrief.closure}`, `Product-finder candidates: ${inquiry.finderBrief.styleCodes.join(", ") || "No forced candidates — human review requested"}`] : []),
    ...(inquiry.adaptationBrief ? [`Adaptation intent: ${inquiry.adaptationBrief.intent}`, `Artwork readiness: ${inquiry.adaptationBrief.artworkStatus}`, `Branding placement target: ${inquiry.adaptationBrief.brandingPlacement || "-"}`, `Color / material target: ${inquiry.adaptationBrief.colorDirection || "-"}`, `Packing / labeling target: ${inquiry.adaptationBrief.packingLabeling || "-"}`] : []),
    `Quote lines: ${inquiry.items.length ? inquiry.items.map((item) => `${item.code}${item.orderTier ? " (" + item.orderTier + ")" : ""}: ${item.quantity || "qty TBD"}; colors ${item.colors || "TBD"}; sizes ${item.sizes || "TBD"}; ${item.notes || ""}`).join(" | ") : "-"}`,
    `Existing sole: ${inquiry.existingSole || "-"}`, `Changes required: ${inquiry.changesRequired || "-"}`, `Buyer target / tests: ${inquiry.targetValues || "-"}`, `NDA / tech pack: ${inquiry.ndaRequired || "No"}`,
    `Requirements: ${inquiry.requirements || "-"}`, `Source: ${inquiry.attribution.utmSource || "direct"} / ${inquiry.attribution.utmMedium || "website"}`,
    `Campaign: ${inquiry.attribution.utmCampaign || "-"}`, `Landing page: ${inquiry.attribution.landingPage || inquiry.page}`,
  ];
  let notificationSent = false;
  let buyerConfirmationSent = false;
  try {
    await transport.sendMail({
      from: env.SMTP_FROM || env.SMTP_USER || "421345308@qq.com", to: recipient, replyTo: inquiry.email || undefined,
      subject: `[Beiqiang Inquiry] ${inquiry.styleCode} · ${inquiry.company} · ${reference}`,
      text: [...lines, `Buyer status access code: ${accessCode}`].join("\n"),
      html: `<h2>New Beiqiang sourcing inquiry</h2><pre style="font:14px/1.6 Arial,sans-serif;white-space:pre-wrap">${escapeHtml([...lines, `Buyer status access code: ${accessCode}`].join("\n"))}</pre>`,
    });
    notificationSent = true;
  } catch (error) { console.error("Internal inquiry notification failed", reference, error); }

  if (inquiry.email) {
    const receipt = buildInquiryReceipt(inquiry, reference, accessCode);
    const buyerLines = receipt.lines;
    try {
      await transport.sendMail({
        from: env.SMTP_FROM || env.SMTP_USER || "421345308@qq.com", to: inquiry.email, replyTo: recipient,
        subject: receipt.subject,
        text: buyerLines.join("\n"),
        html: `<h2>${escapeHtml(receipt.heading)}</h2><pre style="font:14px/1.6 Arial,sans-serif;white-space:pre-wrap">${escapeHtml(buyerLines.join("\n"))}</pre>`,
      });
      buyerConfirmationSent = true;
    } catch (error) { console.error("Buyer inquiry confirmation failed", reference, error); }
  }
  return { notificationSent, buyerConfirmationSent };
}

async function sendWeComNotification(inquiry, reference, env, fetchImpl) {
  if (!env?.WECOM_WEBHOOK_URL) return false;
  try {
    const url = new URL(env.WECOM_WEBHOOK_URL);
    if (url.protocol !== "https:" || url.hostname !== "qyapi.weixin.qq.com" ||
        url.port || url.username || url.password || url.pathname !== "/cgi-bin/webhook/send" ||
        !url.searchParams.get("key")?.trim()) return false;

    // Keep buyer text on its own field line and bound the mobile preview.
    const preview = (value, limit) => value.replace(/\s+/g, " ").trim().slice(0, limit) || "-";
    const content = [
      `**New inquiry**\nReference: ${reference}`,
      `Style: ${preview(inquiry.styleCode, 100)} / ${preview(inquiry.styleLabel, 96)}`,
      `Company: ${preview(inquiry.company, 100)}\nName: ${preview(inquiry.name, 80)}`,
      `Market: ${preview(inquiry.market, 80)}\nQuantity: ${preview(inquiry.quantity, 60)}`,
      `Email: ${preview(inquiry.email, 180)}\nWhatsApp: ${preview(inquiry.whatsapp, 80)}`,
      `Trade term: ${inquiry.preferredTradeTerm}\nDestination: ${preview(inquiry.deliveryDestination, 100)}`,
      `Requirements: ${preview(inquiry.requirements, 400)}`,
      "https://www.beiqiang.online/admin/inquiries/",
    ].join("\n");
    const result = await fetchImpl(url.href, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ msgtype: "markdown", markdown: { content } }),
      redirect: "error",
      signal: AbortSignal.timeout(5000),
    });
    return result.ok && (await result.json()).errcode === 0;
  } catch {
    return false;
  }
}

export function createInquiryHandler({ getStoreImpl = getStore, createTransportImpl = nodemailer.createTransport, fetchImpl = fetch } = {}) {
  return async function onRequestPost(context) {
    const request = context.request;
    const origin = request.headers.get("origin");
    if (!isAllowedOrigin(origin)) return response(403, { ok: false, message: "Request origin is not allowed." });
    if (Number(request.headers.get("content-length") || 0) > 32_768) return response(413, { ok: false, message: "Request is too large." });

    let payload;
    try { payload = await request.json(); } catch { return response(400, { ok: false, message: "Invalid request." }); }
    const validation = validateInquiry(payload);
    if (validation.spam) return response(202, { ok: true, reference: "received" });
    if (validation.error) return response(400, { ok: false, message: validation.error });

    const receivedAt = new Date().toISOString();
    const reference = `BQ-${receivedAt.slice(0, 10).replaceAll("-", "")}-${randomUUID().slice(0, 8).toUpperCase()}`;
    const accessCode = randomUUID().replaceAll("-", "").slice(0, 20).toUpperCase();
    const accessTokenHash = createHash("sha256").update(accessCode).digest("hex");
    const ipHash = createHash("sha256").update(`${receivedAt.slice(0, 10)}:${context.clientIp || "unknown"}`).digest("hex").slice(0, 16);
    const record = { ...validation.inquiry, reference, receivedAt, status: "new", pipelineHistory: [{ from: "", to: "new", changedAt: receivedAt, actor: "system", reason: "Inquiry saved" }], lostReason: "", owner: "", nextAction: "", internalNote: "", buyerUpdate: "", lastContactedAt: "", notificationSent: false, buyerConfirmationSent: false, wecomNotificationSent: false, accessTokenHash, requestId: context.uuid || "", ipHash };

    try {
      const store = getStoreImpl("beiqiang-inquiries");
      const key = `inquiries/${receivedAt.slice(0, 10)}/${reference}.json`;
      await store.setJSON(key, record, { onlyIfNew: true, cacheControl: null });
      try {
        const [mail, wecomNotificationSent] = await Promise.all([
          sendNotifications(validation.inquiry, reference, accessCode, context.env, createTransportImpl).catch(error => {
            console.error("Inquiry email notification failed", reference, error);
            return { notificationSent: false, buyerConfirmationSent: false };
          }),
          sendWeComNotification(validation.inquiry, reference, context.env, fetchImpl),
        ]);
        const fields = { ...mail, wecomNotificationSent };
        Object.assign(record, fields);
        if (record.notificationSent || record.buyerConfirmationSent || wecomNotificationSent) {
          // The self-hosted adapter merges under an object lock so a sales
          // update made during SMTP is not replaced by this older snapshot.
          if (store.patchJSON) await store.patchJSON(key, fields);
          else await store.setJSON(key, record, { cacheControl: null });
        }
      } catch (notificationError) {
        console.error("Inquiry saved but notification failed", reference, notificationError);
      }
      return response(201, { ok: true, reference, accessCode, buyerConfirmationSent: record.buyerConfirmationSent });
    } catch (storageError) {
      console.error("Inquiry persistence failed", storageError);
      return response(503, { ok: false, message: "We could not save your request. Please contact us by WhatsApp or email." });
    }
  };
}

export const onRequestPost = wrapUnifiedHandler(createInquiryHandler());
