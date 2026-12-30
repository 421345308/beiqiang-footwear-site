import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { factoryOrders } from "../app/data/factory-orders.ts";

const root = new URL("../", import.meta.url);

async function source(path) {
  return readFile(new URL(path, root), "utf8");
}

test("publishes aligned 2026-12-23 commercial tiers and export carton specs in both languages", async () => {
  const component = await source("app/components/CommercialStartingPoints.tsx");
  assert.match(component, /2-pair starting point/);
  assert.match(component, /USD 8–15 \/ pair/);
  assert.match(component, /50–100 \/ 300 pairs MOQ/);
  assert.match(component, /1–5 days/);
  assert.match(component, /25 pairs\/ctn/);
  assert.match(component, /69 × 59 × 33\.5 cm/);
  assert.match(component, /17 kg/);
  assert.match(component, /0\.1364 CBM/);
  assert.match(component, /agreed trade terms/);
  assert.match(component, /2 双起/);
  assert.match(component, /8–15美元 \/ 双/);
  assert.match(component, /50–100 双\/款 · 300 双\/色/);
  assert.match(component, /25 双\/箱/);
  assert.match(component, /69×59×33\.5 cm/);
  assert.match(component, /17 kg/);
  assert.match(component, /结合具体要求书面确认报价/);
});

test("enforces hard commercial redlines across CommercialStartingPoints and all 5 factoryOrders locales", async () => {
  const component = await source("app/components/CommercialStartingPoints.tsx");
  const allText = component + "\n" + JSON.stringify(factoryOrders);
  assert.doesNotMatch(allText, /InStock|"@type":\s*"Offer"|guaranteed delivery/i);
  assert.doesNotMatch(allText, /\bDDP\b|door-to-door|门到门/i);
  assert.doesNotMatch(allText, /Guangzhou|Yiwu|Shenzhen|广州|义乌|深圳/i);
  assert.doesNotMatch(allText, /500,000|1,000,000|1M pairs|million pairs|年产/i);
  assert.doesNotMatch(allText, /sample fee.{0,20}(?:refund|deduct|credit)|样费可退|抵扣样费/i);
  assert.doesNotMatch(allText, /300 pairs\/style|500 pairs\/colour|300 双\/款|500 双\/色|3–5 working days|3–5 个工作日/i);

  for (const locale of ["en", "zh", "de", "fr", "es"]) {
    const order = factoryOrders[locale];
    assert.equal(order.tiers.length, 3, locale);
    assert.match(order.tiers[0].detail, /1–5|1 à 5/, `${locale} tier 0 dispatch`);
    assert.match(order.tiers[1].minimum, /50–100/, `${locale} tier 1 MOQ`);
    assert.match(order.tiers[2].minimum, /300/, `${locale} tier 2 MOQ`);
    assert.match(order.delivery, /25.*69.*59.*33[.,]5.*17 kg/, `${locale} measured polybag carton`);
  }
});

test("places commercial starting points on buying-guide and quote-request paths", async () => {
  const paths = [
    "app/buyer-guide/page.tsx",
    "app/zh/buyer-guide/page.tsx",
    "app/request-quote/QuoteRequestBuilder.tsx",
    "app/zh/request-quote/ChineseQuoteRequestBuilder.tsx",
  ];
  for (const path of paths) {
    const page = await source(path);
    assert.match(page, /CommercialStartingPoints/, `${path} should show commercial screening references`);
  }
});
