import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import ts from 'typescript';
import { fobReferencePrices } from '../app/data/fob-reference-prices.ts';
import { isOwnFactoryCoreStyle } from '../app/data/product-discovery.ts';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const source = fs.readFileSync(new URL('../app/components/BuyerHome.tsx', import.meta.url), 'utf8')
  .replace('import Link from "next/link";', 'const Link = ({children, ...props}) => React.createElement("a", props, children);')
  .replace(/import (\w+) from "\.\/[^"\n]+";/g, (_, name) => `const ${name} = () => React.createElement("div", {"data-component": "${name}"});`);
const compiled = ts.transpileModule(source, { compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.ESNext } }).outputText
  .replaceAll('"react/jsx-runtime"', JSON.stringify(import.meta.resolve('react/jsx-runtime')))
  .replace(/"(\.\.\/[^"\n]+)"/g, (_, path) => JSON.stringify(new URL(`../app/components/${path}.ts`, import.meta.url).href));
const {default: Home} = await import(`data:text/javascript;base64,${Buffer.from(`import React from ${JSON.stringify(import.meta.resolve('react'))};\n${compiled}`).toString('base64')}`);

test('English and Chinese home buying routes are readable without client execution', () => {
  for (const locale of ['en', 'zh']) {
    const html = renderToStaticMarkup(React.createElement(Home, {locale}));
    const prefix = locale === 'zh' ? '/zh' : '';
    assert.match(html, new RegExp(`href="${prefix}/products/?"`));
    assert.match(html, new RegExp(`href="${prefix}/oem-odm/?"`));
    assert.ok(html.includes('href="#collections"'));
    const references = Object.entries(fobReferencePrices).filter(([code]) => isOwnFactoryCoreStyle(code));
    const priceAt = (qty) => references.map(([, ref]) => ref.tiers.filter(t => t.minQty <= qty).at(-1).priceUsd);
    const trial = priceAt(2);
    const wholesale = priceAt(100);
    assert.ok(html.includes(`$${Math.min(...trial).toFixed(2)}–$${Math.max(...trial).toFixed(2)}`));
    assert.ok(html.includes(`$${Math.min(...wholesale).toFixed(2)}`));
    assert.ok(html.includes(locale === 'zh' ? '浏览线上常备款式，自由挑选现货试单配色与尺码。' : 'Browse our wholesale catalogue and choose your trial colours and sizes.'));
    assert.ok(html.includes(locale === 'zh' ? '现货 2 双拿样' : 'Paid 2-pair samples'));
    assert.ok(html.includes('She Peiqiang') || html.includes('佘培强'));
    assert.ok(!/sample fee credited|抵扣样费|door-to-door|门到门/i.test(html), 'obsolete commercial promises must not appear');
    for (const term of locale === 'zh'
      ? ['2 双起', '3–5 个工作日', '300 双/款', '鞋垫 Logo、吊牌与外箱标', '500 双/色', '彩盒、织唛 Logo', '中国境内货代仓']
      : ['2 pairs', '3–5 working days', '300 pairs/style', 'insole logo, hangtags and outer carton labels', '500 pairs/colour', 'woven logo labels', 'designated China forwarder warehouse']) {
      assert.ok(html.includes(term), term);
    }
    assert.ok(html.includes('data-component="SelectedStyles"'));
    assert.ok(html.includes('data-component="HomeProductDiscovery"'));
    assert.ok(html.includes('application/ld+json'));
    assert.ok(html.includes('data-component="HeroProductPreview"'));
  }
});
