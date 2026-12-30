import assert from "node:assert/strict";
import test from "node:test";
import { buildFactoryReviewPackText } from "../app/lib/factory-review-pack.ts";

test("builds an English supplier-review brief without unsupported commercial confirmation", () => {
  const text = buildFactoryReviewPackText(56, "en");
  assert.match(text, /Quanzhou Beiqiang Footwear & Apparel Co\., Ltd\./);
  assert.match(text, /Online catalogue: everyday casual, breathable knit and wide-toe styles updated regularly; custom OEM\/ODM development available/);
  assert.match(text, /50–100 pairs\/style/);
  assert.match(text, /300 pairs\/colour/);
  assert.match(text, /Alibaba Trade Assurance or a signed bilateral contract/);
  assert.match(text, /written FOB quotation, sampling plan and production schedule within 24 hours/i);
  assert.doesNotMatch(text, /pairs per month|200,000|500,000|ISO certified|BSCI certified/i);
});

test("builds a Chinese supplier-review brief with the same evidence boundary", () => {
  const text = buildFactoryReviewPackText(56, "zh");
  assert.match(text, /泉州贝强鞋业服饰有限公司/);
  assert.match(text, /线上选款目录：覆盖日常休闲、透气针织、宽楦舒适等主力鞋型，现货持续上新，支持来图来样定制/);
  assert.match(text, /50–100 双\/款/);
  assert.match(text, /300 双\/色/);
  assert.match(text, /24 小时内给您书面 FOB 报价、打样及大货排期/);
});

test("keeps the brief identical for current and invalid legacy counts", () => {
  for (const locale of ["en", "zh"]) {
    assert.equal(buildFactoryReviewPackText(Number.NaN, locale), buildFactoryReviewPackText(164, locale));
  }
});
