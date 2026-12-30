// Navigation and SEO use the published route coverage below.
// New locales expose the localized sourcing journey; secondary EN/ZH tools remain explicit.
export const publicLocales = [
  { id: "en", hreflang: "en", label: "English", prefix: "" },
  { id: "zh", hreflang: "zh-CN", label: "简体中文", prefix: "/zh" },
  { id: "de", hreflang: "de", label: "Deutsch", prefix: "/de" },
  { id: "fr", hreflang: "fr", label: "Français", prefix: "/fr" },
  { id: "es", hreflang: "es", label: "Español", prefix: "/es" },
] as const;
export type PublicLocale = (typeof publicLocales)[number]["id"];
export type LegacyLocale = "en" | "zh";
export const wholesaleSlugs = [
  "wide-toe-box-shoes-wholesale",
  "big-size-eu-48-mens-shoes-factory",
  "6e-wide-winter-boots-oem",
  "breathable-knit-walking-shoes-oem",
  "amazon-fba-shopify-shoe-supplier",
  "mens-knit-dress-oxford-shoes-wholesale",
  "water-repellent-standing-work-shoes-oem",
] as const;
export type WholesaleSlug = (typeof wholesaleSlugs)[number];
export function isWholesaleSlug(slug: string): slug is WholesaleSlug {
  return wholesaleSlugs.some(item => item === slug);
}
export const wholesalePaths = wholesaleSlugs.map(slug => `/solutions/${slug}/`);
// Five core high-margin verticals focused in navigation and sitemap.xml.
export const coreCollectionSlugs = [
  "wide-toe-box",
  "knit-slip-on",
  "breathable-lace-up",
  "extended-size-shoes",
  "fleece-lined-shoes",
] as const;
// Core localized European collections prioritized in sitemap.xml (all 5 europeCollectionSlugs remain live HTTP 200).
export const coreEuropeCollectionSlugs = [
  "wide-toe-box",
  "knit-slip-on",
  "breathable-lace-up",
] as const;
// Own-factory core + verified wide-toe / 6E / EU48 flagship SKUs prioritized in English sitemap.xml.
// Excludes kids shoes (bq016, bq030), generic BQ10xx and non-wide external BQ-LQ* to protect crawl budget.
const sitemapExtraHeroProductSlugs = new Set([
  "bq-9002",
  "bq-ox01",
  "bq-wk01",
  "bq-lq068",
  "bq-lq069",
  "bq-lq2588-1",
  "bq-lq2676",
  "bq-lq2660",
  "bq-lq2678",
  "bq-lq062-1",
  "bq-lq071",
  "bq-lq016",
  "bq-lq238",
  "bq-lq2677",
  "bq-lq2667-1",
]);
const sitemapExcludedOwnFactorySlugs = new Set(["bq016", "bq030"]);
export function isEnglishSitemapProductSlug(slug: string) {
  const normalized = slug.toLowerCase();
  if (sitemapExcludedOwnFactorySlugs.has(normalized)) return false;
  return /^bq0\d\d$/.test(normalized) || sitemapExtraHeroProductSlugs.has(normalized);
}
// Top flagship SKUs exposed across localized (ZH/DE/FR/ES) sitemap entries for reciprocal hreflang without crawl bloat.
export const localizedSitemapProductSlugs = [
  "bq001",
  "bq002",
  "bq-ox01",
  "bq-wk01",
  "bq-9002",
  "bq008",
  "bq009",
  "bq031",
  "bq037",
  "bq053",
  "bq-lq068",
  "bq-lq069",
] as const;
const localizedSitemapProductSlugSet = new Set<string>(localizedSitemapProductSlugs);
export function isLocalizedSitemapProductSlug(slug: string) {
  return localizedSitemapProductSlugSet.has(slug.toLowerCase());
}
// Only collections with complete, reviewed local-language content are exposed.
export const europeCollectionSlugs = ["knit-slip-on", "breathable-lace-up", "wide-toe-box", "clogs-and-vented-shoes", "mary-jane-shoes"] as const;
export const europePages = [
  "/",
  "/products/",
  "/product-finder/",
  "/request-quote/",
  "/factory/",
  "/buyer-guide/",
  "/privacy/",
  "/terms/",
  "/line-sheet/",
  "/oem-odm/",
  "/quality-packing/",
  "/sample-order-process/",
  "/sourcing-review/",
];
export function basePublicPath(path: string) {
  return path.replace(/^\/(?:zh|de|fr|es)(?=\/|$)/, "") || "/";
}
export function supportsLocalePath(path: string, locale: PublicLocale) {
  const base = `/${basePublicPath(path).replace(/^\/+|\/+$/g, "")}${basePublicPath(path) === "/" ? "" : "/"}`;
  return (
    locale === "en" ||
    locale === "zh" ||
    europePages.includes(base) ||
    wholesalePaths.includes(base) ||
    europeCollectionSlugs.some(slug => base === `/collections/${slug}/`) ||
    /^\/products\/bq(?:\d{3,4}|-[a-z0-9-]+)\/$/.test(base)
  );
}
export const siteOrigin = "https://www.beiqiang.online";
export function localizedPath(path: string, locale: PublicLocale = "en") {
  const base = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}/`;
  return `${publicLocales.find((item) => item.id === locale)!.prefix}${base}`;
}
export function pageAlternates(path: string, locale: PublicLocale = "en") {
  return {
    canonical: `${siteOrigin}${localizedPath(path, locale)}`,
    languages: Object.fromEntries([
      ...publicLocales
        .filter((item) => supportsLocalePath(path, item.id))
        .map((item) => [
          item.hreflang,
          `${siteOrigin}${localizedPath(path, item.id)}`,
        ]),
      ["x-default", `${siteOrigin}${localizedPath(path, "en")}`],
    ]),
  };
}
export function productPageRoutes(slugs: string[]) {
  return slugs.flatMap((slug) =>
    publicLocales.map((locale) => ({
      pathname: localizedPath(`/products/${slug}`, locale.id).replace(
        /\/$/,
        "",
      ),
      locale: locale.id,
      lang: locale.hreflang,
    })),
  );
}
