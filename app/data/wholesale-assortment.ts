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
// Men's breathable knit dress oxford hero (BQ-OX01) + complementary own-factory smart-casual & minimalist knit styles.
// Note: BQ031 (EU 38–47 lace-up) pairs with BQ-OX01/BQ-9002/BQ047 alongside BQ002/BQ001.
const knitDressOxfordStyles = ["BQ-OX01", "BQ002", "BQ001", "BQ-9002", "BQ031", "BQ047"];
// Water-repellent standing work knit slip-on hero (BQ-WK01) + complementary daily standing & walking styles.
const standingWorkStyles = ["BQ-WK01", "BQ037", "BQ008", "BQ009", "BQ053", "BQ006"];

function resolveCodes(codes: readonly string[], slug: WholesaleSlug) {
  return codes.map(code => {
    const product = products.find(item => item.code === code);
    if (!product) {
      throw new Error(`Check ${code} before publishing ${slug}`);
    }
    return product;
  });
}

export function wholesaleAssortment(slug: WholesaleSlug) {
  if (slug === "big-size-eu-48-mens-shoes-factory") {
    return products.filter(product =>
      documentedSizes(product).includes(48) && /\b(?:men['’]s|unisex)\b/i.test(product.name),
    );
  }
  if (slug === "breathable-knit-walking-shoes-oem") {
    return resolveCodes(knitOwnFactoryStyles, slug);
  }
  if (slug === "amazon-fba-shopify-shoe-supplier") {
    return resolveCodes(fbaShopifyStyles, slug);
  }
  if (slug === "mens-knit-dress-oxford-shoes-wholesale") {
    return resolveCodes(knitDressOxfordStyles, slug);
  }
  if (slug === "water-repellent-standing-work-shoes-oem") {
    return resolveCodes(standingWorkStyles, slug);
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
