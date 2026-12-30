import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";
import { products } from "../app/data/products.ts";

const colourSource = await readFile(new URL("../app/components/ProductColourOptions.tsx", import.meta.url), "utf8");
const colourCompiled = ts.transpileModule(colourSource, { compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.ESNext } }).outputText
  .replaceAll('"react/jsx-runtime"', JSON.stringify(import.meta.resolve("react/jsx-runtime")))
  .replaceAll('"react"', JSON.stringify(import.meta.resolve("react")))
  .replace(/"(\.\.?\/[^"\n]+)"/g, (_, target) => {
    const resolved = new URL(`../app/components/${target}${target.endsWith(".json") || target.endsWith(".ts") ? "" : ".ts"}`, import.meta.url).href;
    return JSON.stringify(resolved);
  });
const { default: ProductColourOptions } = await import(
  `data:text/javascript;base64,${Buffer.from(colourCompiled).toString("base64")}`
);

test("EN and ZH product colour options render real static swatch thumbnails in SSR with zero Loading placeholders", () => {
  const bq002 = products.find(p => p.code === "BQ002");
  const bq009 = products.find(p => p.code === "BQ009");
  assert.ok(bq002 && bq009);

  for (const [product, locale, expectedLabel, forbiddenPlaceholder] of [
    [bq002, "en", "Select Grey White", "Loading colours…"],
    [bq009, "en", "Select Orange", "Loading colours…"],
    [bq009, "zh", "选择 橙色", "配色加载中…"],
  ]) {
    const html = renderToStaticMarkup(React.createElement(ProductColourOptions, { product, locale, detail: true, eager: true }));
    assert.ok(!html.includes(forbiddenPlaceholder), `${product.code} (${locale}) must not render "${forbiddenPlaceholder}"`);
    assert.ok(html.includes(`aria-label="${expectedLabel}"`), `${product.code} (${locale}) swatch button exists`);
    assert.match(html, /<img[^>]+src="\/catalog-small\//, `${product.code} (${locale}) renders real static colour thumbnail`);
    assert.ok(!/<button[^>]+disabled/.test(html), `${product.code} (${locale}) colour swatches must not be greyed-out disabled placeholders`);
  }
});

test("five-language exported catalogue comparison controls remain guarded until hydrated", async () => {
  for (const prefix of ["", "zh/", "de/", "fr/", "es/"]) {
    const html = await readFile(new URL(`../edgeone-export-v1/${prefix}products/index.html`, import.meta.url), "utf8");
    const scope = prefix === "" || prefix === "zh/"
      ? html.match(/<button[^>]*class="compare-toggle"[^>]*>/)?.[0]
      : html.match(/class="europe-card-actions"[\s\S]*?<button[^>]*>/)?.[0];
    assert.ok(scope, `${prefix || "en/"}: comparison button exists`);
    assert.match(scope, /\sdisabled(?:="")?(?:\s|>)/, `${prefix || "en/"}: comparison waits for initialization`);
  }
});
