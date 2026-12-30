import test from "node:test";
import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import { middleware } from "../edgeone-deploy/middleware.js";
import { products } from "../app/data/products.ts";
import { publicLocales, localizedPath, wholesaleSlugs } from "../app/lib/public-locales.ts";
import { wholesaleCopy } from "../app/data/wholesale-solutions.ts";
import { wholesaleAssortment } from "../app/data/wholesale-assortment.ts";
import { documentedSizes } from "../app/lib/documented-sizes.ts";

const output = new URL("../edgeone-export-v1/", import.meta.url);
const origin = "https://www.beiqiang.online";
const readHtml = path => readFile(new URL(path.slice(1) + "index.html", output), "utf8");

const expectedBySlug = {
  "wide-toe-box-shoes-wholesale": ["BQ001", "BQ002", "BQ031"],
  "big-size-eu-48-mens-shoes-factory": ["BQ1003", "BQ-LQ2678", "BQ-LQ238"],
  "6e-wide-winter-boots-oem": ["BQ-LQ069", "BQ-LQ062-1", "BQ-LQ016"],
  "breathable-knit-walking-shoes-oem": ["BQ-9002", "BQ001", "BQ031", "BQ053", "BQ037"],
  "amazon-fba-shopify-shoe-supplier": ["BQ002", "BQ001", "BQ-OX01", "BQ-WK01", "BQ-9002", "BQ031"],
  "mens-knit-dress-oxford-shoes-wholesale": ["BQ-OX01", "BQ002", "BQ001", "BQ-9002", "BQ031", "BQ047"],
  "water-repellent-standing-work-shoes-oem": ["BQ-WK01", "BQ037", "BQ008", "BQ009", "BQ053", "BQ006"],
};

test("wholesaleCopy and wholesaleAssortment cover all 5 locales, FBA & blue-ocean slugs, and commercial redlines", () => {
  const fbaSlug = "amazon-fba-shopify-shoe-supplier";
  const oxfordSlug = "mens-knit-dress-oxford-shoes-wholesale";
  const workSlug = "water-repellent-standing-work-shoes-oem";
  for (const slug of [fbaSlug, oxfordSlug, workSlug]) {
    assert.ok(wholesaleSlugs.includes(slug), `public-locales.ts should register ${slug}`);
  }
  for (const { id } of publicLocales) {
    const localeCopy = wholesaleCopy[id];
    const fbaPage = localeCopy.pages[fbaSlug];
    assert.ok(fbaPage, `${id}: missing ${fbaSlug}`);
    assert.match(fbaPage.title + " " + fbaPage.intro, /Amazon|FBA|Shopify/i, `${id}: FBA/Shopify positioning`);
    assert.match(fbaPage.intro + " " + fbaPage.answer, /50–100/, `${id}: 50–100 Logo OEM tier`);
    assert.match(fbaPage.intro + " " + fbaPage.answer, /300/, `${id}: 300 colorway tier`);
    assert.match(fbaPage.intro + " " + fbaPage.answer, /25.*69.*59.*33[.,]5.*17 kg/, `${id}: 25-pair 17 kg OPP carton spec`);
    assert.match(fbaPage.intro + " " + fbaPage.answer, /20.*62.*42.*38.*12[.,]5 kg/, `${id}: 20-pair <25 in FBA carton spec`);
    assert.match(fbaPage.intro + " " + fbaPage.answer, /FNSKU/i, `${id}: FNSKU prep`);

    const oxPage = localeCopy.pages[oxfordSlug];
    assert.ok(oxPage && oxPage.specTable, `${id}: missing ${oxfordSlug} or specTable`);
    assert.match(oxPage.intro, /BQ-OX01/, `${id}: BQ-OX01 anchor`);
    assert.match(oxPage.intro + " " + JSON.stringify(oxPage.specTable), /38–47/, `${id}: EU 38–47 range`);

    const wkPage = localeCopy.pages[workSlug];
    assert.ok(wkPage && wkPage.specTable, `${id}: missing ${workSlug} or boundary comparison table`);
    assert.match(wkPage.intro, /BQ-WK01/, `${id}: BQ-WK01 anchor`);
    assert.match(JSON.stringify(wkPage.specTable), /ASTM.*EN ISO|EN ISO.*ASTM/i, `${id}: honest ASTM/EN ISO boundary table`);

    const serialized = JSON.stringify(localeCopy);
    assert.doesNotMatch(serialized, /\bDDP\b|door-to-door|门到门/i, `${id}: no DDP promise`);
    assert.doesNotMatch(serialized, /Guangzhou|Yiwu|Shenzhen|广州|义乌|深圳/i, `${id}: no China city list`);
    assert.doesNotMatch(serialized, /500,000|1,000,000|million pairs|年产/i, `${id}: no annual output number`);
    assert.doesNotMatch(serialized, /orthopedic|medical/i, `${id}: no medical/orthopedic claim`);
  }
  for (const slug of [fbaSlug, oxfordSlug, workSlug]) {
    const items = wholesaleAssortment(slug).map(item => item.code);
    for (const code of expectedBySlug[slug]) {
      assert.ok(items.includes(code), `${slug}: missing flagship ${code}`);
    }
  }
});

test("EdgeOne redirects exported aliases once, retaining the raw query on GET and HEAD", async () => {
  const xml = await readFile(new URL("sitemap.xml", output), "utf8");
  for (const [, canonical] of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    if (new URL(canonical).pathname === "/") continue;
    const query = "?sku=black%2Fwhite&k=1&k=2&flag&space=a%20b&plus=a+b&slash=%2f";
    for (const method of ["GET", "HEAD"]) {
      const response = middleware({
        request: new Request(canonical.slice(0, -1) + query, { method }),
        next: () => assert.fail(`missed alias ${canonical}`),
      });
      assert.equal(response.status, 301);
      assert.equal(response.headers.get("location"), canonical + query);
    }
  }
});

test("EdgeOne passes through unknown paths, canonical URLs, assets and non-read methods", () => {
  for (const [method, path, status] of [
    ["GET", "/no-such-path", 404], ["HEAD", "/zh/products/bq9999", 404],
    ["GET", "/de/solutions/oem-knit-shoes", 404], ["GET", "/products//bq001", 404],
    ["GET", "/fr/products/bq001/", 200], ["GET", "/catalog-thumbs/bq001.webp", 200],
    ["HEAD", "/downloads/beiqiang-footwear-line-sheet-2026.pdf?v=123", 200],
    ["GET", "/downloads/missing.pdf?v=123", 404], ["POST", "/products/bq001", 405],
  ]) {
    const downstream = new Response(null, { status });
    const result = middleware({ request: new Request(origin + path, { method }), next: () => downstream });
    assert.equal(result, downstream, path);
    assert.equal(result.headers.get("location"), null);
  }
});

test("each localised solution exports accurate products, FAQs, inquiry links and reciprocal alternates", async () => {
  const xml = await readFile(new URL("sitemap.xml", output), "utf8");
  for (const { id, hreflang } of publicLocales) {
    const index = await readHtml(localizedPath("/buyer-guide", id));
    for (const slug of wholesaleSlugs) {
      const path = localizedPath(`/solutions/${slug}`, id);
      const html = await readHtml(path);
      assert.ok(index.includes(`href="${path}"`), `missing buyer guide link to ${path}`);
      assert.ok(html.includes(`<html lang="${hreflang}"`));
      assert.ok(html.includes(`rel="canonical" href="${origin}${path}"`));
      const urlEntry = xml.split("<url>").find(block => block.startsWith(`<loc>${origin}${path}</loc>`));
      assert.ok(urlEntry, path);
      for (const other of publicLocales) {
        const url = origin + localizedPath(`/solutions/${slug}`, other.id);
        assert.ok(urlEntry.includes(`hreflang="${other.hreflang}" href="${url}"`));
        assert.ok(html.includes(`hrefLang="${other.hreflang}" href="${url}"`));
      }
      const graphs = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
        .flatMap(match => JSON.parse(match[1])["@graph"] || []);
      const collection = graphs.find(node => node["@type"] === "CollectionPage");
      assert.equal(collection.url, origin + path);
      assert.equal(collection.name, wholesaleCopy[id].pages[slug].title);
      const article = html.split('<article class="wholesale-solution">')[1].split("</article>")[0];
      const visible = article.replace(/<script[\s\S]*?<\/script>/g, "");
      const cards = collection.mainEntity.itemListElement;
      assert.ok(cards.length >= 3);
      assert.equal(cards.length, [...visible.matchAll(/class="studio-card"/g)].length);
      const codes = [];
      for (const { url } of cards) {
        const pdp = new URL(url).pathname;
        const item = products.find(p => localizedPath(`/products/${p.slug}`, id) === pdp);
        assert.ok(item, url);
        codes.push(item.code);
        assert.ok(visible.includes(`href="${pdp}"`));
        assert.ok(visible.includes(item.size));
        await access(new URL(pdp.slice(1) + "index.html", output));
        await access(new URL(`catalog-thumbs/${item.slug}.webp`, output));
        if (slug === "wide-toe-box-shoes-wholesale") assert.equal(item.fitEvidence, "wide_toe_verified");
        if (slug === "big-size-eu-48-mens-shoes-factory") assert.ok(documentedSizes(item).includes(48));
      }
      const expected = expectedBySlug[slug] || [];
      expected.forEach(code => assert.ok(codes.includes(code), `${slug}: missing ${code}`));
      const faq = graphs.find(node => node["@type"] === "FAQPage");
      assert.ok(faq.mainEntity.length >= 2, `${path}: expected at least 2 FAQ items`);
      const visibleText = visible
        .replaceAll("&amp;", "&")
        .replaceAll("&#x27;", "'")
        .replaceAll("&#39;", "'")
        .replaceAll("&quot;", '"')
        .replaceAll("&lt;", "<")
        .replaceAll("&gt;", ">");
      for (const question of faq.mainEntity) {
        assert.ok(visibleText.includes(question.name), `${path}: FAQ question mismatch`);
        assert.ok(visibleText.includes(question.acceptedAnswer.text), `${path}: FAQ answer mismatch`);
      }
      if (
        slug === "amazon-fba-shopify-shoe-supplier" ||
        slug === "mens-knit-dress-oxford-shoes-wholesale" ||
        slug === "water-repellent-standing-work-shoes-oem"
      ) {
        assert.ok(visible.includes('data-calc-packing="fba20"'), `${path}: missing 20-pair strict FBA calculator option`);
        assert.ok(visible.includes('data-calc-packing="opp"'), `${path}: missing 25-pair OPP calculator option`);
        assert.ok(visible.includes('data-calc-packing="box"'), `${path}: missing 12-pair box calculator option`);
      }
      if (slug === "mens-knit-dress-oxford-shoes-wholesale" || slug === "water-repellent-standing-work-shoes-oem") {
        assert.ok(visible.includes('class="wholesale-spec-section"'), `${path}: missing spec/boundary table section`);
      }
      if (id === "en" && slug === "mens-knit-dress-oxford-shoes-wholesale") {
        assert.ok(
          html.includes("<title>Men&#x27;s Knit Dress Oxford Wholesale | 50-Pair Logo OEM | Beiqiang</title>") ||
            html.includes("<title>Men's Knit Dress Oxford Wholesale | 50-Pair Logo OEM | Beiqiang</title>"),
          `${path}: expected high-CTR SERP title`,
        );
      }
      const quote = localizedPath("/request-quote", id) + "?program=" + slug;
      assert.ok(visible.includes(`href="${quote}"`));
      assert.ok(visible.includes(`href="${quote}&amp;sample=2"`));
    }
  }
});
