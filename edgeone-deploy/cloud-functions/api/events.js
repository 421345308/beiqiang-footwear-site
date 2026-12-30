import { isStyleCode } from "../_lib/style-code.js";
import { wrapUnifiedHandler } from '../_lib/unified-origin-proxy.js';
import { randomUUID } from "node:crypto";
import { getStore } from "../_lib/platform-store.js";

export const ALLOWED_EVENTS = new Set(["page_view", "page_landing", "catalog_pdf_download", "product_view", "product_select", "product_compare", "product_spec_sheet_print", "product_share", "comparison_share", "comparison_open", "comparison_print", "form_start", "form_submit", "quick_quote_open", "quick_quote_submit", "whatsapp_click", "whatsapp_route_click", "email_click", "alibaba_click", "quote_builder_view", "quote_list_add", "quote_list_remove", "quote_request_submit", "line_sheet_form_start", "line_sheet_request", "line_sheet_download", "sourcing_program_view", "sourcing_program_cta", "resource_view", "resource_cta", "resource_product_open", "collection_view", "collection_product_open", "collection_quote_cta", "private_label_studio_view", "private_label_concept_download", "private_label_concept_to_quote", "product_finder_view", "product_finder_result", "product_finder_to_compare", "product_finder_to_quote", "mobile_nav_open", "mobile_nav_link"]);

function clean(value, max = 300) {
  return typeof value === "string" ? value.trim().replace(/\0/g, "").slice(0, max) : "";
}

function cleanPath(value, max = 300) {
  const raw = clean(value, max);
  if (!raw) return "";
  return raw.split(/[?#]/, 1)[0].slice(0, max);
}

function cleanReferrerOrigin(value, max = 300) {
  const raw = clean(value, max);
  if (!raw) return "";
  try {
    const parsed = new URL(raw);
    if (!["http:", "https:"].includes(parsed.protocol) || parsed.username || parsed.password) return "";
    return parsed.origin.slice(0, max);
  } catch {
    return "";
  }
}

function cleanStyleCodes(value) {
  const result = [];
  for (const raw of clean(value, 160).split(",")) {
    const code = raw.trim().toUpperCase();
    if (!isStyleCode(code) || result.includes(code)) continue;
    result.push(code);
    if (result.length === 4) break;
  }
  return result.join(",");
}

function isAllowedOrigin(origin) {
  if (!origin) return true;
  try { const { protocol, hostname } = new URL(origin); if (protocol !== "https:") return hostname === "localhost" || hostname === "127.0.0.1"; return hostname === "www.beiqiang.online" || hostname === "beiqiang.online" || /^beiqiang-footwear-[a-z0-9]+\.edgeone\.dev$/.test(hostname); } catch { return false; }
}

export function sanitizeEventPayload(payload, receivedAt = new Date().toISOString()) {
  if (!payload || typeof payload !== "object" || !ALLOWED_EVENTS.has(payload.event)) return null;
  return {
    event: payload.event, page: cleanPath(payload.page), occurredAt: clean(payload.occurredAt, 50), receivedAt,
    details: { context: clean(payload.details?.context, 80), styleCode: clean(payload.details?.styleCode, 40), styleCodes: cleanStyleCodes(payload.details?.styleCodes), channel: clean(payload.details?.channel, 40), reference: clean(payload.details?.reference, 80), linkType: clean(payload.details?.linkType, 40), projectPath: clean(payload.details?.projectPath, 60), styleCount: Math.max(0, Math.min(12, Number(payload.details?.styleCount) || 0)), inserted: payload.details?.inserted === true },
    attribution: { utmSource: clean(payload.attribution?.utmSource, 100), utmMedium: clean(payload.attribution?.utmMedium, 100), utmCampaign: clean(payload.attribution?.utmCampaign, 150), utmContent: clean(payload.attribution?.utmContent, 150), utmTerm: clean(payload.attribution?.utmTerm, 150), landingPage: cleanPath(payload.attribution?.landingPage), referrer: cleanReferrerOrigin(payload.attribution?.referrer) },
  };
}

export function createEventsHandler({ getStoreImpl = getStore } = {}) {
  return async function onRequestPost(context) {
    if (Number(context.request.headers.get("content-length") || 0) > 12_288) return new Response(null, { status: 413 });
    if (!isAllowedOrigin(context.request.headers.get("origin"))) return new Response(null, { status: 403 });
    let payload;
    try {
      payload = await context.request.json();
    } catch {
      return new Response(null, { status: 400, headers: { "Cache-Control": "no-store" } });
    }
    try {
      const receivedAt = new Date().toISOString();
      const sanitized = sanitizeEventPayload(payload, receivedAt);
      if (!sanitized) return new Response(null, { status: 400, headers: { "Cache-Control": "no-store" } });
      const record = { ...sanitized, requestId: context.uuid || "" };
      const key = `events/${receivedAt.slice(0, 10)}/${receivedAt.slice(11, 13)}/${randomUUID()}.json`;
      await getStoreImpl("beiqiang-events").setJSON(key, record, { onlyIfNew: true, cacheControl: null });
      return new Response(null, { status: 202, headers: { "Cache-Control": "no-store" } });
    } catch (error) {
      console.error("Event persistence failed", error);
      return new Response(null, { status: 503 });
    }
  };
}

export const onRequestPost = wrapUnifiedHandler(createEventsHandler());
