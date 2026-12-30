import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import test from "node:test";

async function render(pathname) {
  const [p, q] = pathname.split("?");
  const canonical = `${p.endsWith("/") ? p : `${p}/`}${q ? `?${q}` : ""}`;
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set(
    "test",
    `${process.pid}-${Date.now()}-${pathname}`,
  );
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request(`http://localhost${canonical}`, {
      headers: {
        accept: pathname.endsWith(".xml") ? "application/xml" : "text/html",
      },
    }),
    {
      ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
    },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("publishes a factory-first Chinese B2B homepage and current online catalog", async () => {
  const home = await render("/zh");
  const homeHtml = await home.text();
  assert.equal(home.status, 200);
  assert.match(homeHtml, /泉州源头鞋厂直供，专注欧美宽鞋头与飞织舒适步行鞋/);
  assert.match(homeHtml, /50–100 双/);
  assert.doesNotMatch(homeHtml, /当前重点候选|用30款真实产品资料/);
  assert.match(homeHtml, /English/);
  assert.match(
    homeHtml,
    /25 双胶袋装|25 双\/箱/,
  );

  const catalog = await render("/zh/products");
  const catalogHtml = await catalog.text();
  assert.equal(catalog.status, 200);
  assert.match(catalogHtml, /搜索产品/);
  assert.match(catalogHtml, /鞋履产品系列/);
  assert.match(catalogHtml, /起订 · 现货 \/ (?:轻度贴牌 \/ 深度定制|贴牌加标 \/ 公模换色)/);
  assert.match(catalogHtml, /高帮鞋/);
  assert.match(catalogHtml, /童鞋/);
  assert.match(catalogHtml, /大码鞋 EU 46\+/);
  assert.match(catalogHtml, /加绒款/);
  assert.match(catalogHtml, /zh\/collections\/wide-toe-box\//i);
  assert.match(catalogHtml, /已显示 12 款/);
  assert.match(catalogHtml, /查看更多产品/);
  assert.match(catalogHtml, /查看全部款号索引/);
  assert.match(catalogHtml, /BQ001/);
  assert.match(catalogHtml, /BQ030/);
  assert.match(catalogHtml, /BQ031/);
  assert.match(catalogHtml, /BQ061/);
  assert.match(catalogHtml, /BQ038/);
  assert.match(catalogHtml, /BQ047/);
  assert.doesNotMatch(catalogHtml, /BQ040/);
  assert.match(catalogHtml, /比较/);
  assert.doesNotMatch(
    catalogHtml,
    /guaranteed medical|best seller|guaranteed price/i,
  );
});

test("keeps Chinese product evidence SKU-specific and provides conversion actions", async () => {
  const wide = await render("/zh/products/bq001");
  const wideHtml = await wide.text();
  assert.equal(wide.status, 200);
  assert.match(wideHtml, /已核实宽鞋头前掌版型/);
  assert.match(wideHtml, /加入询价单/);
  assert.match(wideHtml, /分享给采购团队/);
  assert.match(wideHtml, /咨询样品与贴牌报价/);
  assert.match(wideHtml, /50–100 双\/款/);
  assert.match(wideHtml, /25 双\/箱/);
  assert.match(
    wideHtml,
    /hrefLang="en"[^>]+https:\/\/www\.beiqiang\.online\/products\/bq001\//,
  );
  assert.match(
    wideHtml,
    /hrefLang="zh-CN"[^>]+https:\/\/www\.beiqiang\.online\/zh\/products\/bq001\//,
  );
  assert.match(wideHtml, /property="og:image"/);

  const stretch = await render("/zh/products/bq010");
  const stretchHtml = await stretch.text();
  assert.equal(stretch.status, 200);
  assert.match(stretchHtml, /弹力织物/);
  assert.match(stretchHtml, /鞋楦宽度和合脚性需要看样/);
  assert.doesNotMatch(stretchHtml, /该SKU已有宽鞋头证据/);

  const r1811 = await render("/zh/products/bq015");
  const r1811Html = await r1811.text();
  assert.equal(r1811.status, 200);
  assert.match(r1811Html, /产品工艺细节/);
  assert.doesNotMatch(r1811Html, /所列配置采用网布内里/);
  assert.match(r1811Html, /免系弹力鞋带细节/);

  const m8811 = await render("/zh/products/bq006");
  const m8811Html = await m8811.text();
  assert.equal(m8811.status, 200);
  assert.match(m8811Html, /产品工艺细节/);
  assert.match(m8811Html, /EVA鞋底/);
  assert.doesNotMatch(m8811Html, /所选颜色对应的加绒版本|内里材质与鞋面准确组成/);
});

test("supports a Chinese multi-style sourcing brief without a retail checkout", async () => {
  const response = await render("/zh/request-quote");
  const html = await response.text();
  assert.equal(response.status, 200);
  assert.match(html, /30 秒提交拿样或 50–100 双贴牌询价/);
  assert.match(html, /不用选款也可以直接发需求/);
  assert.match(html, /贸易术语偏好/);
  assert.match(html, /我同意贝强使用以上信息回复拿样安排与 FOB 报价/);
  assert.match(html, /联系偏好（选填）/);
  assert.match(html, /24 小时内直接回复/);
  assert.match(html, /现有款调整简报/);
  assert.match(html, /Logo \/ 图稿准备状态/);
  assert.doesNotMatch(html, /立即付款|信用卡结账|一键下单/);
});

test("publishes the Chinese private-label concept studio with an English equivalent", async () => {
  const response = await render("/zh/private-label-concept");
  const html = await response.text();
  assert.equal(response.status, 200);
  assert.match(html, /在鞋款上预览自己的品牌标识/);
  assert.match(html, /把需求带入询价单/);
  assert.match(html, /示意图带入询价，我们再一起确认工艺和打样做法/);
  assert.match(html, /实际尺寸、材料和工艺在打样时确认/);
  assert.match(html, /量产规格以双方确认的实物样品为准/);
  assert.match(html, /hrefLang="en"[^>]+\/private-label-concept\//i);
  assert.doesNotMatch(html, />保证定制可行<|>立即付款</);
});

test("publishes a bilingual evidence-led product finder", async () => {
  const response = await render("/zh/product-finder");
  const html = await response.text();
  assert.equal(response.status, 200);
  assert.match(html, /找到适合您市场的鞋款/);
  assert.match(html, /查看匹配鞋款/);
  assert.match(html, /按鞋型、穿脱方式与销售渠道/);
  assert.match(html, /hrefLang="en"[^>]+\/product-finder\//i);
  assert.doesNotMatch(html, /保证畅销|保证库存|立即付款/);
  const english = await render("/product-finder");
  const englishHtml = await english.text();
  assert.equal(english.status, 200);
  assert.match(
    englishHtml,
    /Find styles for your market/,
  );
  assert.match(
    englishHtml,
    /Filter styles by direction, fastening and sales channel/i,
  );
  assert.doesNotMatch(englishHtml, /evidence-led candidates/i);
});

test("publishes a bilingual human sourcing review path", async () => {
  const chinese = await render("/zh/sourcing-review");
  const chineseHtml = await chinese.text();
  assert.equal(chinese.status, 200);
  assert.match(chineseHtml, /href="#sourcing-review-form">填写找款需求/);
  assert.match(chineseHtml, /id="sourcing-review-form"/);
  assert.match(chineseHtml, /挑出 2 至 4 款供您比较/);
  assert.match(chineseHtml, /无需下单/);
  assert.match(chineseHtml, /hrefLang="en"[^>]+\/sourcing-review\//i);
  const english = await render("/sourcing-review");
  const englishHtml = await english.text();
  assert.equal(english.status, 200);
  assert.match(englishHtml, /href="#sourcing-review-form">Start your sourcing request/);
  assert.match(englishHtml, /id="sourcing-review-form"/);
  assert.match(englishHtml, /Where suitable options exist, we can suggest 2–4 candidates/);
  assert.match(englishHtml, /not an order/i);
  assert.doesNotMatch(englishHtml, /guaranteed match|guaranteed price/i);
});

test("publishes Chinese factory trust, OEM, sample, buying-guide and line-sheet paths", async () => {
  for (const [path, heading, boundary] of [
    [
      "/zh/factory",
      /泉州贝强休闲鞋工厂/,
      /宽鞋头信息以具体产品页为准/,
    ],
    [
      "/zh/quality-packing",
      /先说清怎么检查，再安排装箱/,
      /25 双\/箱/,
    ],
    ["/zh/oem-odm", /从一双基础款，做出自己的品牌系列/, /50–100 双\/款/],
    [
      "/zh/sample-order-process",
      /先看样品，再决定大货/,
      /1–5 天发出/,
    ],
    [
      "/zh/buyer-guide",
      /第一次向贝强订鞋，怎么开始/,
      /网站不收集银行卡、网银密码或验证码/,
    ],
    ["/zh/line-sheet", /按鞋型和尺码挑选/, /获取产品册与报价/],
  ]) {
    const response = await render(path);
    const html = await response.text();
    assert.equal(response.status, 200, path);
    assert.match(html, heading, path);
    assert.match(html, boundary, path);
    assert.match(html, /hrefLang="en"/i, path);
    assert.match(html, /hrefLang="zh-CN"/i, path);
    assert.doesNotMatch(
      html,
      /guaranteed price|guaranteed customization|medical claim|立即付款|信用卡结账/i,
      path,
    );
  }
});

test("keeps the Chinese line-sheet lead path on a dedicated Chinese PDF", async () => {
  const component = await readFile(
    new URL("../app/components/ChineseLineSheetLeadForm.tsx", import.meta.url),
    "utf8",
  );
  assert.match(component, /beiqiang-footwear-line-sheet-zh-2026\.pdf/);
  assert.match(component, /下载中文\s*PDF\s*产品目录/);
  assert.doesNotMatch(component, /下载英文PDF产品目录/);
  const pdf = await stat(
    new URL(
      "../public/downloads/beiqiang-footwear-line-sheet-zh-2026.pdf",
      import.meta.url,
    ),
  );
  assert.equal(pdf.size > 1_000_000, true);
});

test("publishes Chinese sourcing programs and decision-stage buyer resources", async () => {
  for (const [path, heading, boundary] of [
    [
      "/zh/solutions/wholesale-walking-shoes",
      /休闲鞋批发：选款、看样/,
      /24 小时书面报价/,
    ],
    [
      "/zh/solutions/private-label-walking-shoes",
      /品牌贴牌：用现有鞋款/,
      /50–100 双\/款/,
    ],
    [
      "/zh/solutions/oem-knit-shoes",
      /来样定制：一起把鞋款设计谈清楚/,
      /300 双\/色/,
    ],
    [
      "/zh/solutions/amazon-fba-shopify-shoe-supplier",
      /亚马逊|独立站/,
      /50–100|25 双/,
    ],
    [
      "/zh/resources",
      /鞋类采购与品牌定制指南/,
      /从选款开始，逐步推进采购/,
    ],
    [
      "/zh/resources/china-flyknit-shoe-manufacturing-cost-moq-guide",
      /50–300|起订量|成本/,
      /50–100/,
    ],
    [
      "/zh/resources/footwear-rfq-checklist",
      /鞋类询价清单：第一次联系工厂怎么说/,
      /整理好您的需求后/,
    ],
    [
      "/zh/resources/shoe-sample-approval-checklist",
      /鞋样确认清单：大货前要看哪些地方/,
      /哪些还没有检查/,
    ],
    [
      "/zh/resources/private-label-walking-shoes-sourcing-guide",
      /第一次做鞋类品牌贴牌：从选款到下单/,
      /不直接收银行卡款/,
    ],
  ]) {
    const response = await render(path);
    const html = await response.text();
    assert.equal(response.status, 200, path);
    assert.match(html, heading, path);
    assert.match(html, boundary, path);
    assert.match(html, /hrefLang="en"/i, path);
    assert.match(html, /hrefLang="zh-CN"/i, path);
    assert.match(html, /建立|询价|采购/, path);
    assert.doesNotMatch(
      html,
      /保证价格|保证定制|销量第一|保证治疗|保证矫形|立即付款|一键下单/i,
      path,
    );
  }
});

test("publishes seven Chinese product collections with product-level boundaries", async () => {
  for (const [path, heading, boundary] of [
    [
      "/zh/collections/wide-toe-box",
      /宽楦与宽鞋头步行鞋批发选款/,
      /整鞋楦宽、脚背空间和具体宽度等级，请按款核对样品/,
    ],
    [
      "/zh/collections/knit-slip-on",
      /针织与织物套穿步行鞋/,
      /按款确认用料、包装和报价/,
    ],
    [
      "/zh/collections/breathable-lace-up",
      /针织、网布与织物系带步行鞋/,
      /对材料或透气测试有具体要求，请在打样前告诉我们/,
    ],
    [
      "/zh/collections/high-top-shoes",
      /高帮与袜套式休闲鞋采购选款/,
      /仍需逐款确认/,
    ],
    [
      "/zh/collections/kids-shoes",
      /儿童休闲与步行鞋批发选款/,
      /不等于年龄分级/,
    ],
    [
      "/zh/collections/extended-size-shoes",
      /大码休闲步行鞋/,
      /不是现货/,
    ],
    [
      "/zh/collections/fleece-lined-shoes",
      /秋冬保暖加绒系列/,
      /仅指定配色提供加绒内里/,
    ],
  ]) {
    const response = await render(path);
    const html = await response.text();
    assert.equal(response.status, 200, path);
    assert.match(html, heading, path);
    assert.match(html, boundary, path);
    assert.match(html, /建立多款询价/, path);
    assert.match(html, /hrefLang="en"/i, path);
    assert.match(html, /hrefLang="zh-CN"/i, path);
    assert.match(html, /CollectionPage/, path);
    assert.match(html, /ItemList/, path);
    assert.doesNotMatch(
      html,
      /保证价格|保证定制|销量第一|保证治疗|保证矫形|立即付款|一键下单/i,
      path,
    );
  }

  const english = await render("/collections/wide-toe-box");
  const englishHtml = await english.text();
  assert.match(
    englishHtml,
    /hrefLang="zh-CN"[^>]+\/zh\/collections\/wide-toe-box\//,
  );
  assert.match(englishHtml, /\/request-quote\//);
});

test("publishes Chinese privacy and terms boundaries", async () => {
  const privacy = await render("/zh/privacy");
  const privacyHtml = await privacy.text();
  assert.equal(privacy.status, 200);
  assert.match(privacyHtml, /只收集处理B2B采购需求所需的信息/);
  assert.match(privacyHtml, /可选第一方分析/);
  assert.match(privacyHtml, /回复偏好与站外沟通记录/);
  assert.match(privacyHtml, /同事访问申请/);
  assert.match(privacyHtml, /不会自动开通权限/);
  assert.match(privacyHtml, /品牌贴牌概念工作台/);
  assert.match(privacyHtml, /B2B采购选款助手/);
  assert.match(privacyHtml, /不会把具体选择标签保存成买家画像/);
  assert.match(privacyHtml, /采购会议申请/);
  assert.match(privacyHtml, /浏览器标签页中的询价草稿/);
  assert.match(privacyHtml, /正式点击提交前不会发送给贝强/);
  assert.match(privacyHtml, /不会自动建立日历预约/);
  assert.match(privacyHtml, /不证明消息送达、邮件打开、身份、同意、付款或订单/);
  const terms = await render("/zh/terms");
  const termsHtml = await terms.text();
  assert.equal(terms.status, 200);
  assert.match(termsHtml, /网站帮助双方准备订单，但不自动创建正式交易/);
  assert.match(termsHtml, /Alibaba Trade Assurance/);
  assert.match(termsHtml, /采购会议/);
  assert.match(termsHtml, /品牌贴牌概念预览/);
  assert.match(termsHtml, /会议讨论、屏幕共享、聊天或会议摘要不确认规格/);
});

test("publishes noindex Chinese buyer status and multi-project workspace entry points", async () => {
  const status = await render("/zh/inquiry-status");
  const statusHtml = await status.text();
  assert.equal(status.status, 200);
  assert.match(statusHtml, /用私密查询码查看采购项目进度/);
  assert.match(statusHtml, /询盘编号识别项目，私密查询码保护项目/);
  assert.match(statusHtml, /name="robots" content="noindex, nofollow/i);
  assert.match(statusHtml, /href="\/inquiry-status\/"[^>]*><b>English/);

  const workspace = await render("/zh/buyer-workspace");
  const workspaceHtml = await workspace.text();
  assert.equal(workspace.status, 200);
  assert.match(workspaceHtml, /用一个邮箱查看多个采购项目/);
  assert.match(workspaceHtml, /15分钟一次性邮件链接/);
  assert.match(workspaceHtml, /公司名或邮箱域名相似不会自动授权/);
  assert.match(workspaceHtml, /name="robots" content="noindex, nofollow/i);
  assert.match(workspaceHtml, /href="\/buyer-workspace\/"[^>]*><b>English/);
});

test("keeps the complete Chinese buyer decision center on the protected project APIs", async () => {
  const source = await readFile(
    new URL(
      "../app/zh/inquiry-status/ChineseTransactionCenter.tsx",
      import.meta.url,
    ),
    "utf8",
  );
  const chineseLookup = await readFile(
    new URL(
      "../app/zh/inquiry-status/ChineseInquiryStatusLookup.tsx",
      import.meta.url,
    ),
    "utf8",
  );
  const englishLookup = await readFile(
    new URL("../app/inquiry-status/InquiryStatusLookup.tsx", import.meta.url),
    "utf8",
  );
  const meeting = await readFile(
    new URL("../app/components/BuyerMeetingRequest.tsx", import.meta.url),
    "utf8",
  );
  const meetingChange = await readFile(
    new URL("../app/components/BuyerMeetingChangeRequest.tsx", import.meta.url),
    "utf8",
  );
  for (const endpoint of [
    "/api/recommendation-response",
    "/api/sample-response",
    "/api/quotation-response",
    "/api/order-setup-request",
    "/api/order-change-response",
    "/api/order-document",
    "/api/fulfillment-case-response",
    "/api/delivery-feedback",
    "/api/repeat-order-request",
  ])
    assert.match(source, new RegExp(endpoint.replaceAll("/", "\\/")));
  assert.match(source, /按本版接受报价/);
  assert.match(source, /批准本轮实物样品/);
  assert.match(source, /申请准备正式订单/);
  assert.match(source, /接受该订单变更/);
  assert.match(source, /报告收货问题/);
  assert.match(
    source,
    /上一订单的价格、库存、材料、尺码配比、包装和交期不会自动沿用/,
  );
  assert.match(source, /正式Trade Assurance订单或双方合同/);
  assert.match(source, /人工选款审核中/);
  assert.match(source, /#sourcing-review-status/);
  assert.match(chineseLookup, /人工选款复核/);
  assert.match(chineseLookup, /无需重复提交|未强行匹配目录产品/);
  assert.match(englishLookup, /HUMAN SOURCING REVIEW/);
  assert.match(englishLookup, /No catalog match was forced/);
  assert.match(source, /BuyerMeetingRequest/);
  assert.match(meeting, /\/api\/meeting-request/);
  assert.match(meeting, /申请人工确认的采购会议/);
  assert.match(meeting, /不会自动建立日历预约/);
  assert.match(meetingChange, /\/api\/meeting-change-request/);
  assert.match(meetingChange, /需要改期或取消/);
  assert.match(meetingChange, /原确认会议在贝强批准此申请前仍然有效/);
  assert.doesNotMatch(
    source,
    /credit card checkout|instant purchase|guaranteed stock/i,
  );
});

test("links English and Chinese equivalents for search engines and buyers", async () => {
  const product = await render("/products/bq001");
  const html = await product.text();
  assert.equal(product.status, 200);
  assert.match(html, />中文<|>简体中文</);
  assert.match(
    html,
    /hrefLang="zh-CN"[^>]+https:\/\/www\.beiqiang\.online\/zh\/products\/bq001\//,
  );

  const xml = await readFile(new URL("../edgeone-export-v1/sitemap.xml", import.meta.url), "utf8");
  assert.match(xml, /https:\/\/www\.beiqiang\.online\/zh\/products\/bq001\/?/);
  assert.match(xml, /https:\/\/www\.beiqiang\.online\/zh\/products\/bq002\/?/);
  assert.match(xml, /https:\/\/www\.beiqiang\.online\/zh\/products\/bq031\/?/);
  assert.match(xml, /https:\/\/www\.beiqiang\.online\/zh\/products\/bq-ox01\/?/);
  assert.match(xml, /https:\/\/www\.beiqiang\.online\/zh\/products\/bq-wk01\/?/);
  assert.match(xml, /https:\/\/www\.beiqiang\.online\/zh\/solutions\/amazon-fba-shopify-shoe-supplier\/?/);
  assert.match(xml, /https:\/\/www\.beiqiang\.online\/zh\/resources\/china-flyknit-shoe-manufacturing-cost-moq-guide\/?/);
  assert.match(xml, /https:\/\/www\.beiqiang\.online\/zh\/factory\/?/);
  assert.match(xml, /https:\/\/www\.beiqiang\.online\/zh\/line-sheet\/?/);
  assert.match(
    xml,
    /https:\/\/www\.beiqiang\.online\/zh\/resources\/footwear-rfq-checklist\/?/,
  );
  assert.match(
    xml,
    /https:\/\/www\.beiqiang\.online\/zh\/solutions\/private-label-walking-shoes\/?/,
  );
  assert.match(
    xml,
    /https:\/\/www\.beiqiang\.online\/zh\/collections\/wide-toe-box\/?/,
  );
  assert.match(
    xml,
    /https:\/\/www\.beiqiang\.online\/zh\/collections\/knit-slip-on\/?/,
  );
  assert.match(
    xml,
    /https:\/\/www\.beiqiang\.online\/zh\/collections\/breathable-lace-up\/?/,
  );
  assert.match(xml, /https:\/\/www\.beiqiang\.online\/zh\/product-finder\/?/);
  assert.match(
    xml,
    /hreflang="zh-CN"[^>]+https:\/\/www\.beiqiang\.online\/zh\/products\/bq001\//i,
  );
  assert.match(
    xml,
    /hreflang="x-default"[^>]+https:\/\/www\.beiqiang\.online\/products\/bq001\//i,
  );
  assert.doesNotMatch(xml, /zh\/inquiry-status|zh\/buyer-workspace/);
});

test("includes every Chinese public route in the EdgeOne export contract", async () => {
  const exporter = await readFile(
    new URL("../scripts/export-edgeone-static.mjs", import.meta.url),
    "utf8",
  );
  assert.match(exporter, /productPageRoutes/);
  assert.match(exporter, /chineseCollectionRoutes/);
  assert.match(exporter, /pathname:\s*"\/zh"/);
  assert.match(exporter, /pathname:\s*"\/zh\/products"/);
  assert.match(exporter, /pathname:\s*"\/zh\/request-quote"/);
  assert.match(exporter, /pathname:\s*"\/zh\/inquiry-status"/);
  assert.match(exporter, /pathname:\s*"\/zh\/buyer-workspace"/);
  assert.match(exporter, /chineseCapabilityRoutes/);
  assert.match(exporter, /chineseSolutionRoutes/);
  assert.match(exporter, /chineseResourceRoutes/);
  assert.match(exporter, /pathname:\s*"\/zh\/resources"/);
  for (const slug of [
    "line-sheet",
    "factory",
    "quality-packing",
    "oem-odm",
    "product-finder",
    "sourcing-review",
    "sample-order-process",
    "buyer-guide",
  ])
    assert.match(exporter, new RegExp(`"${slug}"`));
  assert.match(exporter, /productPageRoutes\(productSlugs\)/);
  assert.match(exporter, /zh\/collections\/\$\{slug\}\/index\.html/);
});

test("keeps the mobile language switch on the matching page", async () => {
  const header = await readFile(
    new URL("../app/components/ChineseSiteHeader.tsx", import.meta.url),
    "utf8",
  );
  const mobile = await readFile(
    new URL("../app/components/ChineseMobileNavigation.tsx", import.meta.url),
    "utf8",
  );
  const selector = await readFile(
    new URL("../app/components/LanguageSelector.tsx", import.meta.url),
    "utf8",
  );
  const desktop = await readFile(
    new URL("../app/components/DesktopBuyerNavigation.tsx", import.meta.url),
    "utf8",
  );
  assert.match(header, /ChineseMobileNavigation englishHref=\{englishHref\}/);
  assert.match(
    header,
    /DesktopBuyerNavigation locale="zh" alternateHref=\{englishHref\}/,
  );
  assert.match(desktop, /LanguageSelector locale=\{locale\} alternateHref=\{alternateHref\}/);
  assert.match(mobile, /LanguageSelector locale="zh" alternateHref=\{englishHref\}/);
  assert.match(selector, /href=\{href\(item.id\)\}/);
  assert.match(selector, /publicLocales.map/);
  assert.match(selector, /window.location.search \+ window.location.hash/);
  const styles = await readFile(
    new URL("../app/globals.css", import.meta.url),
    "utf8",
  );
  assert.match(
    styles,
    /\.site-header \{ min-height: 70px; padding: 10px 16px; grid-template-columns: minmax\(0, 1fr\) auto auto;/,
  );
  assert.match(
    styles,
    /\.site-header \.quote-list-link \{ width: 44px; padding: 0; font-size: 0;/,
  );
});

test("consent banner follows the public page language", async () => {
  const source = await readFile(
    new URL("../app/components/ConsentBanner.tsx", import.meta.url),
    "utf8",
  );
  assert.match(source, /pathname\.startsWith\("\/zh\/"\)/);
  assert.match(source, /你的隐私选择/);
  assert.match(source, /仅使用必要功能/);
  assert.match(source, /同意站内统计/);
  assert.match(source, /href="\/zh\/privacy\/"/);
  assert.match(source, /Your privacy choice/);
});
