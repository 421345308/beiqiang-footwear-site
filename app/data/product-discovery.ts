import { productsInCollection, type CollectionSlug, type Product } from "./products.ts";
import type { CatalogDirection } from "../lib/catalog-filtering";

// Display order is editorial variety, never a sales or popularity ranking.
export const discoveryCategories: { slug: CollectionSlug; direction: CatalogDirection; en: string; zh: string; cover: string }[] = [
  { slug: "knit-slip-on", direction: "knit-slip-on", en: "Knit slip-ons", zh: "针织套穿", cover: "bq004" },
  { slug: "breathable-lace-up", direction: "breathable-lace-up", en: "Lace-up shoes", zh: "系带休闲", cover: "bq008" },
  { slug: "wide-toe-box", direction: "wide-toe-box", en: "Wide toe box", zh: "宽鞋头", cover: "bq001" },
  { slug: "extended-size-shoes", direction: "large_size", en: "Extended sizes", zh: "大码鞋 EU 46+", cover: "bq031" },
  { slug: "casual-sneakers", direction: "casual-sneakers", en: "Casual sneakers", zh: "休闲运动鞋", cover: "bq037" },
  { slug: "fleece-lined-shoes", direction: "fleece", en: "Fleece-lined", zh: "加绒款", cover: "bq015" },
  { slug: "high-top-shoes", direction: "high_top", en: "High-top shoes", zh: "高帮鞋", cover: "bq029" },
  { slug: "ankle-boots", direction: "ankle-boots", en: "Ankle boots", zh: "短靴", cover: "bq1059" },
  { slug: "loafers-and-derbies", direction: "loafers-and-derbies", en: "Loafers & derbies", zh: "乐福鞋与德比鞋", cover: "bq1031" },
  { slug: "clogs-and-vented-shoes", direction: "clogs-and-vented-shoes", en: "Clogs & vented", zh: "洞洞鞋与镂空鞋", cover: "bq-c2627" },
  { slug: "mule-shoes", direction: "mule-shoes", en: "Mule shoes", zh: "穆勒鞋", cover: "bq-m858" },
  { slug: "slide-sandals", direction: "slide-sandals", en: "Sandals & slides", zh: "凉鞋与拖鞋", cover: "bq1045" },
  { slug: "mary-jane-shoes", direction: "mary-jane-shoes", en: "Mary Jane shoes", zh: "玛丽珍鞋", cover: "bq1021" },
  { slug: "kids-shoes", direction: "kids", en: "Kids’ shoes", zh: "童鞋", cover: "bq016" },
];

export function discoveryGroups(products: Product[]) {
  return discoveryCategories.map(category => ({
    ...category,
    products: productsInCollection(category.slug, products),
  }));
}

export const heroStyleCodes = ["BQ008", "BQ009", "BQ006", "BQ002", "BQ031"] as const;
const priorityCodes = [
  ...heroStyleCodes, "BQ-LQ2588-1", "BQ-9002", "BQ037", "BQ027", "BQ047", "BQ038", "BQ001", "BQ004", "BQ005", "BQ007", "BQ011", "BQ018", "BQ023",
  "BQ014", "BQ019", "BQ028",
];
const priorities = new Map(priorityCodes.map((code, index) => [code, index]));

export function isOwnFactoryCoreStyle(code: string) {
  return /^BQ0(?:0[1-9]|[12][0-9]|3[0-9]|47)$/.test(code) || code === "BQ-9002" || code === "BQ-LQ2588-1";
}

function priority(code: string) {
  return priorities.get(code) ?? (isOwnFactoryCoreStyle(code) ? priorities.size : priorities.size + 1);
}

export function compareFactoryPriority(a: Product, b: Product) {
  return priority(a.code) - priority(b.code) || a.code.localeCompare(b.code, "en", { numeric: true });
}

export function diverseProductPreview(products: Product[], limit = 12) {
  return products.filter(product => isOwnFactoryCoreStyle(product.code))
    .sort(compareFactoryPriority).slice(0, Math.max(0, limit));
}
