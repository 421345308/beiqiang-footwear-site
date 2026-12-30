import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { productCount } from "../app/data/catalog-meta.ts";
import { products } from "../app/data/products.ts";

test("published codes remain in both catalogue indexes without a total in the buyer labels", async () => {
  assert.equal(products.length, productCount);
  for (const [prefix, indexLabel] of [["", "Browse all product codes"], ["zh/", "查看全部款号索引"]]) {
    const html = await readFile(new URL(`../edgeone-export-v1/${prefix}products/index.html`, import.meta.url), "utf8");
    assert.ok(html.includes(`<summary>${indexLabel}</summary>`));
    assert.ok(html.includes("2 / 50–100 / 300"));
    const links = new Set(Array.from(html.matchAll(/href="([^"]+)"/g), match => match[1].replace(/\/$/, "")));
    for (const product of products) assert.ok(links.has(`/${prefix}products/${product.slug}`), product.code);
  }
});
