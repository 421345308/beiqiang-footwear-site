import assert from "node:assert/strict";
import test from "node:test";
import { createInquiryHandler, isAllowedOrigin, validateInquiry } from "../edgeone-deploy/cloud-functions/api/inquiries.js";
import { FINDER_STYLE_CODES } from "../edgeone-deploy/cloud-functions/api/catalog-style-codes.js";

function validPayload(overrides = {}) {
  return {
    name: "Jane Buyer",
    company: "Example Imports",
    buyerType: "Importer / wholesaler",
    market: "United States / wholesale",
    quantity: "600 pairs",
    email: "jane@example.com",
    whatsapp: "+1 555 0100",
    requirements: "Please discuss white and black samples.",
    website: "",
    consent: true,
    styleCode: "BQ001",
    styleLabel: "BQ001 — Wide Toe Box Knit Slip-On",
    context: "product",
    page: "/products/bq001/",
    formStartedAt: Date.now() - 5000,
    attribution: { utmSource: "linkedin", utmMedium: "outreach", utmCampaign: "us_importers" },
    ...overrides,
  };
}

test("validates a qualified B2B inquiry", () => {
  const result = validateInquiry(validPayload({ preferredContactMethod: "whatsapp", preferredResponseLanguage: "de", buyerTimezone: "Berlin CET / UTC+1", preferredContactWindow: "Weekdays 09:00-12:00" }));
  assert.equal(result.error, undefined);
  assert.equal(result.inquiry.styleCode, "BQ001");
  assert.equal(result.inquiry.attribution.utmSource, "linkedin");
  assert.equal(result.inquiry.preferredContactMethod, "whatsapp");
  assert.equal(result.inquiry.preferredResponseLanguage, "de");
  assert.equal(result.inquiry.buyerTimezone, "Berlin CET / UTC+1");
});

test("keeps a bounded product-finder brief only for styles in the submitted quote", () => {
  const result = validateInquiry(validPayload({ styleCode: "BQ001, BQ009", finderBrief: { mode: "matched_shortlist", buyerChannel: "online_seller", priority: "easy_on", closure: "Slip-On", styleCodes: ["bq001", "BQ999", "BQ009"], inventedCapability: "confirmed" } }));
  assert.equal(result.error, undefined);
  assert.deepEqual(result.inquiry.finderBrief, { mode: "matched_shortlist", buyerChannel: "online_seller", priority: "easy_on", closure: "Slip-On", styleCodes: ["BQ001", "BQ009"] });
  assert.equal("inventedCapability" in result.inquiry.finderBrief, false);
  const unsafe = validateInquiry(validPayload({ finderBrief: { buyerChannel: "consumer", priority: "bestseller", closure: "zip", styleCodes: ["BQ001"] } }));
  assert.equal(unsafe.inquiry.finderBrief, null);
});

test("preserves a dial-closure preference with a selected product in the inquiry", () => {
  const finderBrief = { mode: "matched_shortlist", buyerChannel: "online_seller", priority: "open", closure: "Dial", styleCodes: ["BQ-LQ02503"] };
  const result = validateInquiry(validPayload({ styleCode: "BQ-LQ02503", finderBrief }));
  assert.equal(result.error, undefined);
  assert.deepEqual(result.inquiry.finderBrief, finderBrief);
});

test("keeps a bounded human shortlist request without inventing a product match", () => {
  const result = validateInquiry(validPayload({ styleCode: "CATALOG-2026", context: "sourcing_review", finderBrief: { mode: "human_review", buyerChannel: "brand_private_label", priority: "kids", closure: "Slip-On", styleCodes: ["BQ004", "BQ999"] } }));
  assert.equal(result.error, undefined);
  assert.deepEqual(result.inquiry.finderBrief, { mode: "human_review", buyerChannel: "brand_private_label", priority: "kids", closure: "Slip-On", styleCodes: ["BQ004"] });
  const empty = validateInquiry(validPayload({ styleCode: "CATALOG-2026", finderBrief: { mode: "human_review", buyerChannel: "sourcing_agent", priority: "cold_weather", closure: "Lace-Up", styleCodes: [] } }));
  assert.deepEqual(empty.inquiry.finderBrief.styleCodes, []);
  const wrongProduct = validateInquiry(validPayload({ styleCode: "BQ001", finderBrief: { mode: "human_review", buyerChannel: "sourcing_agent", priority: "open", closure: "any", styleCodes: [] } }));
  assert.equal(wrongProduct.inquiry.finderBrief, null);
});

test("accepts a direct reference inquiry without a catalogue SKU or finder results", () => {
  const result = validateInquiry(validPayload({
    styleCode: "CATALOG-2026", styleLabel: "Footwear sourcing consultation",
    context: "sourcing_review", quantity: "To discuss", finderBrief: null,
    requirements: "Reference: https://example.com/shoe. Please discuss feasibility before a sample.",
  }));
  assert.equal(result.error, undefined);
  assert.equal(result.inquiry.context, "sourcing_review");
  assert.equal(result.inquiry.styleCode, "CATALOG-2026");
  assert.equal(result.inquiry.finderBrief, null);
  assert.equal(result.inquiry.quantity, "To discuss");
  assert.match(result.inquiry.requirements, /example.com\/shoe/);
});

test("sanitizes a multi-style technical quote request", () => {
  const result = validateInquiry(validPayload({
    styleCode: "BQ001, BQ009", context: "quote_list", projectPath: "technical_development",
    sampleQuantity: "2 pairs", bulkQuantity: "800 pairs", buyerTargetCost: "USD 9.50/pair FOB target\0", existingSole: "No, new tooling may be required",
    preferredTradeTerm: "DDP_request", deliveryDestination: "US, CA 92335 / FBA code pending", deliveryTiming: "Arrival before 2026-11-15",
    sourcingProgram: "oem-knit-shoes",
    changesRequired: "New last and outsole review", targetValues: "Buyer target only; hardness to be reviewed", ndaRequired: "Yes",
    items: [{ code: "BQ001", sourceModel: "BQ-001", name: "Wide Toe Box Knit Slip-On", quantity: "400", colors: "Black", sizes: "EU 36-46", notes: "Logo discussion" }, { code: "BQ009", quantity: "400" }],
  }));
  assert.equal(result.error, undefined);
  assert.equal(result.inquiry.projectPath, "technical_development");
  assert.equal(result.inquiry.items.length, 2);
  assert.equal(result.inquiry.items[0].quantity, "400");
  assert.equal(result.inquiry.preferredTradeTerm, "DDP_request");
  assert.equal(result.inquiry.buyerTargetCost, "USD 9.50/pair FOB target");
  assert.match(result.inquiry.deliveryDestination, /CA 92335/);
  assert.equal(result.inquiry.sourcingProgram, "oem-knit-shoes");
});

test("accepts BQ031 as a real catalogue candidate in the product-finder brief", () => {
  const result = validateInquiry(validPayload({ styleCode: "BQ031", finderBrief: { mode: "matched_shortlist", buyerChannel: "importer_wholesaler", priority: "open", closure: "Lace-Up", styleCodes: ["BQ031"] } }));
  assert.deepEqual(result.inquiry.finderBrief.styleCodes, ["BQ031"]);
});

test("excludes held-source codes from a valid catalogue shortlist", () => {
  const result = validateInquiry(validPayload({ styleCode: "BQ031", finderBrief: { mode: "matched_shortlist", buyerChannel: "importer_wholesaler", priority: "breathable_lace_up", closure: "Lace-Up", styleCodes: ["BQ061", "BQ031"] } }));
  assert.deepEqual(result.inquiry.finderBrief.styleCodes, ["BQ031"]);
});

test("preserves an approved sourcing-resource origin in the commercial record", () => {
  const result = validateInquiry(validPayload({ sourcingProgram: "resource-footwear-rfq-checklist" }));
  assert.equal(result.error, undefined); assert.equal(result.inquiry.sourcingProgram, "resource-footwear-rfq-checklist");
  for (const program of [
    "amazon-fba-shopify-shoe-supplier",
    "mens-knit-dress-oxford-shoes-wholesale",
    "water-repellent-standing-work-shoes-oem",
    "resource-china-flyknit-shoe-manufacturing-cost-moq-guide",
    "quick-inquiry",
    "wide-toe-hero",
  ]) {
    const accepted = validateInquiry(validPayload({ sourcingProgram: program }));
    assert.equal(accepted.error, undefined);
    assert.equal(accepted.inquiry.sourcingProgram, program);
  }
  const unsafe = validateInquiry(validPayload({ sourcingProgram: "resource-invented-page" })); assert.equal(unsafe.inquiry.sourcingProgram, "");
});

test("catalogue style-code whitelist includes all 189 live codes including BQ-OX01 and BQ-WK01", () => {
  assert.equal(FINDER_STYLE_CODES.size, 189);
  assert.equal(FINDER_STYLE_CODES.has("BQ-OX01"), true);
  assert.equal(FINDER_STYLE_CODES.has("BQ-WK01"), true);
  const result = validateInquiry(validPayload({
    styleCode: "BQ-OX01, BQ-WK01",
    finderBrief: { mode: "matched_shortlist", buyerChannel: "brand_private_label", priority: "open", closure: "any", styleCodes: ["BQ-OX01", "BQ-WK01"] },
  }));
  assert.equal(result.error, undefined);
  assert.deepEqual(result.inquiry.finderBrief.styleCodes, ["BQ-OX01", "BQ-WK01"]);
});

test("accepts low-friction 4-field quick inquiries while still enforcing anti-bot, consent and contact checks", () => {
  const now = Date.now();
  const quick = validateInquiry({
    context: "quick_inquiry",
    sourcingProgram: "quick-inquiry",
    email: "buyer@fba-brand.com",
    market: "United States",
    requirements: "50-100 pairs custom logo wide-toe slip-on",
    consent: true,
    formStartedAt: now - 4000,
    page: "/request-quote/",
  }, now);
  assert.equal(quick.error, undefined);
  assert.equal(quick.inquiry.name, "B2B Buyer");
  assert.equal(quick.inquiry.company, "United States");
  assert.equal(quick.inquiry.market, "United States");
  assert.equal(quick.inquiry.styleCode, "CATALOG-2026");
  assert.equal(quick.inquiry.quantity, "To discuss");

  const dockWhatsappOnly = validateInquiry({
    context: "quick_inquiry",
    whatsapp: "+44 7700 900123",
    requirements: "2-pair sample BQ002 UK",
    consent: true,
    formStartedAt: now - 4000,
    page: "/products/bq002/",
  }, now);
  assert.equal(dockWhatsappOnly.error, undefined);
  assert.equal(dockWhatsappOnly.inquiry.name, "B2B Buyer");
  assert.equal(dockWhatsappOnly.inquiry.company, "To confirm");
  assert.equal(dockWhatsappOnly.inquiry.market, "To confirm");
  assert.equal(dockWhatsappOnly.inquiry.styleCode, "CATALOG-2026");
  assert.equal(dockWhatsappOnly.inquiry.quantity, "To discuss");

  const emptyQuoteList = validateInquiry({
    context: "quote_list",
    email: "ops@eu-store.de",
    market: "Germany",
    consent: true,
    formStartedAt: now - 4000,
    items: [],
  }, now);
  assert.equal(emptyQuoteList.error, undefined);
  assert.equal(emptyQuoteList.inquiry.styleCode, "CATALOG-2026");
  assert.equal(emptyQuoteList.inquiry.name, "B2B Buyer");
  assert.equal(emptyQuoteList.inquiry.company, "Germany");
  assert.equal(emptyQuoteList.inquiry.quantity, "To discuss");

  const sampleReq = validateInquiry({
    context: "sample_request",
    email: "founder@shoebrand.com",
    sampleQuantity: "2 pairs",
    consent: true,
    formStartedAt: now - 4000,
  }, now);
  assert.equal(sampleReq.error, undefined);
  assert.equal(sampleReq.inquiry.quantity, "2 pairs");
  assert.equal(sampleReq.inquiry.styleCode, "CATALOG-2026");

  // Hard anti-spam, anti-bot, consent and reply-channel gates still apply strictly.
  assert.deepEqual(validateInquiry({ context: "quick_inquiry", email: "a@b.com", consent: true, website: "https://spam.example", formStartedAt: now - 4000 }, now), { spam: true });
  assert.match(validateInquiry({ context: "quick_inquiry", email: "a@b.com", consent: true, formStartedAt: now - 500 }, now).error, /review the form/i);
  assert.match(validateInquiry({ context: "quick_inquiry", email: "a@b.com", consent: false, formStartedAt: now - 4000 }, now).error, /agree/i);
  assert.match(validateInquiry({ context: "quick_inquiry", consent: true, formStartedAt: now - 4000 }, now).error, /email address or WhatsApp/i);
  assert.match(validateInquiry({ context: "sourcing_review", email: "a@b.com", consent: true, formStartedAt: now - 4000 }, now).error, /required sourcing details/i);
});

test("keeps every published buyer guide attributable in the commercial record", async () => {
  const { buyerResources } = await import("../app/data/resources.ts");
  for (const resource of buyerResources) {
    const program = `resource-${resource.slug}`;
    const result = validateInquiry(validPayload({ sourcingProgram: program }));
    assert.equal(result.inquiry.sourcingProgram, program, `${resource.slug} lost its inquiry attribution; add ${program} to SOURCING_PROGRAMS`);
  }
});

test("preserves only approved collection origins in the commercial record", () => {
  const result = validateInquiry(validPayload({ sourcingProgram: "collection-knit-slip-on" }));
  assert.equal(result.error, undefined); assert.equal(result.inquiry.sourcingProgram, "collection-knit-slip-on");
  const seasonal = validateInquiry(validPayload({ sourcingProgram: "collection-fleece-lined-shoes" }));
  assert.equal(seasonal.error, undefined); assert.equal(seasonal.inquiry.sourcingProgram, "collection-fleece-lined-shoes");
  const unsafe = validateInquiry(validPayload({ sourcingProgram: "collection-invented" })); assert.equal(unsafe.inquiry.sourcingProgram, "");
});

test("sanitizes a buyer-target adaptation brief without confirming feasibility", () => {
  const result = validateInquiry(validPayload({ projectPath: "base_style_adaptation", adaptationBrief: { intent: "private_label", artworkStatus: "vector_ready", brandingPlacement: "Outer upper and insole\0", colorDirection: "Buyer target: navy reference", packingLabeling: "Buyer target: branded box and barcode", untrustedCapability: "confirmed" } }));
  assert.equal(result.error, undefined); assert.deepEqual(result.inquiry.adaptationBrief, { intent: "private_label", artworkStatus: "vector_ready", brandingPlacement: "Outer upper and insole", colorDirection: "Buyer target: navy reference", packingLabeling: "Buyer target: branded box and barcode" }); assert.equal("untrustedCapability" in result.inquiry.adaptationBrief, false);
  const unsafe = validateInquiry(validPayload({ projectPath: "base_style_adaptation", adaptationBrief: { intent: "guaranteed_customization", artworkStatus: "approved" } })); assert.equal(unsafe.inquiry.adaptationBrief.intent, "not_sure"); assert.equal(unsafe.inquiry.adaptationBrief.artworkStatus, "not_applicable");
  const standard = validateInquiry(validPayload({ projectPath: "standard_inquiry", adaptationBrief: { intent: "private_label", artworkStatus: "vector_ready" } })); assert.equal(standard.inquiry.adaptationBrief, null);
});

test("allows only Beiqiang production and EdgeOne deployment origins", () => {
  assert.equal(isAllowedOrigin("https://www.beiqiang.online"), true);
  assert.equal(isAllowedOrigin("https://beiqiang-footwear-dpuc92ktg97f.edgeone.dev"), true);
  assert.equal(isAllowedOrigin("https://example.com"), false);
});

test("rejects requests without a reply channel or consent", () => {
  assert.match(validateInquiry(validPayload({ email: "", whatsapp: "" })).error, /email address or WhatsApp/i);
  assert.match(validateInquiry(validPayload({ consent: false })).error, /agree/i);
  assert.match(validateInquiry(validPayload({ preferredTradeTerm: "DDP_request", deliveryDestination: "" })).error, /delivery destination/i);
  assert.match(validateInquiry(validPayload({ email: "", preferredContactMethod: "email" })).error, /provide an email address/i);
  assert.match(validateInquiry(validPayload({ whatsapp: "", preferredContactMethod: "whatsapp" })).error, /provide a WhatsApp number/i);
});

test("drops unsupported response-preference enum values while keeping optional buyer scheduling notes bounded", () => {
  const result = validateInquiry(validPayload({ preferredContactMethod: "telegram", preferredResponseLanguage: "invented", buyerTimezone: `UTC${"x".repeat(100)}`, preferredContactWindow: `morning${"y".repeat(200)}` }));
  assert.equal(result.error, undefined);
  assert.equal(result.inquiry.preferredContactMethod, "");
  assert.equal(result.inquiry.preferredResponseLanguage, "");
  assert.equal(result.inquiry.buyerTimezone.length, 80);
  assert.equal(result.inquiry.preferredContactWindow.length, 160);
});

test("quietly accepts the honeypot without storing a lead", async () => {
  let writes = 0;
  const handler = createInquiryHandler({ getStoreImpl: () => ({ setJSON: async () => { writes += 1; } }) });
  const request = new Request("https://www.beiqiang.online/api/inquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: "https://www.beiqiang.online" },
    body: JSON.stringify(validPayload({ website: "spam.example" })),
  });
  const result = await handler({ request, env: {}, clientIp: "127.0.0.1", uuid: "test" });
  assert.equal(result.status, 202);
  assert.equal(writes, 0);
});

test("does not attempt notification if the initial inquiry cannot be saved", async () => {
  let sends = 0;
  const handler = createInquiryHandler({
    getStoreImpl: () => ({ setJSON: async () => { throw new Error("fixture storage failure"); } }),
    createTransportImpl: () => ({ sendMail: async () => { sends += 1; } }),
  });
  const request = new Request("https://www.beiqiang.online/api/inquiries", {
    method: "POST", headers: { "Content-Type": "application/json", Origin: "https://www.beiqiang.online" },
    body: JSON.stringify(validPayload()),
  });
  const result = await handler({ request, env: { SMTP_PASS: "fixture-only" } });
  assert.equal(result.status, 503);
  assert.equal(sends, 0);
});

test("notification flags merge with an inquiry updated while mail was being sent", async () => {
  let stored, patchCount = 0, sends = 0;
  const store = {
    setJSON: async (_key, value) => { stored = structuredClone(value); },
    patchJSON: async (_key, fields) => { patchCount += 1; stored = { ...stored, ...fields }; },
  };
  const handler = createInquiryHandler({
    getStoreImpl: () => store,
    createTransportImpl: () => ({ sendMail: async () => {
      sends += 1;
      if (sends === 1) stored.internalNote = "Saved by the operator while SMTP was running";
    } }),
  });
  const request = new Request("https://www.beiqiang.online/api/inquiries", {
    method: "POST", headers: { "Content-Type": "application/json", Origin: "https://www.beiqiang.online" },
    body: JSON.stringify(validPayload()),
  });
  const result = await handler({ request, env: { SMTP_PASS: "fixture-only" } });
  assert.equal(result.status, 201);
  assert.equal(sends, 2);
  assert.equal(patchCount, 1);
  assert.equal(stored.internalNote, "Saved by the operator while SMTP was running");
  assert.equal(stored.notificationSent, true);
  assert.equal(stored.buyerConfirmationSent, true);
});

test("persists a valid inquiry before returning success", async () => {
  const writes = [];
  const handler = createInquiryHandler({ getStoreImpl: () => ({ setJSON: async (key, value) => writes.push({ key, value }) }) });
  const request = new Request("https://www.beiqiang.online/api/inquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: "https://www.beiqiang.online" },
    body: JSON.stringify(validPayload()),
  });
  const result = await handler({ request, env: {}, clientIp: "127.0.0.1", uuid: "test-request" });
  const body = await result.json();
  assert.equal(result.status, 201);
  assert.equal(body.ok, true);
  assert.match(body.reference, /^BQ-\d{8}-[A-F0-9]{8}$/);
  assert.match(body.accessCode, /^[A-F0-9]{20}$/);
  assert.equal(writes.length, 1);
  assert.equal(writes[0].value.company, "Example Imports");
  assert.equal(writes[0].value.status, "new");
  assert.equal(writes[0].value.pipelineHistory[0].to, "new");
  assert.equal(writes[0].value.accessTokenHash.length, 64);
  assert.notEqual(writes[0].value.accessTokenHash, body.accessCode);
});

const botUrl = "https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=test-only";

async function submitWithBot(env, fetchImpl, overrides = {}) {
  let stored;
  const handler = createInquiryHandler({
    getStoreImpl: () => ({
      setJSON: async (_key, record) => { stored = structuredClone(record); },
      patchJSON: async (_key, fields) => { Object.assign(stored, fields); },
    }),
    createTransportImpl: () => ({ sendMail: async () => {} }),
    fetchImpl,
  });
  const payload = validPayload(overrides);
  const request = new Request("https://www.beiqiang.online/api/inquiries", {
    method: "POST", body: JSON.stringify(payload),
  });
  const result = await handler({ request, env });
  assert.equal(result.status, 201);
  const { reference } = await result.json();
  assert.equal(stored.reference, reference);
  return { stored, payload };
}

test("missing and invalid WeCom endpoints skip fetch", async () => {
  for (const url of [undefined, "invalid", botUrl.replace("https:", "http:"),
    botUrl.replace("qq.com", "qq.com.example.org"), botUrl.replace("/send", "/other"),
    botUrl.replace("test-only", "%20"), botUrl.split("?")[0], botUrl.replace(".com/", ".com:8443/")]) {
    let calls = 0;
    const { stored } = await submitWithBot({ WECOM_WEBHOOK_URL: url }, async () => { calls++; });
    assert.equal(calls, 0);
    assert.equal(stored.wecomNotificationSent, false);
  }
});

test("WeCom receives a bounded markdown summary even with SMTP disabled", async () => {
  const calls = [];
  const { stored, payload } = await submitWithBot({ WECOM_WEBHOOK_URL: botUrl }, async (url, options) => {
    calls.push({ url, options });
    return Response.json({ errcode: 0 });
  }, { requirements: "  " + "x".repeat(401), preferredTradeTerm: "FOB", deliveryDestination: "Shanghai" });
  assert.equal(calls.length, 1);
  const [{ url, options }] = calls;
  assert.equal(url, botUrl);
  assert.equal(options.method, "POST");
  assert.equal(options.redirect, "error");
  assert.ok(options.signal instanceof AbortSignal);
  assert.equal(new Headers(options.headers).get("content-type"), "application/json");
  const { msgtype, markdown } = JSON.parse(options.body);
  assert.equal(msgtype, "markdown");
  for (const value of [stored.reference, payload.styleCode, payload.styleLabel, payload.company, payload.name,
    payload.market, payload.quantity, payload.email, payload.whatsapp, payload.preferredTradeTerm,
    payload.deliveryDestination, "https://www.beiqiang.online/admin/inquiries/"]) {
    assert.ok(markdown.content.includes(value), value);
  }
  assert.match(markdown.content, /^Requirements: x{400}$/m);
  assert.equal(stored.wecomNotificationSent, true);
  assert.equal(stored.notificationSent, false);
});

for (const [reason, fetchImpl] of [
  ["HTTP 500", async () => new Response(null, { status: 500 })],
  ["timeout rejection", async () => { throw new DOMException("Timed out", "TimeoutError"); }],
  ["bot error", async () => Response.json({ errcode: 93000 })],
]) {
  test(`WeCom ${reason} preserves the inquiry and SMTP outcomes`, async () => {
    let calls = 0;
    const { stored } = await submitWithBot({ WECOM_WEBHOOK_URL: botUrl, SMTP_PASS: "fixture" }, (...args) => {
      calls++;
      return fetchImpl(...args);
    });
    assert.equal(calls, 1);
    assert.equal(stored.wecomNotificationSent, false);
    assert.equal(stored.notificationSent, true);
    assert.equal(stored.buyerConfirmationSent, true);
  });
}

test("sends separate internal and buyer receipt messages without confirming commercial terms", async () => {
  const mails = []; const writes = [];
  const handler = createInquiryHandler({
    getStoreImpl: () => ({ setJSON: async (key, value) => writes.push({ key, value: { ...value } }) }),
    createTransportImpl: () => ({ sendMail: async (mail) => { mails.push(mail); } }),
  });
  const request = new Request("https://www.beiqiang.online/api/inquiries", { method: "POST", headers: { "Content-Type": "application/json", Origin: "https://www.beiqiang.online" }, body: JSON.stringify(validPayload({ buyerTargetCost: "USD 9.50/pair FOB target", preferredContactMethod: "email", preferredResponseLanguage: "en", buyerTimezone: "New York ET", preferredContactWindow: "Weekdays after 10:00" })) });
  const result = await handler({ request, env: { SMTP_PASS: "test", SMTP_USER: "shepeiqiang@gmail.com" }, clientIp: "127.0.0.1" });
  const body = await result.json();
  assert.equal(result.status, 201); assert.equal(mails.length, 2); assert.equal(body.buyerConfirmationSent, true);
  assert.match(mails[1].text, /confirms receipt only/i); assert.match(mails[1].text, /remain subject to review and written confirmation/i);
  assert.match(mails[0].text, /Trade-term preference:/i); assert.match(mails[0].text, /Delivery destination:/i);
  assert.match(mails[0].text, /Preferred contact: email/i); assert.match(mails[0].text, /Buyer time zone \/ city: New York ET/i);
  assert.match(mails[0].text, /USD 9\.50\/pair FOB target.*buyer target only.*not a Beiqiang quotation/i);
  assert.match(mails[1].text, /USD 9\.50\/pair FOB target.*your target only.*not a Beiqiang quotation or acceptance/i);
  assert.equal(writes.at(-1).value.buyerConfirmationSent, true);
});
