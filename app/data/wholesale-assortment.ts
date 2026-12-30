import { products } from "./products.ts";
import { documentedSizes } from "../lib/documented-sizes.ts";
import type { WholesaleSlug } from "../lib/public-locales.ts";

const wideStyles = [
  "BQ-LQ2676",
  "BQ-LQ2660",
  "BQ-LQ2678",
  "BQ-LQ2588-1",
  "BQ001",
  "BQ002",
  "BQ031",
  "BQ-LQ068",
  "BQ-LQ071",
];
// Only BQ-LQ069 specifies a 6E forefoot; BQ-LQ062-1 and BQ-LQ2660 offer wide-toe plush-lined builds; BQ-LQ016 is a padded ankle reference.
const winterStyles = ["BQ-LQ069", "BQ-LQ062-1", "BQ-LQ2660", "BQ-LQ016"];
// Own-factory Quanzhou flagship breathable knit + EVA walking & sock-sneaker lineup.
const knitOwnFactoryStyles = ["BQ-9002", "BQ001", "BQ002", "BQ031", "BQ053", "BQ037"];
// Flagship low-MOQ private-label & 25-pair polybag lineup for Amazon FBA, Shopify DTC & TikTok Shop sellers.
const fbaShopifyStyles = ["BQ002", "BQ001", "BQ-OX01", "BQ-WK01", "BQ-9002", "BQ031", "BQ037", "BQ-LQ068"];

export function wholesaleAssortment(slug: WholesaleSlug) {
  if (slug === "big-size-eu-48-mens-shoes-factory") {
    return products.filter(product =>
      documentedSizes(product).includes(48) && /\b(?:men['’]s|unisex)\b/i.test(product.name),
    );
  }
  if (slug === "breathable-knit-walking-shoes-oem") {
    return knitOwnFactoryStyles.map(code => {
      const product = products.find(item => item.code === code);
      if (!product) {
        throw new Error(`Check ${code} before publishing ${slug}`);
      }
      return product;
    });
  }
  if (slug === "amazon-fba-shopify-shoe-supplier") {
    return fbaShopifyStyles.map(code => {
      const product = products.find(item => item.code === code);
      if (!product) {
        throw new Error(`Check ${code} before publishing ${slug}`);
      }
      return product;
    });
  }
  const winter = slug === "6e-wide-winter-boots-oem";
  return (winter ? winterStyles : wideStyles).map(code => {
    const product = products.find(item => item.code === code);
    if (!product || (!winter && product.fitEvidence !== "wide_toe_verified")) {
      throw new Error(`Check ${code} before publishing ${slug}`);
    }
    return product;
  });
}
