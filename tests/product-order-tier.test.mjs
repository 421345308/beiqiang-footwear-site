import assert from "node:assert/strict";
import test from "node:test";
import { products } from "../app/data/products.ts";
import { fobReferencePrices } from "../app/data/fob-reference-prices.ts";
import { productColours } from "../app/lib/product-colours.ts";
import { orderTiers, orderTierLabel, readTierQuote, tierQuoteHref } from "../app/lib/product-order-tier.ts";
import { validateInquiry } from "../edgeone-deploy/cloud-functions/api/inquiries.js";

test("FOB references point to published styles and their exact Alibaba listing", () => {
  for (const [code, reference] of Object.entries(fobReferencePrices)) {
    const product = products.find(item => item.code === code);
    assert.ok(product, code);
    if (reference.listingId) assert.equal(reference.listingId, product.alibabaProductId, code);
    let previous = 0;
    for (const { minQty, priceUsd } of reference.tiers) {
      assert.ok(Number.isInteger(minQty) && minQty > previous && Number.isFinite(priceUsd) && priceUsd > 0, code);
      previous = minQty;
    }
  }
  assert.deepEqual(fobReferencePrices.BQ1009.tiers.map(t => t.priceUsd), [10.14, 9.46, 8.79]);
  assert.equal(fobReferencePrices["BQ-W5998"], undefined);
});

test("order tiers reflect 2 / 50–100 / 300 commercial ladder and reach the inquiry cleanly", () => {
  assert.deepEqual(orderTiers.map(t => t.pairs), [2, 50, 300]);
  const product = products.find(p => p.code === "BQ1009");
  const colour = productColours(product)[0];
  for (const locale of ["en", "de", "es", "fr", "zh"]) {
    let current = [];
    for (const [i, tier] of orderTiers.entries()) {
      const url = new URL(tierQuoteHref(product.code, i, colour.id, locale), "http://localhost");
      assert.equal(url.pathname, (locale === "en" ? "" : "/" + locale) + "/request-quote/");
      const result = readTierQuote(url, current, products);
      assert.equal(result.lines.length, 1);
      const [line] = result.lines;
      assert.equal(line.orderTier, tier.id);
      assert.equal(line.quantity, String(tier.pairs));
      assert.equal(line.colors, colour.name);
      assert.ok(orderTierLabel(line.orderTier, locale).includes(String(tier.pairs)));
      if (current.length) assert.equal(line.notes, "Buyer packaging artwork");
      current = [{ ...line, notes: "Buyer packaging artwork" }];
      const payload = {
        name: "Buyer", company: "Test company", email: "buyer@example.com", market: "DE",
        consent: true, formStartedAt: Date.now() - 5000, quantity: "650", styleCode: product.code,
        items: [{ ...line, quantity: "650" }],
      };
      const { inquiry } = validateInquiry(payload);
      assert.equal(inquiry.items[0].orderTier, tier.id);
      assert.equal(inquiry.items[0].quantity, "650");
    }
  }
});

test("invalid tier links and a full list preserve the existing request", () => {
  const current = products.slice(0, 12).map(p => ({ code: p.code, colors: "", quantity: "24" }));
  const product = products[12];
  const url = new URL(tierQuoteHref(product.code, 0, "", "en"), "http://localhost");
  assert.deepEqual(readTierQuote(url, current, products), { lines: current, full: true });
  url.searchParams.set("orderTier", "unknown");
  assert.equal(readTierQuote(url, current, products), null);
});

test("custom colorway OEM counts 300 pairs per selected colour and retains a larger buyer quantity", () => {
  const product = products.find(p => p.code === "BQ009");
  const [first, second] = productColours(product);
  const url = new URL(tierQuoteHref(product.code, 2, first.id, "en"), "http://localhost");
  const current = readTierQuote(url, [], products).lines;
  assert.equal(current[0].quantity, "300");
  url.searchParams.set("colour", second.id);
  const updated = readTierQuote(url, current, products).lines;
  assert.equal(updated[0].quantity, "600");
  assert.equal(readTierQuote(url, [{ ...updated[0], quantity: "800" }], products).lines[0].quantity, "800");
});
