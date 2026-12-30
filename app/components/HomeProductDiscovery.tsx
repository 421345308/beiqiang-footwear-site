/* eslint-disable @next/next/no-img-element */
"use client";

import { productMediaUrl } from "../lib/product-media-url";
import { useState } from "react";
import Link from "next/link";
import type { Product } from "../data/products";
import { diverseProductPreview, homeDiscoveryGroups } from "../data/product-discovery";
import { localizedPath, type LegacyLocale } from "../lib/public-locales";
import StudioProductCard from "./StudioProductCard";

// Exclude the 3 distinct flagship roles already showcased immediately above in SelectedStyles.
const FEATURED_ROLE_CODES = ["BQ-OX01", "BQ-WK01", "BQ031"] as const;

export default function HomeProductDiscovery({ products, locale }: { products: Product[]; locale: LegacyLocale }) {
  const zh = locale === "zh";
  const t = (en: string, cn: string) => (zh ? cn : en);
  const href = (path: string) => localizedPath(path, locale);
  const groups = homeDiscoveryGroups(products);
  const [selected, setSelected] = useState<string>("all");
  const active = groups.find(group => group.id === selected);
  const shown = active
    ? active.products.slice(0, 6)
    : diverseProductPreview(products, 6, FEATURED_ROLE_CODES);

  const destination = active ? href(active.href) : href("/products");

  return (
    <section className="studio-section studio-discovery" id="collections" aria-labelledby="discovery-title">
      <div className="studio-section-heading">
        <div>
          <p className="eyebrow">{t("5 CORE SPECIALIST VERTICALS", "五大核心高毛利鞋型赛道")}</p>
          <h2 id="discovery-title">{t("Focused on high-repeat comfort footwear.", "专注 5 大高复购欧美舒适鞋品类")}</h2>
        </div>
        <p>
          {t(
            "Select a specialist vertical to preview ready-stock styles, or open our full wholesale catalogue for all 189 models.",
            "点击以下 5 大核心赛道快速预览本厂主力现货，或进入完整目录检索全部 189 款产品。",
          )}
        </p>
      </div>

      <nav className="discovery-categories discovery-categories-five" aria-label={t("Five core footwear verticals", "五大核心鞋型赛道")}>
        {groups.map(group => (
          <a
            key={group.id}
            href={href(group.href)}
            aria-current={selected === group.id ? "true" : undefined}
            onClick={event => {
              if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              setSelected(group.id);
            }}
          >
            <img src={productMediaUrl(`/catalog-thumbs/${group.cover}.webp`)} alt="" width={160} height={160} loading="lazy" />
            <strong>{zh ? group.zh : group.en}</strong>
            <small>{zh ? group.subtitleZh : group.subtitleEn}</small>
            <span>
              {group.products.length} {t(group.products.length === 1 ? "style" : "styles", "款")} <span aria-hidden="true">↗</span>
            </span>
          </a>
        ))}
      </nav>

      <div className="discovery-tools">
        <div className="discovery-tool-pills">
          <button
            type="button"
            className={selected === "all" ? "is-active" : ""}
            aria-pressed={selected === "all"}
            onClick={() => setSelected("all")}
          >
            {t("Core own-factory stock", "本厂主力现货")}
          </button>
          <Link className="discovery-fba-pill" href={href("/solutions/amazon-fba-shopify-shoe-supplier")}>
            {t("Amazon FBA & Shopify Prep", "Amazon FBA / Shopify 专供")} ↗
          </Link>
        </div>
        <form action={href("/products")} method="get" role="search">
          <label className="sr-only" htmlFor="home-product-search">
            {t("Search products or style codes", "搜索产品或款号")}
          </label>
          <input
            id="home-product-search"
            type="search"
            name="q"
            maxLength={80}
            placeholder={t("Search style code, wide toe, EU 47…", "搜索款号、宽鞋头、大码 EU 47……")}
          />
          <button type="submit">{t("Search", "搜索")} ↗</button>
        </form>
      </div>

      <div className="discovery-result-heading">
        <p role="status" aria-live="polite">
          {active ? (zh ? active.zh : active.en) : t("More own-factory wide-toe & knit styles", "更多本厂主力宽鞋头与飞织现货")}
          <span> / {t(`Showing ${shown.length} styles`, `展示 ${shown.length} 款`)}</span>
        </p>
        <Link className="studio-text-link" href={destination}>
          {active ? t("View all in this vertical", "查看该系列全部款式") : t("View full catalogue (189 styles)", "查看完整产品目录（189 款）")} →
        </Link>
      </div>

      <div className="studio-product-grid">
        {shown.map(product => (
          <StudioProductCard
            key={product.code}
            product={product}
            locale={locale}
            collectionSlug={active?.collectionSlug}
          />
        ))}
      </div>

      <div className="discovery-bottom">
        <p>
          {t(
            "Need a reference match, custom upper colourway (300 pairs, zero sole tooling fee) or full wholesale catalogue?",
            "手头有参考图需要找款、300 双现款免底模换色，或想浏览全部 189 款目录？",
          )}
        </p>
        <div className="discovery-bottom-links">
          <Link className="studio-text-link" href={href("/products")}>
            {t("View full catalogue", "查看完整目录")} →
          </Link>
          <Link className="studio-text-link" href={href("/sourcing-review")}>
            {t("Send a reference photo", "发参考图找款")} ↗
          </Link>
        </div>
      </div>
    </section>
  );
}
