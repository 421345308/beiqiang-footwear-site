import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { productPageRoutes, publicLocales, europePages, europeCollectionSlugs, basePublicPath, localizedPath, supportsLocalePath, wholesalePaths } from "../app/lib/public-locales.ts";
import { collections } from "../app/data/products.ts";
import { FINDER_STYLE_CODES } from "../edgeone-deploy/cloud-functions/api/catalog-style-codes.js";

const projectRoot = resolve(import.meta.dirname, "..");
const outputRoot = resolve(projectRoot, "edgeone-export-v1");
const clientRoot = resolve(projectRoot, "dist", "client");
const edgeoneConfig = JSON.parse(await readFile(resolve(projectRoot, "edgeone-deploy", "edgeone.json"), "utf8"));
const siteOrigin = "https://www.beiqiang.online";
const factoryVideo = {
  thumbnail: `${siteOrigin}/videos/beiqiang-factory-tour-poster.jpg`,
  content: `${siteOrigin}/videos/beiqiang-factory-tour.mp4`,
  publicationDate: "2026-09-03T00:00:00+08:00",
  duration: 180,
};
const workerUrl = new URL("../dist/server/index.js", import.meta.url);
workerUrl.searchParams.set("edgeone-export", `${process.pid}-${Date.now()}`);

const productSlugs = (await readdir(resolve(projectRoot, "public", "catalog"), { withFileTypes: true }))
  .filter((entry) => entry.isDirectory() && FINDER_STYLE_CODES.has(entry.name.toUpperCase()))
  .map((entry) => entry.name)
  .sort();
const deployedCatalogSlugs = new Set(productSlugs);

// EdgeOne Pages rejects deploy payloads over 20,000 files or 25 MiB per file, so only ship
// assets the public pages actually reference. Unused catalogue directories and the original
// og.png source stay in the repository but are excluded from the deployed bundle.
const shouldCopy = (source) => {
  const relativePath = source.replace(clientRoot, "").replaceAll("\\", "/").replace(/^\//, "");
  if (relativePath === "og.png") return false;
  // public/products holds superseded source photography; every public page now reads from
  // /catalog, /catalog-web or /catalog-thumbs.
  if (relativePath === "products" || relativePath.startsWith("products/")) return false;
  const catalogMatch = relativePath.match(/^(?:catalog|catalog-web|catalog-thumbs)\/([^/]+)/);
  if (!catalogMatch) return true;
  const slug = catalogMatch[1].replace(/\.webp$/i, "");
  return deployedCatalogSlugs.has(slug);
};

await rm(outputRoot, { recursive: true, force: true });
await mkdir(outputRoot, { recursive: true });
await cp(clientRoot, outputRoot, { recursive: true, force: true, filter: shouldCopy });

const { default: worker } = await import(workerUrl.href);
const productRoutes = productPageRoutes(productSlugs).map(route => ({ ...route, output: `${route.pathname.slice(1)}/index.html` }));
const collectionSlugs = collections.map(collection => collection.slug);
const collectionRoutes = collectionSlugs.map((slug) => ({
  pathname: `/collections/${slug}`,
  output: `collections/${slug}/index.html`,
}));
const chineseCollectionRoutes = collectionSlugs.map((slug) => ({
  pathname: `/zh/collections/${slug}`,
  output: `zh/collections/${slug}/index.html`,
}));
const solutionSlugs = ["wholesale-walking-shoes", "private-label-walking-shoes", "oem-knit-shoes"];
const solutionRoutes = solutionSlugs.map((slug) => ({ pathname: `/solutions/${slug}`, output: `solutions/${slug}/index.html` }));
const chineseSolutionRoutes = solutionSlugs.map((slug) => ({ pathname: `/zh/solutions/${slug}`, output: `zh/solutions/${slug}/index.html` }));
const resourceSlugs = ["footwear-rfq-checklist", "shoe-sample-approval-checklist", "private-label-walking-shoes-sourcing-guide", "shoe-moq-guide", "oem-vs-odm-shoes", "shoe-factory-audit-checklist", "how-to-order-shoes-from-china-factory", "wide-fit-shoes-sourcing-guide", "300-pair-flyknit-private-label-shoe-manufacturing-quanzhou"];
const resourceRoutes = resourceSlugs.map((slug) => ({ pathname: `/resources/${slug}`, output: `resources/${slug}/index.html` }));
const chineseResourceRoutes = resourceSlugs.map((slug) => ({ pathname: `/zh/resources/${slug}`, output: `zh/resources/${slug}/index.html` }));
const capabilitySlugs = ["factory", "quality-packing", "oem-odm", "private-label-concept", "product-finder", "sourcing-review", "sample-order-process", "buyer-guide", "buyer-workspace", "line-sheet", "privacy", "terms"];
const searchableCapabilitySlugs = capabilitySlugs.filter((slug) => slug !== "buyer-workspace");
const capabilityRoutes = capabilitySlugs.map((slug) => ({ pathname: `/${slug}`, output: `${slug}/index.html` }));
const chineseCapabilitySlugs = ["line-sheet", "factory", "quality-packing", "oem-odm", "private-label-concept", "product-finder", "sourcing-review", "sample-order-process", "buyer-guide"];
const chineseCapabilityRoutes = chineseCapabilitySlugs.map((slug) => ({ pathname: `/zh/${slug}`, output: `zh/${slug}/index.html` }));
const europeRoutes = publicLocales.filter(l => ["de","fr","es"].includes(l.id)).flatMap(l => europePages.map(path => ({pathname: localizedPath(path,l.id).replace(/\/$/, ""), output: `${localizedPath(path,l.id).slice(1)}index.html`, lang:l.hreflang})));
const europeCollectionRoutes = publicLocales.filter(l => ["de","fr","es"].includes(l.id)).flatMap(l => europeCollectionSlugs.map(slug => {
  const path = localizedPath(`/collections/${slug}`, l.id);
  return { pathname: path.replace(/\/$/, ""), output: `${path.slice(1)}index.html`, lang: l.hreflang };
}));
const routes = [
  ...publicLocales.flatMap(locale => wholesalePaths.map(path => {
    const canonical = localizedPath(path, locale.id);
    return { pathname: canonical.slice(0, -1), output: canonical.slice(1) + "index.html" };
  })),
  ...europeRoutes,
  ...europeCollectionRoutes,
  { pathname: "/release.json", output: "release.json" },
  { pathname: "/", output: "index.html" },
  { pathname: "/products", output: "products/index.html" },
  { pathname: "/resources", output: "resources/index.html" },
  { pathname: "/request-quote", output: "request-quote/index.html" },
  { pathname: "/inquiry-status", output: "inquiry-status/index.html" },
  { pathname: "/zh", output: "zh/index.html" },
  { pathname: "/zh/products", output: "zh/products/index.html" },
  { pathname: "/zh/resources", output: "zh/resources/index.html" },
  { pathname: "/zh/request-quote", output: "zh/request-quote/index.html" },
  { pathname: "/zh/inquiry-status", output: "zh/inquiry-status/index.html" },
  { pathname: "/zh/buyer-workspace", output: "zh/buyer-workspace/index.html" },
  { pathname: "/zh/privacy", output: "zh/privacy/index.html" },
  { pathname: "/zh/terms", output: "zh/terms/index.html" },
  ...chineseCapabilityRoutes,
  ...productRoutes,
  ...collectionRoutes,
  ...chineseCollectionRoutes,
  ...solutionRoutes,
  ...chineseSolutionRoutes,
  ...resourceRoutes,
  ...chineseResourceRoutes,
  ...capabilityRoutes,
  { pathname: "/admin", output: "admin/index.html" },
  { pathname: "/admin/inquiries", output: "admin/inquiries/index.html" },
  { pathname: "/admin/workbench", output: "admin/workbench/index.html" },
];

for (const route of routes) {
  const response = await worker.fetch(
    new Request(siteOrigin + localizedPath(route.pathname), {
      headers: {
        accept: "text/html",
        host: "www.beiqiang.online",
        "x-forwarded-host": "www.beiqiang.online",
        "x-forwarded-proto": "https",
      },
    }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );

  if (!response.ok) throw new Error(`Static render failed for ${route.pathname} with HTTP ${response.status}`);
  const outputFile = resolve(outputRoot, route.output);
  await mkdir(dirname(outputFile), { recursive: true });
  const renderedHtml = await response.text();
  const language = publicLocales.find(l => l.prefix && (route.pathname === l.prefix || route.pathname.startsWith(l.prefix + "/")))?.hreflang || "en";
  let localizedHtml = renderedHtml.replace('<html lang="en">', `<html lang="${language}">`);
  // Every exported counterpart shares reciprocal alternates, including legacy pages.
  const base = basePublicPath(route.pathname);
  const counterparts = publicLocales.filter(l => supportsLocalePath(base,l.id));
  if (route.pathname !== "/release.json" && !/\/(admin|buyer-workspace|inquiry-status)(\/|$)/.test(route.pathname)) {
    localizedHtml = localizedHtml.replace(/<link[^>]+rel="alternate"[^>]*>/gi, "").replace("</head>", counterparts.map(l => `<link rel="alternate" hrefLang="${l.hreflang}" href="${siteOrigin}${localizedPath(base,l.id)}"/>`).join("") + `<link rel="alternate" hrefLang="x-default" href="${siteOrigin}${localizedPath(base,"en")}"/></head>`);
  }
  await writeFile(outputFile, localizedHtml, "utf8");
}

// EdgeOne serves 404.html for unmatched paths. Render the app's not-found route so
// buyers who follow an old link land on a branded page instead of the platform default.
const notFoundProbe = await worker.fetch(
  new Request(`${siteOrigin}/__not-found-probe__/`, {
    headers: {
      accept: "text/html",
      host: "www.beiqiang.online",
      "x-forwarded-host": "www.beiqiang.online",
      "x-forwarded-proto": "https",
    },
  }),
  { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
  { waitUntil() {}, passThroughOnException() {} },
);
const notFoundHtml = await notFoundProbe.text();
if (!notFoundHtml.includes("This address does not exist")) {
  throw new Error(`404 page did not render the branded not-found route (HTTP ${notFoundProbe.status})`);
}
// Next already marks the not-found route noindex; only the title and share tags need
// replacing so an expired link does not present itself as the home page.
const notFoundTitle = "Page Not Found | Beiqiang Footwear";
await writeFile(
  resolve(outputRoot, "404.html"),
  notFoundHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${notFoundTitle}</title>`)
    .replace(/<meta property="og:title" content="[^"]*"/, `<meta property="og:title" content="${notFoundTitle}"`)
    .replace(/<meta name="twitter:title" content="[^"]*"/, `<meta name="twitter:title" content="${notFoundTitle}"`)
    .replace(/<link[^>]*rel="canonical"[^>]*>/g, ""),
  "utf8",
);
await writeFile(
  resolve(outputRoot, "edgeone.json"),
  `${JSON.stringify({
    redirects: edgeoneConfig.redirects,
    headers: [
      {
        source: "/*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        source: "/assets/*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/catalog/*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }],
      },
      {
        source: "/catalog-web/*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }],
      },
      {
        source: "/catalog-thumbs/*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }],
      },
      {
        source: "/factory/*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }],
      },
      {
        source: "/factory-web/*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }],
      },
      {
        source: "/videos/*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }],
      },
      {
        source: "/downloads/*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800" }],
      },
      ...edgeoneConfig.headers,
    ],
  }, null, 2)}\n`,
  "utf8",
);
const sitemapUrls = [
  ...publicLocales.flatMap(locale => wholesalePaths.map(path => ({ path: localizedPath(path, locale.id), frequency: "monthly", priority: "0.8" }))),
  ...europeRoutes.map(route => ({path: route.pathname + "/", frequency: "monthly", priority: "0.7"})),
  ...europeCollectionRoutes.map(route => ({path: route.pathname + "/", frequency: "monthly", priority: "0.7"})),
  ...productRoutes.filter(route => ["de","fr","es"].includes(route.locale)).map(route => ({path:route.pathname + "/", frequency:"monthly", priority:"0.7"})),
  { path: "/", frequency: "weekly", priority: "1.0" },
  { path: "/products/", frequency: "weekly", priority: "0.9" },
  { path: "/resources/", frequency: "weekly", priority: "0.8" },
  { path: "/request-quote/", frequency: "monthly", priority: "0.8" },
  { path: "/zh/", frequency: "weekly", priority: "0.8" },
  { path: "/zh/products/", frequency: "weekly", priority: "0.8" },
  { path: "/zh/resources/", frequency: "weekly", priority: "0.8" },
  { path: "/zh/request-quote/", frequency: "monthly", priority: "0.7" },
  ...chineseCapabilitySlugs.map((slug) => ({ path: `/zh/${slug}/`, frequency: "monthly", priority: slug === "buyer-guide" ? "0.8" : "0.7" })),
  { path: "/zh/privacy/", frequency: "monthly", priority: "0.5" },
  { path: "/zh/terms/", frequency: "monthly", priority: "0.5" },
  ...productSlugs.map((slug) => ({ path: `/products/${slug}/`, frequency: "monthly", priority: ["bq001", "bq002", "bq009"].includes(slug) ? "0.9" : "0.7" })),
  ...productSlugs.map((slug) => ({ path: `/zh/products/${slug}/`, frequency: "monthly", priority: ["bq001", "bq002", "bq009"].includes(slug) ? "0.8" : "0.6" })),
  ...collectionSlugs.map((slug) => ({ path: `/collections/${slug}/`, frequency: "weekly", priority: "0.8" })),
  ...collectionSlugs.map((slug) => ({ path: `/zh/collections/${slug}/`, frequency: "weekly", priority: "0.7" })),
  ...solutionSlugs.map((slug) => ({ path: `/solutions/${slug}/`, frequency: "monthly", priority: "0.8" })),
  ...solutionSlugs.map((slug) => ({ path: `/zh/solutions/${slug}/`, frequency: "monthly", priority: "0.7" })),
  ...resourceSlugs.map((slug) => ({ path: `/resources/${slug}/`, frequency: "monthly", priority: "0.8" })),
  ...resourceSlugs.map((slug) => ({ path: `/zh/resources/${slug}/`, frequency: "monthly", priority: "0.7" })),
  ...searchableCapabilitySlugs.map((slug) => ({ path: `/${slug}/`, frequency: "monthly", priority: slug === "buyer-guide" ? "0.8" : "0.7" })),
];
const productImages = new Map(
  await Promise.all(
    productSlugs.map(async (slug) => {
      const filenames = await readdir(resolve(projectRoot, "public", "catalog", slug));
      return [
        slug,
        filenames
          .filter((filename) => /\.(?:jpe?g|png|webp)$/i.test(filename))
          .sort()
          .map((filename) => `${siteOrigin}/catalog/${slug}/${filename}`),
      ];
    }),
  ),
);
const escapeXml = (value) => value
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&apos;");
const sitemapPathSet = new Set(sitemapUrls.map((url) => url.path));
const renderSitemapUrl = (url) => {
  const enPath = basePublicPath(url.path);

  const productMatch = url.path.match(/^\/(?:(?:zh|de|fr|es)\/)?products\/(bq(?:\d{3,4}|-[a-z0-9-]+))\/$/);
  const isChinese = url.path.startsWith("/zh/");
  const isFactory = url.path === "/factory/" || url.path === "/zh/factory/";
  const alternates = publicLocales.filter(l => sitemapPathSet.has(localizedPath(enPath,l.id))).map(l => `<xhtml:link rel="alternate" hreflang="${l.hreflang}" href="${siteOrigin}${localizedPath(enPath,l.id)}" />`);
  if (sitemapPathSet.has(enPath)) alternates.push(`<xhtml:link rel="alternate" hreflang="x-default" href="${siteOrigin}${enPath}" />`);
  const images = productMatch
    ? (productImages.get(productMatch[1]) || []).map((image) => `<image:image><image:loc>${escapeXml(image)}</image:loc></image:image>`)
    : [];
  const video = isFactory
    ? [`<video:video><video:thumbnail_loc>${factoryVideo.thumbnail}</video:thumbnail_loc><video:title>${escapeXml(isChinese ? "贝强鞋业工厂工作区域与鞋类生产流程实拍" : "Beiqiang footwear factory and production workflow footage")}</video:title><video:description>${escapeXml(isChinese ? "展示贝强鞋业场地外景、材料准备、鞋面车缝、生产线处理、鞋品检查与包装准备的3分钟实拍视频，配有英文旁白、原创背景音乐及中英文同步字幕。" : "A three-minute tour of Beiqiang Footwear showing material preparation, upper stitching, line handling, shoe checking and packing preparation in Quanzhou, China, with English narration, original background music and synchronized captions.")}</video:description><video:content_loc>${factoryVideo.content}</video:content_loc><video:duration>${factoryVideo.duration}</video:duration><video:publication_date>${factoryVideo.publicationDate}</video:publication_date><video:family_friendly>yes</video:family_friendly><video:requires_subscription>no</video:requires_subscription><video:live>no</video:live></video:video>`]
    : [];
  return `  <url><loc>${siteOrigin}${url.path}</loc>${[...alternates, ...images, ...video].join("")}<changefreq>${url.frequency}</changefreq><priority>${url.priority}</priority></url>`;
};
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n${sitemapUrls.map(renderSitemapUrl).join("\n")}\n</urlset>\n`;
await writeFile(resolve(outputRoot, "sitemap.xml"), sitemap, "utf8");
const privateRobotRules = `Disallow: /api/\nDisallow: /admin/\nDisallow: /buyer-workspace/\nDisallow: /inquiry-status/\nDisallow: /zh/buyer-workspace/\nDisallow: /zh/inquiry-status/`;
const robots = `User-agent: Googlebot\nAllow: /\n${privateRobotRules}\n\nUser-agent: OAI-SearchBot\nAllow: /\n${privateRobotRules}\n\nUser-agent: ChatGPT-User\nAllow: /\n${privateRobotRules}\n\nUser-agent: *\nAllow: /\n${privateRobotRules}\n\nSitemap: https://www.beiqiang.online/sitemap.xml\nHost: https://www.beiqiang.online\n`;
await writeFile(resolve(outputRoot, "robots.txt"), robots, "utf8");

// Bundle a standalone entry at the EdgeOne project root. Only rendered HTML
// directories qualify. Assets, unknown routes and unavailable translations pass through.
const aliases = routes.filter(route => route.output.endsWith("/index.html")).map(route => route.pathname);
const middlewareSource = await readFile(new URL("./edgeone-middleware.js", import.meta.url), "utf8");
await writeFile(resolve(projectRoot, "edgeone-deploy", "middleware.js"),
  `// Generated by export-edgeone-static.mjs\nconst pageAliases = new Set(${JSON.stringify(aliases)});\n${middlewareSource}`);

console.log(outputRoot);
