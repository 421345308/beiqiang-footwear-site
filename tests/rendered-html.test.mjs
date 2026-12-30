import { productsInCollection } from "../app/data/products.ts";
import assert from "node:assert/strict";
import test from "node:test";
import { stat } from "node:fs/promises";
import { SITE_RELEASE } from "../app/data/site-release.ts";

async function render(pathname = "/") {
  const [p, q] = pathname.split("?");
  const canonical = `${p.endsWith("/") ? p : `${p}/`}${q ? `?${q}` : ""}`;
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request(`http://localhost${canonical}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
    },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the Beiqiang B2B sourcing page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(
    html,
    /Wide-toe &amp; flyknit walking shoes, direct from our Quanzhou factory/,
  );
  assert.match(html, /Send a reference photo/);
  assert.match(html, /upper-finishing\.webp/);
  assert.match(html, /href="\/collections\/wide-toe-box\/"/);
  assert.match(html, /href="\/solutions\/amazon-fba-shopify-shoe-supplier\/"/);
  assert.match(html, /id="collections"/);
  assert.match(html, /id="discovery-title"/);
  assert.match(html, /sales@beiqiang\.online/);
  assert.match(html, /8618959805256/);
  assert.match(html, /Open buyer menu/i);
  assert.match(html, /aria-controls="mobile-buyer-menu"/i);
  assert.doesNotMatch(html, /CURRENT LEAD STYLE/i);
  assert.match(html, /\/catalog-web\/bq002\/01_main\.webp/i);
  assert.doesNotMatch(html, /\/videos\/beiqiang-factory-proof\.(?:webm|mp4)/i);
  assert.match(html, /\/videos\/beiqiang-factory-tour-poster\.jpg/i);
  assert.match(html, /<video[^>]*loading="lazy"[^>]*width="1280"[^>]*height="720"/);
  assert.match(html, /"@type":"VideoObject"/i);
  assert.match(html, /"duration":"PT3M"/i);
  assert.match(html, /\/videos\/beiqiang-factory-tour\.mp4/i);
  assert.match(html, /\/videos\/beiqiang-factory-tour\.webm/i);
  assert.match(html, /English synchronized captions/i);
  assert.match(html, /3-minute Quanzhou factory tour/i);
  assert.match(html, /Inside our Quanzhou factory/i);
  assert.match(html, /She Peiqiang/);
  assert.doesNotMatch(html, /sample fee credited|door-to-door/i);
  const cover = html.match(/class="studio-product-cover"([\s\S]*?)<\/section>/)[1];
  assert.deepEqual([...cover.matchAll(/>(BQ[A-Z0-9-]+)<\/button>/g)].map(m => m[1]), ["BQ002", "BQ-OX01", "BQ-WK01", "BQ001", "BQ-9002"]);
  assert.match(html, /50–100 Pairs Logo OEM/);
  assert.match(html, /25 pairs\/ctn OPP polybag/i);
  assert.match(html, /Pair-by-Pair Quality Check/);
  assert.match(html, /\/factory-video-stills\/stitching-line\.webp/i);
  assert.match(html, /Direct delivery to your designated China forwarder warehouse or freight quoted by destination/i);
  assert.match(html, /\/og\.jpg/i);
  assert.doesNotMatch(html, /orthopedic|medical|podiatrist|bunion friendly/i);
});

test("groups bilingual buyer navigation by sourcing stage without hiding commercial paths", async () => {
  const english = await render("/");
  const englishHtml = await english.text();
  assert.match(englishHtml, /Quanzhou Direct Factory · Est\. 2015 · 50–100 Pair Logo OEM · ≤24h Reply/);
  assert.match(englishHtml, /href="\/request-quote\/"[^>]*>Contact us<\/a>/);
  for (const label of ["Products", "Programs", "Verify", "How to buy", "Contact us"]) {
    assert.match(englishHtml, new RegExp(`>${label}<`), label);
  }
  const enHeader = englishHtml.match(/<header class="site-header">([\s\S]*?)<\/header>/)[1];
  for (const slug of ["wide-toe-box", "knit-slip-on", "breathable-lace-up", "extended-size-shoes", "fleece-lined-shoes"]) {
    assert.match(enHeader, new RegExp(`/collections/${slug}/`), slug);
  }
  for (const excluded of ["mary-jane-shoes", "kids-shoes", "mule-shoes", "slide-sandals"]) {
    assert.doesNotMatch(enHeader, new RegExp(`/collections/${excluded}/`), `header should not expose ${excluded}`);
  }
  assert.match(enHeader, /\/solutions\/amazon-fba-shopify-shoe-supplier\//);
  assert.match(enHeader, /\/resources\/china-flyknit-shoe-manufacturing-cost-moq-guide\//);
  assert.match(englishHtml, /Sample &amp; order process/);
  assert.match(englishHtml, /href="\/request-quote\/"[^>]*>Quote list/);

  const chinese = await render("/zh");
  const chineseHtml = await chinese.text();
  assert.match(chineseHtml, /泉州源头鞋厂直供 · 始于 2015 年 · 50–100 双起贴牌 · 24 小时内回复/);
  assert.match(chineseHtml, /href="\/zh\/request-quote\/"[^>]*>联系我们<\/a>/);
  for (const label of ["产品选款", "采购方案", "了解工厂", "如何采购", "联系我们"]) {
    assert.match(chineseHtml, new RegExp(`>${label}<`), label);
  }
  const zhHeader = chineseHtml.match(/<header class="site-header">([\s\S]*?)<\/header>/)[1];
  for (const slug of ["wide-toe-box", "knit-slip-on", "breathable-lace-up", "extended-size-shoes", "fleece-lined-shoes"]) {
    assert.match(zhHeader, new RegExp(`/zh/collections/${slug}/`), slug);
  }
  for (const excluded of ["mary-jane-shoes", "kids-shoes", "mule-shoes", "slide-sandals"]) {
    assert.doesNotMatch(zhHeader, new RegExp(`/zh/collections/${excluded}/`), `zh header should not expose ${excluded}`);
  }
  assert.match(zhHeader, /\/zh\/solutions\/amazon-fba-shopify-shoe-supplier\//);
  assert.match(zhHeader, /\/zh\/resources\/china-flyknit-shoe-manufacturing-cost-moq-guide\//);
  assert.match(chineseHtml, /样品与订单流程/);
  assert.match(chineseHtml, /走进泉州制鞋车间/);
  assert.match(chineseHtml, /50–100 双/);
  assert.match(chineseHtml, /href="\/zh\/request-quote\/"[^>]*>询价单/);
});

test("product detail shows the verified ladder directly before the quote actions", async () => {
  for (const [path, expected] of [
    ["/products/bq008", ["2–49", "50–99", "100+", "$12.00", "$9.50", "$9.00"]],
    ["/zh/products/bq019", ["2–49", "50+", "$11.50", "$9.00", "书面核定"]],
  ]) {
    const html = await (await render(path)).text();
    const strip = html.match(/class="fob-tier-strip"([\s\S]*?)class="studio-product-actions/)?.[1];
    assert.ok(strip, path);
    for (const term of expected) assert.ok(strip.includes(term), term);
  }
  const unpriced = await (await render("/products/bq-w5998")).text();
  assert.doesNotMatch(unpriced, /class="fob-tier-strip"/);
});

test("renders contextual public contact actions without exposing them on private work areas", async () => {
  const factory = await render("/factory");
  const factoryHtml = await factory.text();
  assert.match(factoryHtml, /class="context-contact-dock"/);
  assert.match(factoryHtml, /Quick Quote/);
  assert.match(factoryHtml, /Full inquiry/);
  assert.match(factoryHtml, /sales@beiqiang\.online/);

  const chinese = await render("/zh/collections/fleece-lined-shoes");
  const chineseHtml = await chinese.text();
  assert.match(chineseHtml, /class="context-contact-dock"/);
  assert.match(chineseHtml, /快速询价/);
  assert.match(chineseHtml, /完整询价/);

  for (const path of ["/admin/inquiries", "/buyer-workspace", "/inquiry-status", "/request-quote"]) {
    const response = await render(path);
    assert.doesNotMatch(await response.text(), /context-contact-dock/, path);
  }
});

test("server-renders the complete searchable product catalogue", async () => {
  const response = await render("/products");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Find your next collection/i);
  assert.match(html, /Explore styles, compare specifications/i);
  assert.match(html, /Compare styles/i);
  assert.match(html, /THE FOOTWEAR COLLECTION/i);
  assert.match(html, /MOQ · Stock \/ (?:Private Label \/ OEM|Logo OEM \/ Custom Color)/i);
  assert.match(html, /High-top shoes/i);
  assert.match(html, /Kids(?:’|&#x27;|&apos;)? shoes/i);
  assert.match(html, /Extended sizes/i);
  assert.match(html, /Fleece-lined/i);
  assert.match(html, /collections\/wide-toe-box\//i);
  assert.match(html, /collections\/fleece-lined-shoes\//i);
  assert.match(html, /Showing 12 styles/i);
  assert.doesNotMatch(html, new RegExp(`All ${SITE_RELEASE.productCount} products|\\b${SITE_RELEASE.productCount}-style PDF`, "i"));
  assert.match(html, /Show more products/i);
  assert.match(html, /Browse all product codes/i);
  assert.match(html, /studio-card/);
  assert.match(html, /EU 36-45/);
  assert.match(html, /BQ-LQ2588-1/);
  assert.match(html, /BQ001/);
  assert.match(html, /BQ030/);
  assert.match(html, /BQ031/);
  assert.match(html, /BQ038/);
  assert.match(html, /BQ047/);
  assert.match(html, /BQ061/);
  assert.doesNotMatch(html, /BQ040/);
  assert.doesNotMatch(html, /BQ-LQ2597/);
  assert.doesNotMatch(html, /Tier [A-E]/i);
  assert.doesNotMatch(html, /orthopedic|medical|podiatrist|bunion friendly/i);
  assert.doesNotMatch(html, /INTERNAL SOURCING REVIEW|Evidence-led highlights/i);
});

test("server-renders public catalogues before optional selection help", async () => {
  const response = await render("/line-sheet");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /8 selected styles/i);
  assert.ok(html.includes(`href="/downloads/beiqiang-selected-casual-footwear.pdf?v=${SITE_RELEASE.releaseId}"`));
  assert.ok(html.includes(`href="/downloads/beiqiang-footwear-line-sheet-2026.pdf?v=${SITE_RELEASE.releaseId}"`));
  assert.match(html, /Get FOB tiers &amp; stock advice/i);
  assert.match(html, /50–100 pair Logo OEM/i);
  assert.doesNotMatch(
    html,
    /Tier [A-E]|A-level|B-level|guaranteed price|medical|orthopedic/i,
  );
  const pdf = await stat(
    new URL(
      "../public/downloads/beiqiang-footwear-line-sheet-2026.pdf",
      import.meta.url,
    ),
  );
  assert.equal(pdf.size > 1_000_000, true);
});

test("all catalogue languages link to the current release rather than a stale browser copy", async () => {
  for (const locale of ["zh", "de", "fr", "es"]) {
    const response = await render(`/${locale}/line-sheet`);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.ok(html.includes(`beiqiang-selected-casual-footwear.pdf?v=${SITE_RELEASE.releaseId}`), locale);
    assert.ok(html.includes(`beiqiang-footwear-line-sheet-${locale}-2026.pdf?v=${SITE_RELEASE.releaseId}`), locale);
  }
});

test("server-renders the streamlined 4-field quote and technical development path", async () => {
  const response = await render("/request-quote");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /You can submit your quote request right away/i);
  assert.match(html, /1\. Email or WhatsApp/i);
  assert.match(html, /2\. Order route/i);
  assert.match(html, /50–100 Pairs Logo OEM/i);
  assert.match(html, /300\+ Custom Color/i);
  assert.match(html, /Amazon FBA &amp; Shopify Prep/i);
  assert.match(html, /3\. Target styles, quantities or brief note/i);
  assert.match(html, /4\. Target country or China forwarder warehouse/i);
  assert.match(html, /Add detailed size ratios, trade terms or tech-pack notes \(optional\)/i);
  assert.match(html, /China forwarder warehouse \/ Freight quote by destination/i);
  assert.match(html, /We review every brief personally and reply within 24 hours/i);
  assert.doesNotMatch(
    html,
    /PRE-SUBMISSION BUYING-BRIEF CHECK|Early \/ incomplete brief|guaranteed hardness|guaranteed test|medical|orthopedic/i,
  );
});

test("server-renders the streamlined Chinese quote request builder", async () => {
  const response = await render("/zh/request-quote");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /30 秒提交拿样或 50–100 双贴牌询价/);
  assert.match(html, /不用选款也可以直接发需求/);
  assert.match(html, /1\. 邮箱或 WhatsApp/);
  assert.match(html, /50–100 双 Logo 贴牌/);
  assert.match(html, /300\+ 双免底模换色/);
  assert.match(html, /24 小时内直接回复样品方案、起订量与 FOB 报价/);
  assert.doesNotMatch(html, /提交前采购资料检查|采购简报尚不完整/);
});

test("server-renders the B2B buyer and trade-term guide", async () => {
  const response = await render("/buyer-guide");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Know every decision before a bulk order starts/i);
  assert.match(html, /EXW[\s\S]*FOB[\s\S]*FCA[\s\S]*China forwarder \/ freight quote/i);
  assert.match(html, /accepting a quotation create an order/i);
  assert.match(
    html,
    /does not collect card details, bank passwords or verification codes/i,
  );
  assert.doesNotMatch(
    html,
    /guaranteed customs|free shipping|FOB includes door|medical|orthopedic/i,
  );
});

test("server-renders the private buyer inquiry status lookup", async () => {
  const response = await render("/inquiry-status");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Check the next step without exposing internal records/i);
  assert.match(html, /Inquiry reference/i);
  assert.match(html, /Status access code/i);
  assert.match(html, /noindex/i);
  assert.doesNotMatch(html, /internalNote|accessTokenHash|INQUIRY_ADMIN_TOKEN/);
});

test("server-renders the secure multi-project buyer workspace", async () => {
  const response = await render("/buyer-workspace");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /One view for every sourcing project/i);
  assert.match(html, /15-minute one-time email link/i);
  assert.match(html, /Project-specific contact access/i);
  assert.match(html, /Private code still required for decisions/i);
  assert.match(html, /response is the same whether or not an email exists/i);
  assert.match(html, /noindex/i);
  assert.doesNotMatch(html, /accessTokenHash|internalNote|INQUIRY_ADMIN_TOKEN/);
});

test("server-renders the verified BQ001 product page", async () => {
  const response = await render("/products/bq001");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Wide Toe Box Knit Slip-On Walking Shoes/i);
  assert.match(html, /\/catalog-web\/bq001\/01_main\.webp/i);
  assert.match(html, /\/catalog-thumbs\/bq\d{3}\.webp/i);
  assert.match(html, /EU 36-45/);
  assert.match(html, /Knitted textile upper/);
  assert.match(html, /Print \/ save product sheet/i);
  assert.match(html, /Share with your buying team/i);
  assert.match(html, /WhatsApp[\s\S]*Email[\s\S]*Copy link/i);
  assert.match(
    html,
    /property="og:image" content="https:\/\/www\.beiqiang\.online\/catalog-web\/bq001\/01_main\.webp"/i,
  );
  assert.match(
    html,
    /name="twitter:image" content="https:\/\/www\.beiqiang\.online\/catalog-web\/bq001\/01_main\.webp"/i,
  );
  assert.match(html, /25 pairs\/ctn · 69×59×33\.5 cm · ~17 kg/i);
  assert.match(html, /50–100 pairs\/style/i);
  assert.match(html, /Construction details/i);
  assert.match(html, /www\.beiqiang\.online\/products\/bq001\//i);
  assert.match(html, /BQ001%20sample%20%2F%20OEM%20quotation%20request/);
  assert.match(html, /data-trade-assurance="true"/);
  assert.doesNotMatch(html, /orthopedic|medical|podiatrist|waterproof/i);
});

test("server-renders the verified BQ002 product page", async () => {
  const response = await render("/products/bq002");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Extra Wide Toe Box Knit Slip-On Walking Shoes/i);
  assert.match(html, /Grey White[\s\S]*Grey Black[\s\S]*Grey Khaki/i);
  assert.doesNotMatch(html, /orthopedic|medical|podiatrist|waterproof/i);
});

test("server-renders the evidence-led BQ009 product page without legacy supplier codes", async () => {
  const response = await render("/products/bq009");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Breathable Knit Lace-Up Sneakers/i);
  assert.doesNotMatch(html, /L1026/);
  assert.match(html, /data-trade-assurance="true"/);
  assert.match(html, /Trade Assurance &amp; bilateral contract supported for formal orders/);
  assert.match(html, /Knitted stretch-fabric upper/i);
  assert.doesNotMatch(html, /material confirmed before quotation/i);
  assert.match(html, /Mesh lining in the listed configuration/i);
  assert.doesNotMatch(html, /Breathable Mesh Thick-Sole Athletic Walking Shoes/i);
  assert.doesNotMatch(
    html,
    /orthopedic foot support|bunion friendly|anatomical wide toe box/i,
  );
});

test("server-renders BQ015 with its own trade-assurance badge and lining confirmation", async () => {
  const response = await render("/products/bq015");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /BQ015/);
  assert.doesNotMatch(html, /R1811/);
  assert.match(html, /data-trade-assurance="true"/);
  assert.match(html, /Stretch fabric upper/i);
  assert.match(html, /EVA sole/i);
  assert.doesNotMatch(html, /Mesh lining for the listed configuration/i);
  assert.match(html, /Lining material for the selected configuration/i);
  assert.match(html, /Fleece availability by color/i);
});

test("server-renders the source-recorded BQ006 EVA without confirming its lining", async () => {
  const response = await render("/products/bq006");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /BQ006/);
  assert.doesNotMatch(html, /M8811/);
  assert.match(html, /data-trade-assurance="true"/);
  assert.match(html, /EVA sole/i);
  assert.match(html, /Fleece option by selected color/i);
  assert.match(html, /Lining material and exact upper composition/i);
});

test("server-renders lower-tier products conservatively", async () => {
  const response = await render("/products/bq030");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Kids Mesh Lace-Up Walking Shoes/);
  assert.match(html, /Kids compliance and age positioning/);
  assert.doesNotMatch(html, /orthopedic|medical|podiatrist|bunion friendly/i);
});

test("server-renders the verified BQ031 product page without legacy supplier codes", async () => {
  const response = await render("/products/bq031");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Wide Toe Box Knit Lace-Up Walking Shoes/i);
  assert.doesNotMatch(html, /ZX2116/);
  assert.match(html, /EU 38-47/);
  assert.match(html, /Stretch knitted textile upper/i);
  assert.match(html, /data-trade-assurance="true"/);
  assert.match(html, /Trade Assurance &amp; bilateral contract supported for formal orders/);
  assert.match(html, /wide toe box/i);
  assert.doesNotMatch(
    html,
    /barefoot|orthopedic|medical|podiatrist|guaranteed fit/i,
  );
});

test("keeps BQ014 buyer conversion on-site with Trade Assurance badge instead of leaking off-site", async () => {
  const response = await render("/products/bq014");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /data-trade-assurance="true"/);
  assert.match(html, /Trade Assurance &amp; bilateral contract supported for formal orders/);
  assert.doesNotMatch(html, /Check minimum order and quantity pricing for BQ014 on Alibaba\.com/);
});

test("server-renders buyer-intent collection pages", async () => {
  const response = await render("/collections/knit-slip-on");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Knit slip-on walking shoes/);
  assert.ok(html.indexOf('class="product-grid') < html.indexOf('class="proof-section"'), 'Products precede supporting purchase copy');
  assert.match(html, /program=collection-knit-slip-on/);
  assert.match(html, /CollectionTracking-/);
});

test("server-renders four additional buyer-intent collections with commercial boundaries", async () => {
  for (const [slug, heading, boundary, count] of [
    ["high-top-shoes", /High-top and sock-style casual shoes/i, /recorded silhouette/i, productsInCollection("high-top-shoes").length],
    ["kids-shoes", /Kids casual and walking shoe styles/i, /does not confirm age grading/i, productsInCollection("kids-shoes").length],
    ["extended-size-shoes", /documented extended EU size directions/i, /is not current stock/i, productsInCollection("extended-size-shoes").length],
    ["fleece-lined-shoes", /documented fleece-lined color options/i, /may apply only to selected colors/i, productsInCollection("fleece-lined-shoes").length],
  ]) {
    const response = await render(`/collections/${slug}`);
    const html = await response.text();
    assert.equal(response.status, 200, slug);
    assert.ok(count > 0, slug);
    assert.match(html, heading, slug);
    assert.match(html, boundary, slug);
    assert.match(html, new RegExp(`${count}(?:<!-- -->)? DOCUMENTED OPTIONS`), slug);
    assert.match(html, new RegExp(`program=collection-${slug}`), slug);
    assert.match(html, /BreadcrumbList/, slug);
    assert.match(html, /FAQPage/, slug);
    assert.doesNotMatch(html, /guaranteed stock|guaranteed price|bestseller|medical benefit|orthopedic benefit/i, slug);
  }
});

for (const [slug, expectedTitle, expectedBoundary] of [
  [
    "wholesale-walking-shoes",
    /Wholesale walking shoes for your next collection/i,
    /Current colors, sizes, quantities and delivery timing/i,
  ],
  [
    "private-label-walking-shoes",
    /Private-label walking shoes for your brand/i,
    /options depend on the shoe and order quantity/i,
  ],
  [
    "oem-knit-shoes",
    /Custom knit shoes: discuss your design with our factory/i,
    /300 pairs\/color/i,
  ],
]) {
  test(`server-renders the ${slug} commercial sourcing program`, async () => {
    const response = await render(`/solutions/${slug}`);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.match(html, expectedTitle);
    assert.match(html, expectedBoundary);
    assert.match(html, /What we can work through with you/i);
    assert.match(html, /application\/ld\+json/i);
    assert.doesNotMatch(
      html,
      /medical|orthopedic|guaranteed customs|guaranteed customization/i,
    );
  });
}

for (const [pathname, expected] of [
  ["/factory", /Meet the factory behind your next footwear order/i],
  ["/factory", /Bring a checkable factory brief into your sourcing meeting/i],
  ["/zh/factory", /给采购团队的工厂简报/],
  ["/quality-packing", /Agree the checks before your shoes are packed/i],
  ["/oem-odm", /Launch Private-Label Flyknit Shoes From 50–100 Pairs/i],
  ["/sample-order-process", /Try the sample before you commit to a bulk order/i],
  ["/solutions/amazon-fba-shopify-shoe-supplier", /Amazon FBA/i],
  ["/resources/china-flyknit-shoe-manufacturing-cost-moq-guide", /50–100/i],
]) {
  test(`server-renders the ${pathname} trust page`, async () => {
    const response = await render(pathname);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.match(html, expected);
    assert.match(html, /sales@beiqiang\.online/);
    assert.doesNotMatch(
      html,
      /certified|million pairs|medical|orthopedic|guaranteed customization/i,
    );
  });
}

test("server-renders the protected inquiry ledger shell", async () => {
  const response = await render("/admin/inquiries");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Inquiry &amp; order pipeline/);
  assert.match(html, /Dashboard access token/);
  assert.match(html, /Buyer relationship memory/i);
  assert.match(html, /Repeat-account signals only/i);
  assert.match(html, /Commercial-review ready/i);
  assert.match(html, /Brief readiness/i);
  assert.match(html, /Readiness score/i);
  assert.match(html, /Samples awaiting buyer/i);
  assert.match(html, /Buyer-safe reply starters remain drafts/i);
  assert.match(html, /今日成交工作台/);
  assert.match(html, /可追踪获客链接与渠道质量/);
  assert.match(html, /运营优先级只说明/);
  assert.match(html, /销售执行与管道健康/);
  assert.match(html, /不可覆盖聚合快照/);
  assert.match(html, /不是收入预测或成交概率/);
  assert.match(html, /Export pipeline CSV/);
});

test("server-renders privacy and B2B terms with conservative transaction boundaries", async () => {
  const privacy = await render("/privacy");
  const privacyHtml = await privacy.text();
  assert.equal(privacy.status, 200);
  assert.match(privacyHtml, /Optional website analytics/i);
  assert.match(privacyHtml, /unfinished, bounded draft/i);
  assert.match(privacyHtml, /not sent to Beiqiang until you submit/i);
  assert.match(privacyHtml, /Repeat-order and next-project records/i);
  assert.match(privacyHtml, /active project-specific contact authorizations/i);
  assert.match(privacyHtml, /colleague-access request/i);
  assert.match(privacyHtml, /never grants access automatically/i);
  assert.match(privacyHtml, /Sourcing meeting requests/i);
  assert.match(privacyHtml, /does not create a calendar event/i);
  assert.match(privacyHtml, /one-way email hash/i);
  assert.match(privacyHtml, /necessary service and security events/i);
  assert.match(
    privacyHtml,
    /Response preferences and external contact records/i,
  );
  assert.match(
    privacyHtml,
    /do not prove delivery, email opening, identity, agreement, payment or an order/i,
  );
  assert.match(privacyHtml, /request deletion/i);
  assert.doesNotMatch(privacyHtml, /fully compliant|certified compliance/i);
  const terms = await render("/terms");
  const termsHtml = await terms.text();
  assert.equal(terms.status, 200);
  assert.match(termsHtml, /Product discovery is not an automatic order/i);
  assert.match(termsHtml, /Repeat orders and future projects/i);
  assert.match(termsHtml, /Sourcing meetings/i);
  assert.match(
    termsHtml,
    /does not confirm specifications, capability, sample approval, price, payment/i,
  );
  assert.match(
    termsHtml,
    /does not change the confirmed meeting until Beiqiang approves/i,
  );
  assert.match(termsHtml, /explicitly authorized project contact/i);
  assert.match(
    termsHtml,
    /colleague-access request is a request for Beiqiang review only/i,
  );
  assert.match(termsHtml, /does not request website visitors to enter card/i);
});

test("explains that adaptation briefs are buyer targets rather than confirmed production facts", async () => {
  const response = await render("/privacy");
  const html = await response.text();
  assert.equal(response.status, 200);
  assert.match(html, /Existing-style adaptation brief/i);
  assert.match(html, /do not prove manufacturing feasibility/i);
});
