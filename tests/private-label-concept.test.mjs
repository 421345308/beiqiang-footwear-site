import assert from "node:assert/strict";
import test from "node:test";
import { products } from "../app/data/products.ts";
import { productNameZh } from "../app/data/products-zh.ts";
import { addConceptProductToQuote, PRIVATE_LABEL_CONCEPT_KEY, readPrivateLabelConcept, savePrivateLabelConcept } from "../app/lib/private-label-concept.ts";

function browserStorage(t) {
  for (const key of ["window", "CustomEvent", "localStorage"]) {
    const original = Object.getOwnPropertyDescriptor(globalThis, key);
    t.after(() => {
      if (original) Object.defineProperty(globalThis, key, original);
      else delete globalThis[key];
    });
  }
  const values = new Map();
  globalThis.window = { dispatchEvent() {} };
  globalThis.CustomEvent = class { constructor(type) { this.type = type; } };
  globalThis.localStorage = { getItem: (key) => values.get(key) ?? null, setItem: (key, value) => values.set(key, String(value)), removeItem: (key) => values.delete(key) };
  return values;
}

test("stores only a bounded private-label concept summary and never a logo file", (t) => {
  const values = browserStorage(t);
  savePrivateLabelConcept({ styleCode: "BQ001", styleSlug: "bq001", sourceModel: "BQ-001", styleName: "Wide Toe Box Knit Slip-On Walking Shoes", placement: "Outer upper", artworkStatus: "vector_ready", brandText: "BUYER BRAND", notes: "Reference color only", createdAt: "2026-08-28T10:00:00.000Z", logoData: "must-not-store" });
  const raw = values.get(PRIVATE_LABEL_CONCEPT_KEY);
  assert.doesNotMatch(raw, /must-not-store/);
  assert.deepEqual(readPrivateLabelConcept(), { styleCode: "BQ001", styleSlug: "bq001", sourceModel: "BQ-001", styleName: "Wide Toe Box Knit Slip-On Walking Shoes", placement: "Outer upper", artworkStatus: "vector_ready", brandText: "BUYER BRAND", notes: "Reference color only", createdAt: "2026-08-28T10:00:00.000Z" });
});

test("adds the selected product and buyer-target summary to the existing RFQ list", (t) => {
  const values = browserStorage(t);
  const concept = { styleCode: "BQ009", styleSlug: "bq009", sourceModel: "L1026", styleName: products[8].name, placement: "Tongue label", artworkStatus: "reference_only", brandText: "TEST", notes: "Buyer target only", createdAt: "2026-08-28T10:00:00.000Z" };
  addConceptProductToQuote(products[8], concept);
  const lines = JSON.parse(values.get("beiqiang_quote_list_v1"));
  assert.equal(lines.length, 1); assert.equal(lines[0].code, "BQ009"); assert.match(lines[0].notes, /Private-label concept target: Tongue label/); assert.match(lines[0].notes, /Buyer target only/);
});

test("keeps the same Chinese style name and placement when saving the RFQ draft", (t) => {
  const values = browserStorage(t);
  const product = products.find(item => item.code === "BQ001");
  const concept = { styleCode: product.code, styleSlug: product.slug, sourceModel: product.sourceModel, styleName: productNameZh(product), placement: "鞋舌标签", artworkStatus: "reference_only", brandText: "样例品牌", notes: "请先核包装", createdAt: "2026-08-28T10:00:00.000Z" };
  savePrivateLabelConcept(concept);
  addConceptProductToQuote(product, concept, "zh");
  addConceptProductToQuote(product, concept, "zh");

  assert.equal(readPrivateLabelConcept().placement, "鞋舌标签");
  const [line, duplicate] = JSON.parse(values.get("beiqiang_quote_list_v1"));
  assert.equal(duplicate, undefined);
  assert.equal(line.code, "BQ001");
  assert.equal(line.name, "宽鞋头针织套穿步行鞋");
  assert.equal(line.notes, "私标概念目标：鞋舌标签；品牌文字：样例品牌；请先核包装");
});
