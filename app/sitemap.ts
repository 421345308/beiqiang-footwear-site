import type { MetadataRoute } from "next";
import {
  europePages,
  pageAlternates,
  basePublicPath,
  localizedPath,
  publicLocales,
  wholesalePaths,
  coreCollectionSlugs,
  coreEuropeCollectionSlugs,
  isEnglishSitemapProductSlug,
  isLocalizedSitemapProductSlug,
} from "./lib/public-locales.ts";
import { products } from "./data/products";
import { buyerResources } from "./data/resources";
import { sourcingPrograms } from "./data/sourcing-programs";

const origin = "https://www.beiqiang.online";
const factoryVideo = {
  thumbnail: `${origin}/videos/beiqiang-factory-tour-poster.jpg`,
  content: `${origin}/videos/beiqiang-factory-tour.mp4`,
  publicationDate: "2026-09-03T00:00:00+08:00",
  duration: 180,
};

function absolute(route: string) {
  return `${origin}${route ? `${route}/` : "/"}`;
}

function englishRoute(route: string) {
  const base = basePublicPath(route);
  return base === "/" ? "" : base;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/products",
    "/product-finder",
    "/sourcing-review",
    "/line-sheet",
    "/factory",
    "/quality-packing",
    "/oem-odm",
    "/private-label-concept",
    "/sample-order-process",
    "/buyer-guide",
    "/resources",
    "/request-quote",
    "/privacy",
    "/terms",
    "/zh",
    "/zh/products",
    "/zh/product-finder",
    "/zh/sourcing-review",
    "/zh/line-sheet",
    "/zh/factory",
    "/zh/quality-packing",
    "/zh/oem-odm",
    "/zh/private-label-concept",
    "/zh/sample-order-process",
    "/zh/buyer-guide",
    "/zh/resources",
    "/zh/request-quote",
    "/zh/privacy",
    "/zh/terms",
  ];
  const englishProductRoutes = products
    .filter((product) => isEnglishSitemapProductSlug(product.slug))
    .map((product) => `/products/${product.slug}`);
  const localizedProductRoutes = products
    .filter((product) => isLocalizedSitemapProductSlug(product.slug))
    .flatMap((product) =>
      (["zh", "de", "fr", "es"] as const).map((locale) => `/${locale}/products/${product.slug}`),
    );
  const routes = [
    ...staticRoutes,
    ...publicLocales.flatMap((locale) =>
      wholesalePaths.map((path) => localizedPath(path, locale.id).slice(0, -1)),
    ),
    ...europePages.flatMap((path) =>
      (["de", "fr", "es"] as const).map((locale) =>
        localizedPath(path, locale).replace(/\/$/, ""),
      ),
    ),
    ...englishProductRoutes,
    ...localizedProductRoutes,
    ...coreCollectionSlugs.flatMap((slug) => [
      `/collections/${slug}`,
      `/zh/collections/${slug}`,
    ]),
    ...coreEuropeCollectionSlugs.flatMap((slug) =>
      (["de", "fr", "es"] as const).map((locale) =>
        localizedPath(`/collections/${slug}`, locale).replace(/\/$/, ""),
      ),
    ),
    ...sourcingPrograms.flatMap((program) => [
      `/solutions/${program.slug}`,
      `/zh/solutions/${program.slug}`,
    ]),
    ...buyerResources.flatMap((resource) => [
      `/resources/${resource.slug}`,
      `/zh/resources/${resource.slug}`,
    ]),
  ];
  const routeSet = new Set(routes);

  return [...routeSet].map((route) => {
    const enRoute = englishRoute(route);
    const product = products.find(
      (item) =>
        route === `/products/${item.slug}` ||
        route === `/zh/products/${item.slug}` ||
        route === `/de/products/${item.slug}` ||
        route === `/fr/products/${item.slug}` ||
        route === `/es/products/${item.slug}`,
    );
    const isChinese = route === "/zh" || route.startsWith("/zh/");
    const isFactoryPage = route === "/factory" || route === "/zh/factory";
    const availableLanguages = Object.fromEntries(
      publicLocales
        .filter((item) => {
          const localized = localizedPath(enRoute || "/", item.id).replace(/\/$/, "");
          return routeSet.has(localized);
        })
        .map((item) => [item.hreflang, `${origin}${localizedPath(enRoute || "/", item.id)}`]),
    );
    const hasAlternates = Object.keys(availableLanguages).length > 1;

    return {
      url: absolute(route),
      ...(hasAlternates
        ? {
            alternates: {
              languages: {
                ...availableLanguages,
                ...(routeSet.has(enRoute)
                  ? { "x-default": pageAlternates(enRoute || "/").languages["x-default"] }
                  : {}),
              },
            },
          }
        : {}),
      ...(product
        ? { images: product.images.map((image) => `${origin}${image}`) }
        : {}),
      ...(isFactoryPage
        ? {
            videos: [
              {
                title: isChinese
                  ? "贝强鞋业泉州工厂与制鞋生产流程实拍"
                  : "Beiqiang Footwear Quanzhou Factory & Production Workflow Tour",
                thumbnail_loc: factoryVideo.thumbnail,
                description: isChinese
                  ? "展示贝强鞋业场地外景、材料准备、鞋面车缝、生产线处理、鞋品检查与包装准备的3分钟实拍视频，配有英文旁白、原创背景音乐及中英文同步字幕。"
                  : "A three-minute tour of Beiqiang Footwear showing the working-site exterior, material preparation, upper stitching, line handling, shoe checking and packing preparation in Quanzhou, China, with English narration, original background music and synchronized captions.",
                content_loc: factoryVideo.content,
                duration: factoryVideo.duration,
                publication_date: factoryVideo.publicationDate,
                family_friendly: "yes" as const,
                requires_subscription: "no" as const,
                live: "no" as const,
              },
            ],
          }
        : {}),
    };
  });
}
