import assert from "node:assert/strict";
import test from "node:test";
import { buildTrackedAcquisitionUrl, campaignSlug } from "../app/lib/acquisition-attribution.ts";
import { buildCommercialAnalytics } from "../edgeone-deploy/cloud-functions/api/admin/analytics.js";

test("builds a canonical campaign link without buyer identity fields", () => {
  const result = buildTrackedAcquisitionUrl({ channel: "linkedin", destination: "/products/bq009/", campaign: "BQ009 US Importers", content: "Message A" });
  const url = new URL(result); assert.equal(url.origin, "https://www.beiqiang.online"); assert.equal(url.pathname, "/products/bq009/"); assert.equal(url.searchParams.get("utm_source"), "linkedin"); assert.equal(url.searchParams.get("utm_medium"), "social_outreach"); assert.equal(url.searchParams.get("utm_campaign"), "bq009-us-importers"); assert.equal(url.searchParams.get("utm_content"), "message-a"); assert.equal(result.includes("buyer@example.com"), false);
});

test("rejects external destinations and short campaign codes", () => {
  assert.throws(() => buildTrackedAcquisitionUrl({ channel: "email", destination: "https://example.com", campaign: "valid-campaign" }), /destination/i);
  assert.throws(() => buildTrackedAcquisitionUrl({ channel: "email", destination: "//example.com", campaign: "valid-campaign" }), /destination/i);
  assert.throws(() => buildTrackedAcquisitionUrl({ channel: "email", destination: "/products/", campaign: "x" }), /at least 3/i);
  assert.equal(campaignSlug(" Buyer Name / BQ009 "), "buyer-name-bq009");
});

test("generates separate Facebook, Instagram and AI referral links", () => {
  for (const [channel, medium] of [["facebook", "social_content"], ["instagram", "social_content"], ["bing", "organic_search"], ["chatgpt", "ai_referral"], ["perplexity", "ai_referral"]]) {
    const url = new URL(buildTrackedAcquisitionUrl({ channel, destination: "/solutions/wholesale-walking-shoes/", campaign: "sourcing-range" }));
    assert.equal(url.searchParams.get("utm_source"), channel);
    assert.equal(url.searchParams.get("utm_medium"), medium);
  }
});

test("maps external AI hostname UTMs and cold_email UTMs to proper analytics channels", () => {
  const events = [
    { event: "page_landing", receivedAt: "2026-12-28T10:00:00Z", attribution: { utmSource: "chatgpt.com" } },
    { event: "page_landing", receivedAt: "2026-12-28T10:01:00Z", attribution: { utmSource: "chat.openai.com" } },
    { event: "page_landing", receivedAt: "2026-12-28T10:02:00Z", attribution: { utmSource: "perplexity.ai" } },
    { event: "page_landing", receivedAt: "2026-12-28T10:03:00Z", attribution: { utmSource: "claude.ai" } },
    { event: "page_landing", receivedAt: "2026-12-28T10:04:00Z", attribution: { utmSource: "gemini.google.com" } },
    { event: "page_landing", receivedAt: "2026-12-28T10:05:00Z", attribution: { utmSource: "cold_email", utmMedium: "followup" } },
  ];
  const result = buildCommercialAnalytics(events, [], { days: 30, now: new Date("2026-12-30T00:00:00Z") });
  const byChannel = Object.fromEntries(result.acquisitionChannels.map((row) => [row.channel, row.events]));
  assert.deepEqual(byChannel, { chatgpt: 2, perplexity: 1, claude: 1, gemini: 1, email: 1 });
});
