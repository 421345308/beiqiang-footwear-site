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
    /Wide-toe comfort &amp; knit walking shoes, direct from our Quanzhou factory/,
  );
  assert.match(html, /Send a reference/);
  assert.match(html, /upper-finishing-preview\.webp/);
  assert.match(html, /href="#collections"/);
  assert.match(html, /id="collections"/);
  assert.match(html, /id="discovery-title"/);
  assert.match(html, /sales@beiqiang\.online/);
  assert.match(html, /8618959805256/);
  assert.match(html, /Open buyer menu/i);
  assert.match(html, /aria-controls="mobile-buyer-menu"/i);
  assert.doesNotMatch(html, /CURRENT LEAD STYLE/i);
  assert.match(html, /\/catalog-web\/bq008\/01_main\.webp/i);
  assert.doesNotMatch(html, /\/videos\/beiqiang-factory-proof\.(?:webm|mp4)/i);
  assert.match(html, /\/videos\/beiqiang-factory-tour-poster\.jpg/i);
  assert.match(html, /<video[^>]*loading="lazy"[^>]*width="1280"[^>]*height="720"/);
  assert.match(html, /"@type":"VideoObject"/i);
  assert.match(html, /"duration":"PT3M"/i);
  assert.match(html, /\/videos\/beiqiang-factory-tour\.mp4/i);
  assert.match(html, /\/videos\/beiqiang-factory-tour\.webm/i);
  assert.match(html, /English synchronized captions/i);
  assert.match(html, /Full 3-minute Quanzhou factory tour/i);
  assert.match(html, /Inside our Quanzhou factory/i);
  assert.match(html, /She Peiqiang/);
  assert.doesNotMatch(html, /sample fee credited|door-to-door/i);
  const cover = html.match(/class="studio-product-cover"([\s\S]*?)<\/section>/)[1];
  assert.deepEqual([...cover.matchAll(/>(BQ\d+)<\/button>/g)].map(m => m[1]), ["BQ008", "BQ009", "BQ006", "BQ002", "BQ031"]);
  assert.ok(cover.includes("FOB Ref. $9.00–$12.00 / pair"));
  assert.match(html, /Pair-by-Pair Quality Check/);
  assert.match(html, /\/factory-video-stills\/stitching-line\.webp/i);
  assert.match(html, /\/factory-video-stills\/stitching-line\.webp/i);
  assert.match(html, /\/factory-video-stills\/material-cutting\.webp/i);
  assert.match(html, /Delivery to your designated China forwarder warehouse, or international freight options quoted based on destination and order volume/i);
  assert.match(html, /\/og\.jpg/i);
  assert.doesNotMatch(html, /orthopedic|medical|podiatrist|bunion friendly/i);
});

test("groups bilingual buyer navigation by sourcing stage without hiding commercial paths", async () => {
  const english = await render("/");
  const englishHtml = await english.text();
  assert.match(englishHtml, /href="\/request-quote\/"[^>]*>Contact us<\/a>/);
  for (const label of ["Products", "Programs", "Verify", "How to buy", "Contact us"]) {
    assert.match(englishHtml, new RegExp(`>${label}<`), label);
  }
  for (const slug of ["wide-toe-box", "knit-slip-on", "breathable-lace-up", "high-top-shoes", "kids-shoes", "extended-size-shoes", "fleece-lined-shoes"]) {
    assert.match(englishHtml, new RegExp(`/collections/${slug}/`), slug);
  }
  assert.match(englishHtml, /Sample &amp; order process/);
  assert.match(englishHtml, /href="\/request-quote\/"[^>]*>Quote list/);

  const chinese = await render("/zh");
  const chineseHtml = await chinese.text();
  assert.match(chineseHtml, /href="\/zh\/request-quote\/"[^>]*>联系我们<\/a>/);
  for (const label of ["产品选款", "采购方案", "了解工厂", "如何采购", "联系我们"]) {
    assert.match(chineseHtml, new RegExp(`>${label}<`), label);
  }
  for (const slug of ["wide-toe-box", "knit-slip-on", "breathable-lace-up", "high-top-shoes", "kids-shoes", "extended-size-shoes", "fleece-lined-shoes"]) {
    assert.match(chineseHtml, new RegExp(`/zh/collections/${slug}/`), slug);
  }
  assert.match(chineseHtml, /样品与订单流程/);
  assert.match(chineseHtml, /走进泉州制鞋车间/);
  assert.match(chineseHtml, /直接拿现款试穿，也可以在现款上换色、加标/);
  assert.match(chineseHtml, /href="\/zh\/request-quote\/"[^>]*>询价单/);
});

test("product detail shows the verified ladder directly before the quote actions", async () => {
  for (const [path, expected] of [
    ["/products/bq008", ["2–49", "50–99", "100+", "$12.00", "$9.50", "$9.00"]],
    ["/zh/products/bq019", ["2–49", "50+", "$11.50", "$9.00", "书面核定"]],
  ]) {
    const html = await (await render(path)).text();
    const strip = html.match(/class="fob-tier-strip"([\s\S]*?)class="studio-product-actions"/)?.[1];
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
  assert.match(factoryHtml, /factory%20and%20company%20information/);
  assert.match(factoryHtml, /page%3A%20%2Ffactory/);
  assert.match(factoryHtml, /Quick inquiry/);

  const chinese = await render("/zh/collections/fleece-lined-shoes");
  const chineseHtml = await chinese.text();
  assert.match(chineseHtml, /class="context-contact-dock"/);
  assert.match(chineseHtml, /%E7%A7%8B%E5%86%AC%E5%8A%A0%E7%BB%92%E7%B3%BB%E5%88%97/);
  assert.match(chineseHtml, /快速询价/);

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
  assert.match(html, /MOQ · Stock \/ Private Label \/ OEM/i);
  assert.match(html, /High-top shoes/i);
  assert.match(html, /Kids(?:’|&#x27;|&apos;)? shoes/i);
  assert.match(html, /Extended sizes/i);
  assert.match(html, /Fleece-lined/i);
  assert.match(html, /collections\/kids-shoes\//i);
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
  assert.match(html, /Request selection advice/i);
  assert.doesNotMatch(html, /Unlock the|Buyer-safe facts/i);
  assert.match(html, /product-discovery document, not a quotation/i);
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

test("server-renders the multi-style quote and technical development path", async () => {
  const response = await render("/request-quote");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Build one order brief across your shortlisted styles/i);
  assert.match(html, /Review the sourcing brief before you submit/i);
  assert.match(html, /Copy brief/i);
  assert.match(html, /Print \/ save PDF/i);
  assert.match(html, /reaches Beiqiang only after formal submission/i);
  assert.match(html, /Buy an existing style or request changes/i);
  assert.match(html, /Technical product development/i);
  assert.match(
    html,
    /Buyer target values are reviewed as development requirements/i,
  );
  assert.match(html, /Delivery and trade-term preference/i);
  assert.match(html, /China forwarder warehouse \/ Freight quote by destination/i);
  assert.match(html, /Buyer target cost \/ price direction \(optional\)/i);
  assert.match(html, /not a Beiqiang quotation or acceptance/i);
  assert.match(html, /Response preferences \(optional\)/i);
  assert.match(html, /Preferred contact channel/i);
  assert.match(html, /help us contact you in the way you prefer/i);
  assert.match(
    html,
    /customs clearance, duty, tax and local delivery are not promised/i,
  );
  assert.match(html, /Existing-style adaptation brief/i);
  assert.match(html, /PRE-SUBMISSION BUYING-BRIEF CHECK/i);
  assert.match(html, /Readiness reduces follow-up gaps/i);
  assert.match(html, /Draft protection is active in this tab/i);
  assert.match(html, /not sent to Beiqiang/i);
  assert.match(html, /Logo \/ artwork readiness/i);
  assert.match(html, /buyer targets, not confirmed production specifications/i);
  assert.doesNotMatch(
    html,
    /guaranteed hardness|guaranteed test|medical|orthopedic/i,
  );
});

test("server-renders the Chinese pre-submission buying-brief check", async () => {
  const response = await render("/zh/request-quote");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /提交前采购资料检查/);
  assert.match(html, /采购简报尚不完整/);
  assert.match(html, /完整度用于减少往返追问/);
  assert.match(html, /不是报价承诺、买家评分、订单批准或成交预测/);
  assert.match(html, /买家目标成本 \/ 价格方向（选填）/);
  assert.match(html, /不是贝强报价或接受价格/);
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
  assert.match(html, /Product reference only[\s\S]*not a quotation/i);
  assert.match(html, /Construction details/i);
  assert.match(html, /www\.beiqiang\.online\/products\/bq001\//i);
  assert.match(html, /BQ001 sample \/ quotation request/);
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
  assert.match(html, /1601825074604/);
  assert.match(html, /Check minimum order and quantity pricing for BQ009 on Alibaba\.com/);
  assert.match(html, /Knitted stretch-fabric upper/i);
  assert.doesNotMatch(html, /material confirmed before quotation/i);
  assert.match(html, /Mesh lining in the listed configuration/i);
  assert.doesNotMatch(html, /Breathable Mesh Thick-Sole Athletic Walking Shoes/i);
  assert.doesNotMatch(
    html,
    /orthopedic foot support|bunion friendly|anatomical wide toe box/i,
  );
});

test("server-renders BQ015 with its own Alibaba link and lining confirmation", async () => {
  const response = await render("/products/bq015");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /BQ015/);
  assert.doesNotMatch(html, /R1811/);
  assert.match(html, /1601939743040/);
  assert.doesNotMatch(html, /1601839073314/);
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
  assert.match(html, /1601814931739/);
  assert.doesNotMatch(html, /10000043734620/);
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
  assert.match(html, /10000046439033/);
  assert.match(html, /Check minimum order and quantity pricing for BQ031 on Alibaba\.com/);
  assert.match(html, /wide toe box/i);
  assert.doesNotMatch(
    html,
    /barefoot|orthopedic|medical|podiatrist|guaranteed fit/i,
  );
});

test("links BQ014 to its confirmed Alibaba listing", async () => {
  const response = await render("/products/bq014");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Check minimum order and quantity pricing for BQ014 on Alibaba\.com/);
  assert.match(html, /10000043732626/);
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
    /not a promise that a new design/i,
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
  ["/oem-odm", /Build your footwear range from a suitable starting style/i],
  ["/sample-order-process", /Try the sample before you commit to a bulk order/i],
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
