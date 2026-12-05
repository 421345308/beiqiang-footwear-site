import type { Product } from "../data/products";
import { fobReferencePrices } from "../data/fob-reference-prices.ts";
import { productMediaUrl } from "./product-media-url.ts";
import { siteOrigin } from "./public-locales.ts";

export function productSchema(product: Product, name: string, description: string, url: string) {
  const tiers = fobReferencePrices[product.code]?.tiers;
  // Quote-only styles have no numeric offer or reviewed rating for a Google product snippet.
  if (!tiers?.length) return null;
  const prices = tiers.map(tier => tier.priceUsd);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name, description, url, sku: product.code, model: product.code,
    brand: { "@type": "Brand", name: "Beiqiang Footwear" },
    image: product.images.map(image => siteOrigin + productMediaUrl(image)),
    offers: {
      "@type": "AggregateOffer", priceCurrency: "USD",
      lowPrice: Math.min(...prices), highPrice: Math.max(...prices),
      availability: "https://schema.org/InStock", offerCount: tiers.length, url,
    },
  };
}
