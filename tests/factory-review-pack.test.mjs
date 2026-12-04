import assert from "node:assert/strict";
import test from "node:test";
import { buildFactoryReviewPackText } from "../app/lib/factory-review-pack.ts";

test("builds an English supplier-review brief without unsupported commercial confirmation", () => {
  const text = buildFactoryReviewPackText(56, "en");
  assert.match(text, /Quanzhou Beiqiang Footwear & Apparel Co\., Ltd\./);
  assert.match(text, /Online catalogue: everyday casual, breathable knit and wide-toe styles updated regularly; custom OEM\/ODM development available/);
  assert.match(text, /Alibaba Trade Assurance or a signed bilateral contract/);
  assert.match(text, /confirm the exact quotation, material specifications and production schedule in writing/i);
  assert.doesNotMatch(text, /pairs per month|ISO certified|BSCI certified/i);
});

test("builds a Chinese supplier-review brief with the same evidence boundary", () => {
  const text = buildFactoryReviewPackText(56, "zh");
  assert.match(text, /泉州贝强鞋业服饰有限公司/);
  assert.match(text, /线上选款目录：覆盖日常休闲、透气针织、宽楦舒适等主力鞋型，现货持续上新，支持来图来样定制/);
  assert.match(text, /按款核对报价和材料规格，并根据确认的产前样书面约定生产排期/);
});

test("keeps the brief identical for current and invalid legacy counts", () => {
  for (const locale of ["en", "zh"]) {
    assert.equal(buildFactoryReviewPackText(Number.NaN, locale), buildFactoryReviewPackText(164, locale));
  }
});
