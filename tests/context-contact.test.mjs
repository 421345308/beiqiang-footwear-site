import assert from "node:assert/strict";
import test from "node:test";
import {
  buildContextContactLinks,
  buildVolumeWhatsappLinks,
  cleanPublicPath,
  describeContactPage,
  extractPageStyleCode,
  shouldShowContextContact,
} from "../app/lib/context-contact.ts";

test("keeps the contextual contact dock off private and duplicate commercial routes", () => {
  for (const path of ["/admin/inquiries", "/buyer-workspace/", "/inquiry-status/?reference=secret", "/zh/buyer-workspace/", "/zh/inquiry-status/ABC", "/request-quote/", "/zh/request-quote/"]) {
    assert.equal(shouldShowContextContact(path), false, path);
  }
  assert.equal(shouldShowContextContact("/factory/"), true);
  assert.equal(shouldShowContextContact("/products/bq031/"), true);
  assert.equal(shouldShowContextContact("/products/bq-ox01/"), true);
});

test("builds bilingual contact links and volume WhatsApp routes with a bounded public pathname and no private query", () => {
  const english = buildContextContactLinks("/products/bq031/?accessCode=SECRET#quote");
  assert.equal(english.zh, false);
  assert.equal(english.styleCode, "BQ031");
  assert.equal(english.context, "product BQ031 page");
  assert.match(decodeURIComponent(english.whatsappHref), /product BQ031 page/);
  assert.doesNotMatch(decodeURIComponent(english.whatsappHref), /SECRET|accessCode/);
  assert.match(decodeURIComponent(english.emailHref), /target market \/ sales channel/);

  assert.equal(extractPageStyleCode("/products/bq-ox01/"), "BQ-OX01");
  assert.equal(extractPageStyleCode("/zh/products/bq-wk01/"), "BQ-WK01");

  const volumeRoutes = buildVolumeWhatsappLinks("/products/bq-ox01/?token=PRIVATE");
  assert.equal(volumeRoutes.length, 4);
  assert.deepEqual(volumeRoutes.map(item => item.id), ["trial", "logo_oem", "custom_color", "fba_shopify"]);
  for (const route of volumeRoutes) {
    const decoded = decodeURIComponent(route.href);
    assert.match(decoded, /BQ-OX01/);
    assert.match(decoded, /https:\/\/www\.beiqiang\.online\/products\/bq-ox01\//);
    assert.doesNotMatch(decoded, /PRIVATE|token/);
  }

  const chinese = buildContextContactLinks("/zh/collections/fleece-lined-shoes/?token=PRIVATE");
  assert.equal(chinese.zh, true);
  assert.equal(chinese.context, "秋冬加绒系列");
  assert.match(decodeURIComponent(chinese.whatsappHref), /目标市场／销售渠道/);
  assert.doesNotMatch(decodeURIComponent(chinese.whatsappHref), /PRIVATE|token/);
  assert.equal(chinese.quoteHref, "/zh/request-quote/");
});

test("rejects traversal-like paths and labels public sourcing contexts conservatively", () => {
  assert.equal(cleanPublicPath("products/../secret?x=1"), "/");
  assert.equal(describeContactPage("/factory/", false), "factory and company information");
  assert.equal(describeContactPage("/products/bq-ox01/", false), "product BQ-OX01 page");
  assert.equal(describeContactPage("/zh/solutions/oem-knit-shoes/", true), "OEM／ODM采购方案");
});
