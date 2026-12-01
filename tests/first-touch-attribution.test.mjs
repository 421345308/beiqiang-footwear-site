import assert from "node:assert/strict";
import test from "node:test";
import { getAttribution, setAnalyticsConsent, trackEvent } from "../app/lib/tracking.ts";

function storage() {
  const values = new Map();
  return {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: key => values.delete(key),
  };
}

test("a collection visit retains its first consented source and landing page through quoting", async t => {
  const browser = { location: new URL("https://example.test/collections/knit/?utm_source=alibaba&utm_campaign=knit&extra=some-value"), dispatchEvent() {} };
  const local = storage();
  const session = storage();
  const events = [];
  for (const [name, value] of Object.entries({
    window: browser, localStorage: local, sessionStorage: session,
    document: { referrer: "https://www.alibaba.com/search?unrelated=value" },
    navigator: { sendBeacon: (path, body) => { events.push({ path, body }); return true; } },
  })) {
    const original = Object.getOwnPropertyDescriptor(globalThis, name);
    Object.defineProperty(globalThis, name, { configurable: true, value });
    t.after(() => { if (original) Object.defineProperty(globalThis, name, original); else delete globalThis[name]; });
  }

  assert.equal(getAttribution().landingPage, "");
  assert.equal(session.getItem("beiqiang_first_touch"), null);
  setAnalyticsConsent(true);
  browser.location = new URL("https://example.test/products/bq032/?utm_source=internal");
  trackEvent("product_view");
  const payload = JSON.parse(await events[0].body.text());
  assert.equal(payload.page, "/products/bq032/");
  assert.equal(payload.attribution.landingPage, "/collections/knit/");
  assert.equal(payload.attribution.utmSource, "alibaba");
  assert.equal(payload.attribution.utmCampaign, "knit");
  assert.equal(payload.attribution.referrer, "https://www.alibaba.com");
  browser.location = new URL("https://example.test/request-quote/");
  assert.deepEqual(getAttribution(), payload.attribution);
  setAnalyticsConsent(false);
  trackEvent("quote_builder_view");
  assert.equal(events.length, 1);
  assert.equal(session.getItem("beiqiang_first_touch"), null);

  browser.location = new URL("https://example.test/zh/inquiry-status/?ref=private");
  setAnalyticsConsent(true);
  assert.equal(session.getItem("beiqiang_first_touch"), null);
  browser.location = new URL("https://example.test/zh/products/bq032/");
  document.referrer = "https://example.test/zh/inquiry-status/";
  session.setItem("beiqiang_first_touch", "broken");
  assert.equal(getAttribution().landingPage, "/zh/products/bq032/");
  assert.equal(getAttribution().referrer, "");
});
