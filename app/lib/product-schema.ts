import type { Product } from "../data/products";
import { fobReferencePrices } from "../data/fob-reference-prices.ts";
import { productMediaUrl } from "./product-media-url.ts";
import { siteOrigin } from "./public-locales.ts";

const PRICE_VALID_UNTIL = "2027-12-31";
const B2B_APPLICABLE_COUNTRIES = ["US", "GB", "DE", "FR", "ES", "AU", "CA"] as const;

export function productSchema(product: Product, name: string, description: string, url: string) {
  const tiers = fobReferencePrices[product.code]?.tiers;
  // Quote-only styles have no numeric offer or reviewed rating for a Google product snippet.
  if (!tiers?.length) return null;
  const prices = tiers.map((tier) => tier.priceUsd);
  const seller = {
    "@type": "Organization",
    name: "Quanzhou Beiqiang Footwear & Apparel Co., Ltd.",
    url: `${siteOrigin}/`,
  };
  const hasMerchantReturnPolicy = {
    "@type": "MerchantReturnPolicy",
    applicableCountry: [...B2B_APPLICABLE_COUNTRIES],
    returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
  };
  const material = [product.upper, product.sole].filter(Boolean).join("; ");
  const offers = tiers.map((tier) => ({
    "@type": "Offer",
    priceCurrency: "USD",
    price: Number(tier.priceUsd.toFixed(2)),
    priceValidUntil: PRICE_VALID_UNTIL,
    availability: "https://schema.org/InStock",
    itemCondition: "https://schema.org/NewCondition",
    url,
    eligibleQuantity: {
      "@type": "QuantitativeValue",
      minValue: tier.minQty,
      unitCode: "PR",
    },
    seller,
    hasMerchantReturnPolicy,
  }));

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    url,
    sku: product.code,
    mpn: product.code,
    model: product.code,
    brand: { "@type": "Brand", name: "Beiqiang Footwear" },
    ...(material ? { material } : {}),
    ...(product.size ? { size: product.size } : {}),
    ...(product.colors.length ? { color: product.colors.join(", ") } : {}),
    image: product.images.map((image) => siteOrigin + productMediaUrl(image)),
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "USD",
      lowPrice: Number(Math.min(...prices).toFixed(2)),
      highPrice: Number(Math.max(...prices).toFixed(2)),
      priceValidUntil: PRICE_VALID_UNTIL,
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      offerCount: tiers.length,
      url,
      seller,
      hasMerchantReturnPolicy,
      offers,
    },
  };
}
