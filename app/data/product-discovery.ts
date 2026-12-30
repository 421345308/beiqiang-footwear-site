import { productsInCollection, type CollectionSlug, type Product } from "./products.ts";
import type { CatalogDirection } from "../lib/catalog-filtering";

// Full catalog directions retained for /products/ filtering and collection navigation.
export const discoveryCategories: { slug: CollectionSlug; direction: CatalogDirection; en: string; zh: string; cover: string }[] = [
  { slug: "wide-toe-box", direction: "wide-toe-box", en: "Wide toe box", zh: "宽鞋头", cover: "bq002" },
  { slug: "knit-slip-on", direction: "knit-slip-on", en: "Knit slip-ons", zh: "针织套穿", cover: "bq001" },
  { slug: "breathable-lace-up", direction: "breathable-lace-up", en: "Lace-up shoes", zh: "系带休闲", cover: "bq-ox01" },
  { slug: "extended-size-shoes", direction: "large_size", en: "Extended sizes", zh: "大码鞋 EU 46+", cover: "bq031" },
  { slug: "fleece-lined-shoes", direction: "fleece", en: "Fleece-lined", zh: "加绒款", cover: "bq015" },
  { slug: "casual-sneakers", direction: "casual-sneakers", en: "Casual sneakers", zh: "休闲运动鞋", cover: "bq037" },
  { slug: "high-top-shoes", direction: "high_top", en: "High-top shoes", zh: "高帮鞋", cover: "bq029" },
  { slug: "ankle-boots", direction: "ankle-boots", en: "Ankle boots", zh: "短靴", cover: "bq1059" },
  { slug: "loafers-and-derbies", direction: "loafers-and-derbies", en: "Loafers & derbies", zh: "乐福鞋与德比鞋", cover: "bq1031" },
  { slug: "clogs-and-vented-shoes", direction: "clogs-and-vented-shoes", en: "Clogs & vented", zh: "洞洞鞋与镂空鞋", cover: "bq-c2627" },
  { slug: "mule-shoes", direction: "mule-shoes", en: "Mule shoes", zh: "穆勒鞋", cover: "bq-m858" },
  { slug: "slide-sandals", direction: "slide-sandals", en: "Sandals & slides", zh: "凉鞋与拖鞋", cover: "bq1045" },
  { slug: "mary-jane-shoes", direction: "mary-jane-shoes", en: "Mary Jane shoes", zh: "玛丽珍鞋", cover: "bq1021" },
  { slug: "kids-shoes", direction: "kids", en: "Kids’ shoes", zh: "童鞋", cover: "bq016" },
];

export type HomeVerticalId =
  | "wide-toe-box"
  | "knit-slip-on"
  | "work-dress-knit"
  | "extended-size-shoes"
  | "fleece-lined-shoes";

export type HomeVertical = {
  id: HomeVerticalId;
  href: string;
  en: string;
  zh: string;
  subtitleEn: string;
  subtitleZh: string;
  cover: string;
  collectionSlug?: CollectionSlug;
};

// Focused 5 Core High-Margin Verticals for the homepage front wall.
export const homeDiscoveryVerticals: readonly HomeVertical[] = [
  {
    id: "wide-toe-box",
    href: "/collections/wide-toe-box",
    en: "Wide Toe Box Walking",
    zh: "宽鞋头舒适步行",
    subtitleEn: "Roomy forefoot · EVA slip-on & lace-up",
    subtitleZh: "宽前掌免挤脚 · 飞织步行主力",
    cover: "bq002",
    collectionSlug: "wide-toe-box",
  },
  {
    id: "knit-slip-on",
    href: "/collections/knit-slip-on",
    en: "Flyknit Slip-On",
    zh: "飞织一脚蹬",
    subtitleEn: "Breathable stretch knit · 50–100 logo OEM",
    subtitleZh: "透气弹力免系带 · 50–100 双起贴牌",
    cover: "bq001",
    collectionSlug: "knit-slip-on",
  },
  {
    id: "work-dress-knit",
    href: "/solutions/breathable-knit-walking-shoes-oem",
    en: "Standing Work & Dress Knit",
    zh: "商务飞织与久站工作",
    subtitleEn: "BQ-OX01 oxford & BQ-WK01 work slip-on",
    subtitleZh: "BQ-OX01 商务牛津 · BQ-WK01 防泼水工作",
    cover: "bq-ox01",
    collectionSlug: "breathable-lace-up",
  },
  {
    id: "extended-size-shoes",
    href: "/collections/extended-size-shoes",
    en: "Extended Big Sizes EU 46–48",
    zh: "欧美大码 EU 46–48",
    subtitleEn: "High-margin EU 46–48 wide & casual",
    subtitleZh: "欧美大码宽脚高客单系列",
    cover: "bq031",
    collectionSlug: "extended-size-shoes",
  },
  {
    id: "fleece-lined-shoes",
    href: "/collections/fleece-lined-shoes",
    en: "Fleece-Lined 6E Winter",
    zh: "冬季加绒 6E 宽楦",
    subtitleEn: "Plush warm lining · cold-weather supply",
    subtitleZh: "秋冬保暖加绒 · 寒冷地区快反",
    cover: "bq015",
    collectionSlug: "fleece-lined-shoes",
  },
];

export function discoveryGroups(products: Product[]) {
  return discoveryCategories.map(category => ({
    ...category,
    products: productsInCollection(category.slug, products),
  }));
}

export const heroStyleCodes = ["BQ002", "BQ-OX01", "BQ-WK01", "BQ001", "BQ-9002"] as const;

const priorityCodes = [
  ...heroStyleCodes,
  "BQ031", "BQ037", "BQ053", "BQ047", "BQ038", "BQ008", "BQ009", "BQ004", "BQ005", "BQ006", "BQ007",
  "BQ011", "BQ018", "BQ023", "BQ014", "BQ019", "BQ027", "BQ028", "BQ051",
];
const priorities = new Map(priorityCodes.map((code, index) => [code, index]));

export function isOwnFactoryCoreStyle(code: string) {
  return (
    /^BQ0(?:0[1-9]|[12][0-9]|3[0-9]|47|51|53)$/.test(code) ||
    code === "BQ-9002" ||
    code === "BQ-OX01" ||
    code === "BQ-WK01"
  );
}

function priority(code: string) {
  return priorities.get(code) ?? (isOwnFactoryCoreStyle(code) ? priorities.size : priorities.size + 1);
}

export function compareFactoryPriority(a: Product, b: Product) {
  return priority(a.code) - priority(b.code) || a.code.localeCompare(b.code, "en", { numeric: true });
}

export function homeDiscoveryGroups(products: Product[]) {
  return homeDiscoveryVerticals.map(vertical => {
    if (vertical.id === "work-dress-knit") {
      const leadCodes = ["BQ-OX01", "BQ-WK01", "BQ031", "BQ008", "BQ009", "BQ037"];
      const seen = new Set<string>();
      const ordered: Product[] = [];
      for (const code of leadCodes) {
        const match = products.find(p => p.code === code);
        if (match && !seen.has(match.code)) {
          seen.add(match.code);
          ordered.push(match);
        }
      }
      for (const p of productsInCollection("breathable-lace-up", products).sort(compareFactoryPriority)) {
        if (!seen.has(p.code)) {
          seen.add(p.code);
          ordered.push(p);
        }
      }
      return { ...vertical, products: ordered };
    }
    const items = productsInCollection(vertical.collectionSlug!, products).slice().sort(compareFactoryPriority);
    return { ...vertical, products: items };
  });
}

export function diverseProductPreview(products: Product[], limit = 12, excludeCodes: readonly string[] = []) {
  const excluded = new Set(excludeCodes);
  return products
    .filter(product => isOwnFactoryCoreStyle(product.code) && !excluded.has(product.code))
    .sort(compareFactoryPriority)
    .slice(0, Math.max(0, limit));
}
