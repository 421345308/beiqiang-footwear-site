import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

test("root metadata keeps the Google Search Console ownership token", async () => {
  const layout = await readFile(new URL("../app/layout.tsx", import.meta.url), "utf8");
  assert.match(layout, /verification:\s*\{\s*google:\s*"XgyFSK5TBQEyEvk9oQYhXO35Wl_W7hznbBXK9J6g_GM"\s*\}/);
});

async function render(pathname) {
  const [p, q] = pathname.split("?");
  const canonical = `${p.endsWith("/") ? p : `${p}/`}${q ? `?${q}` : ""}`;
  const workerUrl = new URL("../dist/server/index.js", import.meta.url); workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(new Request(`http://localhost${canonical}`, { headers: { accept: pathname.endsWith(".xml") ? "application/xml" : "text/html" } }), { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } }, { waitUntil() {}, passThroughOnException() {} });
}

test("sourcing solution breadcrumbs use real linked ancestors in both languages", async () => {
  for (const prefix of ["", "/zh"]) {
    for (const slug of ["wholesale-walking-shoes", "private-label-walking-shoes", "oem-knit-shoes"]) {
      const pathname = `${prefix}/solutions/${slug}`;
      const response = await render(pathname);
      assert.equal(response.status, 200);
      const html = await response.text();
      const scripts = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
      const graphs = scripts.flatMap((match) => { const json = JSON.parse(match[1]); return json["@graph"] || [json]; });
      const breadcrumbs = graphs.filter((item) => item["@type"] === "BreadcrumbList");
      assert.ok(breadcrumbs.length, `missing breadcrumbs for ${pathname}`);
      for (const list of breadcrumbs) {
        assert.equal(list.itemListElement.length, 2);
        assert.deepEqual(list.itemListElement.map((item) => item.position), [1, 2]);
        assert.equal(list.itemListElement[0].item, `https://www.beiqiang.online${prefix}/`);
        assert.equal(list.itemListElement[1].item, `https://www.beiqiang.online${pathname}/`);
        for (const item of list.itemListElement) assert.ok(item.name && item.item, `unlinked breadcrumb for ${pathname}`);
      }
    }
  }
});

test("publishes one useful B2B sourcing hub and three substantial buyer guides", async () => {
  const hub = await render("/resources"); const hubHtml = await hub.text();
  assert.equal(hub.status, 200); assert.match(hubHtml, /Footwear sourcing and private-label guides/i); assert.match(hubHtml, /Footwear RFQ Checklist/i); assert.match(hubHtml, /Shoe Sample Approval Checklist/i); assert.match(hubHtml, /Private Label Walking Shoes/i); assert.match(hubHtml, /CollectionPage/);
  for (const [slug, heading, boundary] of [["footwear-rfq-checklist", /Footwear RFQ Checklist: How to Ask/i, /requirement to be checked/i], ["shoe-sample-approval-checklist", /Shoe Sample Approval Checklist Before Bulk Production/i, /visual toe shape does not prove a wide last/i], ["private-label-walking-shoes-sourcing-guide", /From First Idea to Order/i, /not a card checkout/i]]) {
    const response = await render(`/resources/${slug}`); const html = await response.text(); assert.equal(response.status, 200); assert.match(html, heading); assert.match(html, boundary); assert.match(html, /Buyer checklist/i); assert.match(html, /application\/ld\+json/i); assert.match(html, /BreadcrumbList/); assert.doesNotMatch(html, /guaranteed medical benefit|guaranteed orthopedic|guaranteed price|guaranteed customization|bestseller/i);
  }
});

test("publishes a buyer-target private-label concept path without manufacturing promises", async () => {
  const response = await render("/private-label-concept"); const html = await response.text();
  assert.equal(response.status, 200); assert.match(html, /Turn one real shoe style into a clearer branding brief/i); assert.match(html, /not manufacturing approval/i); assert.match(html, /Continue with this RFQ brief/i); assert.match(html, /hrefLang="zh-CN"[^>]+\/zh\/private-label-concept\//i); assert.doesNotMatch(html, /guaranteed customization|approved production|instant order/i);
});

test("exposes a canonical sitemap and robots policy without private buyer routes", async () => {
  await assert.rejects(
    access(new URL("../public/sitemap.xml", import.meta.url)),
    /ENOENT/,
    "a legacy public sitemap must not override the generated media sitemap",
  );
  const xml = await readFile(new URL("../edgeone-export-v1/sitemap.xml", import.meta.url), "utf8");
  assert.match(xml, /https:\/\/www\.beiqiang\.online\/products\/bq001\/?/); assert.match(xml, /https:\/\/www\.beiqiang\.online\/resources\/footwear-rfq-checklist\/?/); assert.match(xml, /https:\/\/www\.beiqiang\.online\/solutions\/private-label-walking-shoes\/?/); assert.doesNotMatch(xml, /admin\/inquiries|buyer-workspace|inquiry-status|\/api\//i);
  assert.match(xml, /https:\/\/www\.beiqiang\.online\/private-label-concept\/?/);
  assert.match(xml, /https:\/\/www\.beiqiang\.online\/product-finder\/?/);
  for (const slug of ["wide-toe-box", "knit-slip-on", "breathable-lace-up", "extended-size-shoes", "fleece-lined-shoes"]) {
    assert.match(xml, new RegExp(`https:\\/\\/www\\.beiqiang\\.online\\/collections\\/${slug}\\/`));
    assert.match(xml, new RegExp(`https:\\/\\/www\\.beiqiang\\.online\\/zh\\/collections\\/${slug}\\/`));
  }
  // Crawl-budget focus: exclude thin non-core categories and thin external/kids SKUs from sitemap.xml
  // while keeping their static HTML routes exported (HTTP 200).
  for (const excluded of [
    "/collections/kids-shoes/",
    "/collections/mule-shoes/",
    "/collections/mary-jane-shoes/",
    "/collections/slide-sandals/",
    "/products/bq1045/",
    "/products/bq030/",
    "/de/products/bq1045/",
  ]) {
    assert.ok(!xml.includes(`<loc>https://www.beiqiang.online${excluded}</loc>`), `expected ${excluded} excluded from sitemap`);
    await access(new URL(`../edgeone-export-v1${excluded}index.html`, import.meta.url));
  }
  // New flagship GEO/SEO routes must be indexed in sitemap.xml and exported as static HTML.
  for (const flagship of [
    "/solutions/amazon-fba-shopify-shoe-supplier/",
    "/zh/solutions/amazon-fba-shopify-shoe-supplier/",
    "/de/solutions/amazon-fba-shopify-shoe-supplier/",
    "/fr/solutions/amazon-fba-shopify-shoe-supplier/",
    "/es/solutions/amazon-fba-shopify-shoe-supplier/",
    "/solutions/mens-knit-dress-oxford-shoes-wholesale/",
    "/zh/solutions/mens-knit-dress-oxford-shoes-wholesale/",
    "/de/solutions/mens-knit-dress-oxford-shoes-wholesale/",
    "/fr/solutions/mens-knit-dress-oxford-shoes-wholesale/",
    "/es/solutions/mens-knit-dress-oxford-shoes-wholesale/",
    "/solutions/water-repellent-standing-work-shoes-oem/",
    "/zh/solutions/water-repellent-standing-work-shoes-oem/",
    "/de/solutions/water-repellent-standing-work-shoes-oem/",
    "/fr/solutions/water-repellent-standing-work-shoes-oem/",
    "/es/solutions/water-repellent-standing-work-shoes-oem/",
    "/resources/china-flyknit-shoe-manufacturing-cost-moq-guide/",
    "/zh/resources/china-flyknit-shoe-manufacturing-cost-moq-guide/",
    "/resources/wide-toe-box-shoe-fit-insole-return-rate-guide/",
    "/zh/resources/wide-toe-box-shoe-fit-insole-return-rate-guide/",
    "/resources/launch-private-label-shoe-brand-50-pairs-guide/",
    "/zh/resources/launch-private-label-shoe-brand-50-pairs-guide/",
    "/resources/open-mold-vs-custom-mold-shoe-factory-comparison/",
    "/zh/resources/open-mold-vs-custom-mold-shoe-factory-comparison/",
  ]) {
    assert.ok(xml.includes(`<loc>https://www.beiqiang.online${flagship}</loc>`), `missing ${flagship} in sitemap`);
    await access(new URL(`../edgeone-export-v1${flagship}index.html`, import.meta.url));
  }
  const urlCount = [...xml.matchAll(/<url>/g)].length;
  assert.ok(urlCount >= 180 && urlCount <= 320, `expected focused sitemap URL count, got ${urlCount}`);
  assert.match(xml, /hreflang="en"[^>]+https:\/\/www\.beiqiang\.online\/products\/bq001\//i);
  assert.match(xml, /hreflang="zh-CN"[^>]+https:\/\/www\.beiqiang\.online\/zh\/products\/bq001\//i);
  assert.match(xml, /hreflang="x-default"[^>]+https:\/\/www\.beiqiang\.online\/products\/bq001\//i);
  assert.match(xml, /https:\/\/www\.beiqiang\.online\/catalog\/bq001\/01_main\.jpg/i);
  assert.match(xml, /https:\/\/www\.beiqiang\.online\/videos\/beiqiang-factory-tour-poster\.jpg/i);
  assert.match(xml, /https:\/\/www\.beiqiang\.online\/videos\/beiqiang-factory-tour\.mp4/i);
  assert.match(xml, /180/);
  const text = await readFile(new URL("../edgeone-export-v1/robots.txt", import.meta.url), "utf8"); assert.match(text, /User-Agent:\s*Googlebot/i); assert.match(text, /User-Agent:\s*OAI-SearchBot/i); assert.match(text, /User-Agent:\s*ChatGPT-User/i); assert.match(text, /User-Agent:\s*\*/i); assert.match(text, /Disallow:\s*\/api\//i); assert.match(text, /Sitemap:\s*https:\/\/www\.beiqiang\.online\/sitemap\.xml/i);
});

test("factory watch pages publish complete VideoObject structured data matching the video sitemap", async () => {
  for (const [pathname, expectedEmbed, expectedLang] of [
    ["/factory", "https://www.beiqiang.online/factory/", "en"],
    ["/zh/factory", "https://www.beiqiang.online/zh/factory/", "zh-CN"],
  ]) {
    const response = await render(pathname);
    assert.equal(response.status, 200);
    const html = await response.text();
    const schemas = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
      .map((match) => JSON.parse(match[1]));
    const video = schemas.find((item) => item["@type"] === "VideoObject");
    assert.ok(video, `missing VideoObject JSON-LD on ${pathname}`);
    assert.equal(video.contentUrl, "https://www.beiqiang.online/videos/beiqiang-factory-tour.mp4");
    assert.equal(video.embedUrl, expectedEmbed);
    assert.equal(video.duration, "PT3M");
    assert.equal(video.uploadDate, "2026-09-03T00:00:00+08:00");
    assert.equal(video.inLanguage, expectedLang);
    assert.ok(Array.isArray(video.thumbnailUrl) && video.thumbnailUrl.includes("https://www.beiqiang.online/videos/beiqiang-factory-tour-poster.jpg"));
    assert.ok(Array.isArray(video.hasPart) && video.hasPart.length >= 8);
  }
});

test("static export prevents client .rsc 404 prefetch requests and configures trailing-slash 301 rules", async () => {
  for (const file of ["../edgeone-export-v1/index.html", "../edgeone-export-v1/products/bq002/index.html"]) {
    const html = await readFile(new URL(file, import.meta.url), "utf8");
    assert.match(html, /__VINEXT_LINK_PREFETCH_ROUTES__/);
    assert.match(html, /__VINEXT_RSC_NAVIGATE__/);
  }
  const edgeone = JSON.parse(await readFile(new URL("../edgeone-export-v1/edgeone.json", import.meta.url), "utf8"));
  assert.ok(edgeone.redirects.length <= 100, `EdgeOne redirect limit is 100, got ${edgeone.redirects.length}`);
  for (const [source, destination] of [
    ["/products/:slug", "/products/:slug/"],
    ["/zh/products/:slug", "/zh/products/:slug/"],
    ["/collections/:slug", "/collections/:slug/"],
    ["/solutions/:slug", "/solutions/:slug/"],
    ["/resources/:slug", "/resources/:slug/"],
    ["/factory", "/factory/"],
  ]) {
    assert.ok(
      edgeone.redirects.some((rule) => rule.source === source && rule.destination === destination && rule.statusCode === 301),
      `missing 301 rule ${source} -> ${destination}`,
    );
  }
});

test("marks the internal dashboard as noindex", async () => {
  const response = await render("/admin/inquiries"); const html = await response.text(); assert.equal(response.status, 200); assert.match(html, /name="robots" content="noindex, nofollow/i);
});

test("includes every sourcing resource in the EdgeOne static export contract", async () => {
  const exporter = await readFile(new URL("../scripts/export-edgeone-static.mjs", import.meta.url), "utf8");
  assert.match(exporter, /pathname:\s*"\/resources"/);
  for (const slug of ["footwear-rfq-checklist", "shoe-sample-approval-checklist", "private-label-walking-shoes-sourcing-guide"]) {
    assert.match(exporter, new RegExp(slug));
  }
  assert.match(exporter, /resourceRoutes/);
  assert.match(exporter, /resources\/\$\{slug\}\/index\.html/);
  assert.match(exporter, /searchableCapabilitySlugs/);
  assert.match(exporter, /"product-finder"/);
  assert.match(exporter, /slug\s*!==\s*"buyer-workspace"/);
  assert.match(exporter, /Disallow: \/api\//);
  assert.match(exporter, /xmlns:xhtml=/);
  assert.match(exporter, /xmlns:image=/);
  assert.match(exporter, /xmlns:video=/);
  assert.match(exporter, /productImages/);
  assert.match(exporter, /beiqiang-factory-tour\.mp4/);
  const publicRobots = await readFile(new URL("../public/robots.txt", import.meta.url), "utf8");
  assert.match(publicRobots, /User-agent:\s*Googlebot/i);
  assert.match(publicRobots, /User-agent:\s*OAI-SearchBot/i);
  assert.match(publicRobots, /User-agent:\s*ChatGPT-User/i);
  assert.match(publicRobots, /Disallow:\s*\/api\//i);
});
