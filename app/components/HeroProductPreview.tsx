/* eslint-disable @next/next/no-img-element */
"use client";
import { useState } from "react";
import type { Product } from "../data/products";
import { formatFobRange } from "../data/fob-reference-prices";
import { productNameZh } from "../data/products-zh";
import { localizedPath, type LegacyLocale } from "../lib/public-locales";
import { colourImage, galleryImage, withColour } from "../lib/product-colours";
import ProductColourOptions, { useProductColour } from "./ProductColourOptions";

const roleTag: Record<string, { en: string; zh: string }> = {
  BQ002: { en: "Wide-Toe Flagship", zh: "宽鞋头爆款" },
  "BQ-OX01": { en: "Knit Dress Oxford", zh: "商务飞织牛津" },
  "BQ-WK01": { en: "Work Slip-On", zh: "防泼水工作鞋" },
  BQ001: { en: "Core Slip-On", zh: "经典飞织一脚蹬" },
  "BQ-9002": { en: "Wide Comfort Knit", zh: "宽楦舒适步行" },
};

export default function HeroProductPreview({ styles, locale }: { styles: Product[]; locale: LegacyLocale }) {
  const [active, setActive] = useState(0);
  const product = styles[active];
  const { id } = useProductColour(product);
  const zh = locale === "zh";
  const name = zh ? productNameZh(product) : product.name;
  const tag = roleTag[product.code]?.[zh ? "zh" : "en"];
  const fobText = formatFobRange(product.code, locale) ?? (zh ? "FOB 厂方直报 · 50–100 双起贴牌" : "Direct FOB Quote · 50–100 Logo OEM");

  return (
    <div className="studio-product-cover">
      <div className="cover-heading">
        <span>{zh ? "本厂主力公模" : "OWN-FACTORY FLAGSHIPS"}</span>
        <strong>{product.code}{tag ? ` · ${tag}` : ""}</strong>
        <span className="cover-badge">{zh ? "2 双试单 · 50–100 双贴牌" : "2-Pair Trial · 50–100 Logo OEM"}</span>
      </div>
      <div className="cover-switcher" role="group" aria-label={zh ? "切换主推款" : "Choose a featured style"}>
        {styles.map((style, index) => (
          <button
            key={style.code}
            type="button"
            aria-pressed={active === index}
            onClick={() => setActive(index)}
          >
            {style.code}
          </button>
        ))}
      </div>
      <a className="cover-main" href={withColour(localizedPath(`/products/${product.slug}`, locale), id)}>
        <img
          className="featured-shoe"
          src={galleryImage(product.images[colourImage(product, id)])}
          alt={name}
          width={1000}
          height={1000}
          fetchPriority="high"
        />
        <span>{name}<b aria-hidden="true">↗</b></span>
      </a>
      <div className="cover-order-facts">
        <span>{product.size}</span>
        <strong>{fobText}</strong>
      </div>
      <ProductColourOptions product={product} locale={locale} eager />
    </div>
  );
}
