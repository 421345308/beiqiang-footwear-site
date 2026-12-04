import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { SITE_RELEASE } from "../app/data/site-release.ts";

for (const locale of ["de", "fr", "es"]) {
  test(`exports count-free catalogue links and a localized wholesale PDF for ${locale}`, async () => {
    for (const route of ["", "products/", "product-finder/", "line-sheet/"]) {
      const html = await readFile(new URL(`../edgeone-export-v1/${locale}/${route}index.html`, import.meta.url), "utf8");
      const text = html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, "").replace(/<[^>]*>/g, "");
      assert.doesNotMatch(text, new RegExp(`\\b${SITE_RELEASE.productCount}\\s*(?:Modelle|modèles|modelos)|\\(\\s*${SITE_RELEASE.productCount}\\s*\\)`, "i"));
      if (route === "products/" || route === "line-sheet/") {
        assert.ok(html.includes(`/downloads/beiqiang-footwear-line-sheet-${locale}-2026.pdf?v=${SITE_RELEASE.releaseId}`));
      }
      if (route === "products/") assert.match(text, /BEIQIANG · CATALOGUE/);
    }
  });
}
