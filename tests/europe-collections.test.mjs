import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { collections, products, productsInCollection } from "../app/data/products.ts";
import { requiresSampleCheck } from "../app/data/sample-availability.ts";
import { productMatchesCatalogDirection } from "../app/lib/catalog-filtering.ts";
import { coreEuropeCollectionSlugs, europeCollectionSlugs, publicLocales, supportsLocalePath } from "../app/lib/public-locales.ts";

const root = new URL("../edgeone-export-v1/", import.meta.url);
test("collection merchandising preserves every matching style and shows pending samples last", () => {
  for (const collection of collections) {
    const actual = productsInCollection(collection.slug);
    const eligible = products.filter(product => productMatchesCatalogDirection(product, collection.direction));
    assert.deepEqual(actual.map(p => p.code).sort(), eligible.map(p => p.code).sort());
    const firstPending = actual.findIndex(product => requiresSampleCheck(product.code));
    if (firstPending >= 0) assert.ok(actual.slice(firstPending).every(product => requiresSampleCheck(product.code)));
  }
  assert.deepEqual(productsInCollection("knit-slip-on").slice(0, 2).map(p => p.code), ["BQ037", "BQ053"]);
});
test("Mary Jane collection presents the style in five languages with a supported quote link", async () => {
  for (const locale of ["en", "zh", "de", "fr", "es"]) {
    const prefix = locale === "en" ? "" : `${locale}/`;
    const html = await readFile(new URL(`${prefix}collections/mary-jane-shoes/index.html`, root), "utf8");
    assert.match(html, /BQ1021/);
    assert.ok(html.includes(`/${prefix}request-quote/`));
    assert.doesNotMatch(html, /program=collection-mary-jane-shoes/);
  }
});
test("localized collection pages link to real products and have reciprocal search alternates", async () => {
  const sitemap = await readFile(new URL("sitemap.xml", root), "utf8");
  for (const slug of europeCollectionSlugs) {
    for (const locale of ["de", "fr", "es"]) {
      const path = `${locale}/collections/${slug}/`;
      const html = await readFile(new URL(`${path}index.html`, root), "utf8");
      assert.match(html, new RegExp(`<html lang="${locale}"`), path);
      assert.match(html, new RegExp(`https://www\\.beiqiang\\.online/${path}`), path);
      assert.match(html, new RegExp(`/${locale}/products/bq`, "i"), path);
      assert.match(html, /"@type":"CollectionPage"/);
      assert.match(html, /"@type":"ItemList"/);
      if (coreEuropeCollectionSlugs.includes(slug)) {
        assert.ok(sitemap.includes(`https://www.beiqiang.online/${path}`), path);
      } else {
        assert.ok(!sitemap.includes(`<loc>https://www.beiqiang.online/${path}</loc>`), `expected non-core ${path} excluded from sitemap`);
      }
      for (const item of publicLocales) {
        assert.ok(supportsLocalePath(`/collections/${slug}`, item.id));
        const localized = `${item.prefix}/collections/${slug}/`;
        assert.ok(html.includes(`href="https://www.beiqiang.online${localized}"`), `${path} → ${localized}`);
      }
    }
  }
  assert.equal(supportsLocalePath("/collections/mule-shoes/", "fr"), false);
});
