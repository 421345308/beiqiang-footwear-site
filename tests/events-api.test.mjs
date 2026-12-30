import assert from "node:assert/strict";
import test from "node:test";
import { ALLOWED_EVENTS, createEventsHandler, sanitizeEventPayload } from "../edgeone-deploy/cloud-functions/api/events.js";

test("accepts the commercial funnel events used by the website", () => {
  for (const event of ["page_view", "page_landing", "catalog_pdf_download", "product_view", "product_compare", "product_spec_sheet_print", "product_share", "comparison_share", "comparison_open", "comparison_print", "form_start", "form_submit", "quick_quote_open", "quick_quote_submit", "whatsapp_click", "whatsapp_route_click", "quote_list_add", "quote_builder_view", "quote_list_remove", "quote_request_submit", "alibaba_click", "line_sheet_form_start", "line_sheet_request", "line_sheet_download", "sourcing_program_view", "sourcing_program_cta", "resource_view", "resource_cta", "resource_product_open", "collection_view", "collection_product_open", "collection_quote_cta", "private_label_studio_view", "private_label_concept_download", "private_label_concept_to_quote", "product_finder_view", "product_finder_result", "product_finder_to_compare", "product_finder_to_quote", "mobile_nav_open", "mobile_nav_link"]) assert.equal(ALLOWED_EVENTS.has(event), true, `${event} should be accepted`);
  const record = sanitizeEventPayload({ event: "quote_request_submit", page: "/request-quote/", details: { reference: "BQ-20260823-ABCDEF12", styleCount: 3, projectPath: "technical_development" }, attribution: { utmSource: "linkedin" } }, "2026-08-23T10:00:00.000Z");
  assert.equal(record.details.styleCount, 3); assert.equal(record.details.projectPath, "technical_development"); assert.equal(record.attribution.utmSource, "linkedin");
  const resource = sanitizeEventPayload({ event: "resource_cta", details: { context: "private-label-walking-shoes-sourcing-guide", linkType: "quote", unsafe: "must not persist" } }, "2026-08-23T10:00:00.000Z");
  assert.equal(resource.details.context, "private-label-walking-shoes-sourcing-guide"); assert.equal(resource.details.linkType, "quote"); assert.equal("unsafe" in resource.details, false);
  const share = sanitizeEventPayload({ event: "product_share", details: { styleCode: "BQ001", channel: "whatsapp", context: "product_detail", recipient: "buyer@example.com", message: "private" } }, "2026-08-23T10:00:00.000Z");
  assert.deepEqual({ styleCode: share.details.styleCode, channel: share.details.channel, context: share.details.context }, { styleCode: "BQ001", channel: "whatsapp", context: "product_detail" }); assert.equal("recipient" in share.details, false); assert.equal("message" in share.details, false);
  const collection = sanitizeEventPayload({ event: "collection_product_open", details: { context: "knit-slip-on", styleCode: "BQ001", buyerEmail: "must-not-store@example.com" } }, "2026-08-23T10:00:00.000Z");
  assert.deepEqual({ context: collection.details.context, styleCode: collection.details.styleCode }, { context: "knit-slip-on", styleCode: "BQ001" }); assert.equal("buyerEmail" in collection.details, false);
  const comparison = sanitizeEventPayload({ event: "comparison_share", details: { styleCodes: "bq009,BQ001,bad,BQ002,BQ030,BQ005", channel: "email", context: "catalog_en", buyerEmail: "must-not-store@example.com", note: "private" } }, "2026-08-23T10:00:00.000Z");
  assert.deepEqual({ styleCodes: comparison.details.styleCodes, channel: comparison.details.channel, context: comparison.details.context }, { styleCodes: "BQ009,BQ001,BQ002,BQ030", channel: "email", context: "catalog_en" }); assert.equal("buyerEmail" in comparison.details, false); assert.equal("note" in comparison.details, false);
});

test("strips query strings and normalizes referrers to origin for privacy-safe telemetry", () => {
  const landing = sanitizeEventPayload({
    event: "page_landing",
    page: "/products/bq002/?email=secret@example.com#section",
    details: { context: "wide-toe-hero", linkType: "context_dock" },
    attribution: {
      utmSource: "chatgpt.com",
      landingPage: "/products/bq002/?token=abc",
      referrer: "https://chatgpt.com/c/private-thread-id?q=shoes",
    },
  }, "2026-12-30T00:00:00.000Z");
  assert.equal(landing.page, "/products/bq002/");
  assert.equal(landing.attribution.landingPage, "/products/bq002/");
  assert.equal(landing.attribution.referrer, "https://chatgpt.com");

  const unsafeRef = sanitizeEventPayload({
    event: "whatsapp_route_click",
    attribution: { referrer: "https://user:pass@chatgpt.com/path" },
  }, "2026-12-30T00:00:00.000Z");
  assert.equal(unsafeRef.attribution.referrer, "");
});

test("returns 400 on empty or malformed JSON bodies instead of 503 and accepts valid lightweight events", async () => {
  const writes = [];
  const handler = createEventsHandler({
    getStoreImpl: () => ({ setJSON: async (key, value) => writes.push({ key, value }) }),
  });

  const emptyReq = new Request("https://www.beiqiang.online/api/events", {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: "https://www.beiqiang.online" },
    body: "",
  });
  const emptyRes = await handler({ request: emptyReq, uuid: "empty-test" });
  assert.equal(emptyRes.status, 400);
  assert.equal(writes.length, 0);

  const validReq = new Request("https://www.beiqiang.online/api/events", {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: "https://www.beiqiang.online" },
    body: JSON.stringify({
      event: "quick_quote_open",
      page: "/products/bq002/?utm_source=chatgpt.com",
      details: { context: "context_dock", styleCode: "BQ002" },
      attribution: { utmSource: "chatgpt.com", referrer: "https://chatgpt.com/c/123" },
    }),
  });
  const validRes = await handler({ request: validReq, uuid: "valid-test" });
  assert.equal(validRes.status, 202);
  assert.equal(writes.length, 1);
  assert.equal(writes[0].value.page, "/products/bq002/");
  assert.equal(writes[0].value.attribution.referrer, "https://chatgpt.com");
});

test("rejects unknown analytics events", () => {
  assert.equal(sanitizeEventPayload({ event: "collect_everything" }), null);
});
