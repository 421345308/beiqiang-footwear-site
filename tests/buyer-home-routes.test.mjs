import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import ts from 'typescript';
import { fobReferencePrices } from '../app/data/fob-reference-prices.ts';
import { heroStyleCodes, homeDiscoveryVerticals, isOwnFactoryCoreStyle } from '../app/data/product-discovery.ts';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const source = fs.readFileSync(new URL('../app/components/BuyerHome.tsx', import.meta.url), 'utf8')
  .replace('import Link from "next/link";', 'const Link = ({children, ...props}) => React.createElement("a", props, children);')
  .replace(/import (\w+) from "\.\/[^"\n]+";/g, (_, name) => `const ${name} = () => React.createElement("div", {"data-component": "${name}"});`);
const compiled = ts.transpileModule(source, { compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.ESNext } }).outputText
  .replaceAll('"react/jsx-runtime"', JSON.stringify(import.meta.resolve('react/jsx-runtime')))
  .replace(/"(\.\.\/[^"\n]+)"/g, (_, path) => JSON.stringify(new URL(`../app/components/${path}.ts`, import.meta.url).href));
const { default: Home } = await import(`data:text/javascript;base64,${Buffer.from(`import React from ${JSON.stringify(import.meta.resolve('react'))};\n${compiled}`).toString('base64')}`);

test('hero flagships and own-factory core filter lead with wide-toe and 5.0-score styles', () => {
  assert.deepEqual([...heroStyleCodes], ['BQ002', 'BQ-OX01', 'BQ-WK01', 'BQ001', 'BQ-9002']);
  assert.equal(isOwnFactoryCoreStyle('BQ002'), true);
  assert.equal(isOwnFactoryCoreStyle('BQ-OX01'), true);
  assert.equal(isOwnFactoryCoreStyle('BQ-WK01'), true);
  assert.equal(isOwnFactoryCoreStyle('BQ-9002'), true);
  assert.equal(isOwnFactoryCoreStyle('BQ-LQ2588-1'), false, 'external sourcing style must not be marked own-factory core');
  assert.equal(homeDiscoveryVerticals.length, 5, 'homepage must focus on exactly 5 core verticals');
});

test('English and Chinese home buying routes are readable without client execution', () => {
  for (const locale of ['en', 'zh']) {
    const html = renderToStaticMarkup(React.createElement(Home, { locale }));
    const prefix = locale === 'zh' ? '/zh' : '';
    assert.match(html, new RegExp(`href="${prefix}/products/?"`));
    assert.match(html, new RegExp(`href="${prefix}/oem-odm/?"`));
    assert.match(html, new RegExp(`href="${prefix}/solutions/amazon-fba-shopify-shoe-supplier/?"`));
    assert.ok(html.includes('href="#quick-quote"'));

    const references = Object.entries(fobReferencePrices).filter(([code]) => isOwnFactoryCoreStyle(code));
    const priceAt = (qty) => references.flatMap(([, ref]) => {
      const tier = ref.tiers.filter(t => t.minQty <= qty).at(-1);
      return tier ? [tier.priceUsd] : [];
    });
    const trial = priceAt(2);
    const wholesale = priceAt(100);
    assert.ok(html.includes(`$${Math.min(...trial).toFixed(2)}–$${Math.max(...trial).toFixed(2)}`));
    assert.ok(html.includes(`$${Math.min(...wholesale).toFixed(2)}`));
    assert.ok(html.includes('She Peiqiang') || html.includes('佘培强'));
    assert.ok(!/sample fee credited|sample fee refund|抵扣样费|door-to-door|门到门|\bDDP\b|500,000|1,000,000/i.test(html), 'obsolete or redline commercial promises must not appear');

    for (const term of locale === 'zh'
      ? ['2 双起', '1–5 天', '50–100 双/款', '12–18 天', '300 双/色', '25 双/箱', '17 kg', '中国境内任意指定货代仓']
      : ['2 pairs', '1–5 days', '50–100 pairs/style', '12–18d', '300 pairs/colour', '25 pairs/ctn', '17 kg', 'designated China forwarder warehouse']) {
      assert.ok(html.includes(term), `missing ${locale} term: ${term}`);
    }

    assert.ok(html.includes('hero-trust-bar'));
    assert.ok(html.includes('data-component="SelectedStyles"'));
    assert.ok(html.includes('data-component="HomeProductDiscovery"'));
    assert.ok(html.includes('data-component="InquiryForm"'));
    assert.ok(html.includes('application/ld+json'));
    assert.ok(html.includes('data-component="HeroProductPreview"'));
  }
});
