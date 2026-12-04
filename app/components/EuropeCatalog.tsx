"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { products, type Product } from "../data/products";
import {
  t,
  categories,
  translatedCategory,
  type EuropeLocale,
  europeLocales,
} from "../data/europe-copy";
import {
  productTitle,
  productFact,
  productColour,
} from "../data/europe-products";
import {
  colourFamilies,
  documentedSizes,
  matchingColour,
} from "../lib/catalog-selection";
import { useCatalogSelection } from "./useCatalogSelection";
import { localizedPath } from "../lib/public-locales";
import { versionedCatalogueUrl } from "../lib/catalog-downloads";
import { EuropeCard, EuropeAdd, EuropeComparisonPhoto } from "./EuropeProduct";
import CatalogStyleIndex from "./CatalogStyleIndex";
import { trackEvent } from "../lib/tracking";

const familyLabels = {
  black: ["Schwarz", "Noir", "Negro"],
  white: ["Weiß", "Blanc", "Blanco"],
  neutral: ["Beige und Braun", "Beige et marron", "Beige y marrón"],
  grey: ["Grau", "Gris", "Gris"],
  blue: ["Blau", "Bleu", "Azul"],
  green: ["Grün", "Vert", "Verde"],
  pink: ["Rosa und Violett", "Rose et violet", "Rosa y morado"],
  warm: [
    "Rot, Orange und Gelb",
    "Rouge, orange et jaune",
    "Rojo, naranja y amarillo",
  ],
};
export default function EuropeCatalog({
  locale,
  finder = false,
}: {
  locale: EuropeLocale;
  finder?: boolean;
}) {
  const searchText = useCallback(
    (p: Product) =>
      [
        productTitle(p, locale),
        productFact(p.upper, locale),
        productFact(p.closure, locale),
        ...p.colors.map((c) => productColour(c, locale)),
      ].join(" "),
    [locale],
  );
  const { selection, update, reset, visible, shown, ready } = useCatalogSelection(
    products,
    searchText,
  );
  const filtered = Boolean(selection.q || selection.direction || selection.closure || selection.colour || selection.size);
  const [compare, setCompare] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const filters = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    if (filters.current)
      filters.current.open = window.matchMedia("(min-width: 701px)").matches;
  }, []);
  useEffect(() => {
    const restore = () =>
      setCompare(
        [
          ...new Set(
            (new URLSearchParams(window.location.search).get("compare") || "")
              .toUpperCase()
              .split(","),
          ),
        ]
          .filter((c) => products.some((p) => p.code === c))
          .slice(0, 4),
      );
    restore();
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);
  function toggle(code: string) {
    if (!compare.includes(code) && compare.length >= 4) {
      setMessage(t(locale, "compareLimit"));
      return;
    }
    const next = compare.includes(code)
      ? compare.filter((c) => c !== code)
      : [...compare, code];
    setCompare(next);
    const url = new URL(window.location.href);
    if (next.length) url.searchParams.set("compare", next.join(","));
    else url.searchParams.delete("compare");
    window.history.replaceState(window.history.state, "", url);
    trackEvent("product_compare", {
      styleCode: code,
      context: "localized_catalog",
    });
  }
  const fields = (
    <>
      <label>
        {t(locale, "search")}
        <input
          value={selection.q}
          disabled={!ready}
          placeholder={ready
            ? { de: "Modell, Farbe oder EU-Größe", fr: "Modèle, couleur ou pointure EU", es: "Modelo, color o talla EU" }[locale]
            : { de: "Suche wird geladen…", fr: "Chargement de la recherche…", es: "Cargando búsqueda…" }[locale]}
          onChange={(e) => update({ q: e.target.value })}
          maxLength={80}
        />
      </label>
      <label>
        {t(locale, "category")}
        <select
          value={selection.direction}
          disabled={!ready}
          onChange={(e) => update({ direction: e.target.value })}
        >
          <option value="">{t(locale, "all")}</option>
          {Object.keys(categories).map((key) => (
            <option key={key} value={key}>
              {translatedCategory(locale, key as keyof typeof categories)}
            </option>
          ))}
        </select>
      </label>
      <label>
        {t(locale, "closure")}
        <select
          value={selection.closure}
          disabled={!ready}
          onChange={(e) => update({ closure: e.target.value })}
        >
          <option value="">{t(locale, "all")}</option>
          {[...new Set(products.map((p) => p.closure))].map((c) => (
            <option key={c} value={c}>
              {productFact(c, locale)}
            </option>
          ))}
        </select>
      </label>
      <label>
        {t(locale, "colour")}
        <select
          value={selection.colour}
          disabled={!ready}
          onChange={(e) => update({ colour: e.target.value })}
        >
          <option value="">{t(locale, "all")}</option>
          {colourFamilies.map((c) => (
            <option key={c.id} value={c.id}>
              {familyLabels[c.id][europeLocales.indexOf(locale)]}
            </option>
          ))}
        </select>
      </label>
      <label>
        {t(locale, "size")}
        <select
          value={selection.size}
          disabled={!ready}
          onChange={(e) => update({ size: e.target.value })}
        >
          <option value="">{t(locale, "all")}</option>
          {[...new Set(products.flatMap(documentedSizes))]
            .sort((a, b) => a - b)
            .map((s) => (
              <option key={s} value={s}>
                EU {s}
              </option>
            ))}
        </select>
      </label>
      <label>
        {t(locale, "sort")}
        <select
          value={selection.sort}
          disabled={!ready}
          onChange={(e) => update({ sort: e.target.value })}
        >
          <option value="featured">{{ de: "Empfohlene Modelle", fr: "Modèles en vedette", es: "Modelos destacados" }[locale]}</option>
          <option value="code_asc">{t(locale, "ascending")}</option>
          <option value="code_desc">{t(locale, "descending")}</option>
        </select>
      </label>
    </>
  );
  return (
    <section className="europe-content europe-catalog" aria-busy={!ready}>
      <p className="eyebrow">BEIQIANG · CATALOGUE</p>
      <h1>{t(locale, finder ? "finder" : "products")}</h1>
      <p className="europe-lead">
        {t(locale, finder ? "finderIntro" : "catalogIntro")}
      </p>
      {!finder && <a className="catalog-download-link" href={versionedCatalogueUrl(`/downloads/beiqiang-footwear-line-sheet-${locale}-2026.pdf`)} download>{t(locale, "downloadPdf")} ↓</a>}
      <details className="europe-filters" ref={filters}>
        <summary>{t(locale, "filters")}</summary>
        <div className="europe-filter-grid">{fields}</div>
      </details>
      <div className="europe-result-bar">
        <strong role="status">
          {filtered ? visible.length : shown.length} {t(locale, filtered ? (visible.length === 1 ? "oneResult" : "results") : "styleCount")}
        </strong>
        <button disabled={!ready} onClick={reset}>{t(locale, "reset")}</button>
        <button
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(window.location.href);
              setMessage(t(locale, "copied"));
            } catch {
              setMessage(t(locale, "copyFailed"));
            }
          }}
        >
          {t(locale, "share")} ↗
        </button>
      </div>
      <p role="status">{message}</p>
      <div className="europe-comparison">
        <h2>
          {t(locale, "compareTitle")} ({compare.length}/4)
        </h2>
        <p>{t(locale, "compareHint")}</p>
        {compare.length > 0 && (
          <div className="europe-compare-grid">
            {compare.map((code) => {
              const p = products.find((p) => p.code === code)!;
              return (
                <article key={code}>
                  <h3>{code}</h3>
                  <EuropeComparisonPhoto product={p} locale={locale} />
                  <dl>
                    {(["upper", "sole", "size", "closure"] as const).filter((key) => p[key]).map(
                      (key) => (
                        <div key={key}>
                          <dt>{t(locale, key === "size" ? "sizes" : key)}</dt>
                          <dd>{productFact(p[key], locale)}</dd>
                        </div>
                      ),
                    )}
                  </dl>
                  <EuropeAdd product={p} locale={locale} />
                  <button
                    onClick={() => toggle(code)}
                    aria-label={`${t(locale, "remove")} ${code}`}
                  >
                    {t(locale, "remove")}
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </div>
      {!visible.length && (
        <div className="europe-empty">
          <p>{t(locale, "noResults")}</p>
          <button className="button" onClick={reset}>
            {t(locale, "reset")}
          </button>
          <a href={localizedPath("/request-quote", locale)}>
            {t(locale, "custom")}
          </a>
        </div>
      )}
      <CatalogStyleIndex products={products} locale={locale} />
      <div className="studio-product-grid">
        {shown.map((p) => (
          <EuropeCard
            key={p.code}
            product={p}
            locale={locale}
            preferredColour={matchingColour(p, selection.colour)}
            compare={compare.includes(p.code)}
            compareReady={ready}
            onCompare={() => toggle(p.code)}
          />
        ))}
      </div>
      {shown.length < visible.length && (
        <button
          className="button europe-more"
          disabled={!ready}
          onClick={() => update({ limit: selection.limit + 12 })}
        >
          {t(locale, "more")} {filtered && `(${shown.length}/${visible.length})`}
        </button>
      )}
    </section>
  );
}
