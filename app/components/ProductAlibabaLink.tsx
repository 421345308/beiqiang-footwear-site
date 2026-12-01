"use client";

import publicPaths from "../data/alibaba-product-paths.json" with { type: "json" };
import type { PublicLocale } from "../lib/public-locales";
import { trackEvent } from "../lib/tracking";
import { sampleAvailabilityNotice } from "../data/sample-availability";

const labels = {
  en: { product: "Check minimum order and quantity pricing for {code} on Alibaba.com", store: "Visit Beiqiang’s Alibaba.com store" },
  zh: { product: "查看 {code} 在阿里国际站的起订量和阶梯价", store: "查看贝强国际站店铺" },
  de: { product: "Mindestbestellmenge und Staffelpreise für {code} auf Alibaba.com ansehen", store: "Beiqiangs Shop auf Alibaba.com besuchen" },
  fr: { product: "Voir le minimum de commande et les tarifs dégressifs de {code} sur Alibaba.com", store: "Visiter la boutique Beiqiang sur Alibaba.com" },
  es: { product: "Consultar el pedido mínimo y los precios por volumen de {code} en Alibaba.com", store: "Visitar la tienda Beiqiang en Alibaba.com" },
};

const storeHref = "https://cn1576227362luzl.en.alibaba.com/productlist.html";

export default function ProductAlibabaLink({ code, productId, locale, className }: {
  code: string;
  productId?: string;
  locale: PublicLocale;
  className: string;
}) {
  const productPath = productId && (publicPaths as Record<string, string>)[productId];
  const linkType = productPath ? "product" : "store";
  const label = productPath ? (sampleAvailabilityNotice(code, locale)?.reference ?? labels[locale].product) : labels[locale].store;
  const productHost = locale === "de" ? "germany.alibaba.com" : "www.alibaba.com";
  const href = productPath ? `https://${productHost}${productPath}` : storeHref;
  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noreferrer"
      data-alibaba-link={linkType}
      onClick={() => trackEvent("alibaba_click", { context: `${code.toLowerCase()}_inquiry`, styleCode: code, linkType })}
    >
      {label.replace("{code}", code)}
    </a>
  );
}
