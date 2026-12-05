/* eslint-disable @next/next/no-img-element */
"use client";
import { useState } from "react";
import type { Product } from "../data/products";
import { formatFobRange } from "../data/fob-reference-prices";
import { productNameZh } from "../data/products-zh";
import { localizedPath, type LegacyLocale } from "../lib/public-locales";
import { colourImage, galleryImage, withColour } from "../lib/product-colours";
import ProductColourOptions, { useProductColour } from "./ProductColourOptions";

export default function HeroProductPreview({ styles, locale }: { styles: Product[]; locale: LegacyLocale }) {
  const [active, setActive] = useState(0);
  const product = styles[active];
  const { id } = useProductColour(product);
  const zh = locale === "zh";
  const name = zh ? productNameZh(product) : product.name;

  return <div className="studio-product-cover">
    <div className="cover-heading">
      <span>{zh ? "本厂主力现货" : "FACTORY CORE READY-STOCK"}</span>
      <strong>{product.code}</strong>
      <span className="cover-badge">{zh ? "2双起试单 · 支持贴牌" : "2-pair trial · Fast OEM"}</span>
    </div>
    <div className="cover-switcher" role="group" aria-label={zh ? "切换主推款" : "Choose a featured style"}>
      {styles.map((style, index) => <button key={style.code} type="button" aria-pressed={active === index}
        onClick={() => setActive(index)}>{style.code}</button>)}
    </div>
    <a className="cover-main" href={withColour(localizedPath(`/products/${product.slug}`, locale), id)}>
      <img className="featured-shoe" src={galleryImage(product.images[colourImage(product, id)])} alt={name} width={1000} height={1000} fetchPriority="high" />
      <span>{name}<b aria-hidden="true">↗</b></span>
    </a>
    <div className="cover-order-facts"><span>{product.size}</span><strong>{formatFobRange(product.code, locale)}</strong></div>
    <ProductColourOptions product={product} locale={locale} />
  </div>;
}
