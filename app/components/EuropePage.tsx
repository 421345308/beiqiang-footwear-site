import { notFound } from "next/navigation";
import WholesaleSolution, { wholesaleMetadata } from "./WholesaleSolution";
import { wholesaleCopy } from "../data/wholesale-solutions";
import WholesaleLinks from "./WholesaleLinks";
import Link from "next/link";
import FactoryOrderCard from "./FactoryOrderCard";
import type { Metadata } from "next";
import {
  t,
  europeLocales,
  type EuropeLocale,
  type CopyKey,
  categories,
  translatedCategory,
} from "../data/europe-copy";
import { selectedAssortment, selectedCatalogue } from "../data/selected-assortment";
import { productMatchesCatalogDirection } from "../lib/catalog-filtering";
import { productTitle } from "../data/europe-products";
import { products } from "../data/products";
import { discoveryCategories } from "../data/product-discovery";
import { europeCollection } from "../data/europe-collections";
import { procurementGuides, sourcingBrief, termsSummary } from "../data/europe-procurement";
import {
  localizedPath,
  pageAlternates,
  europePages,
  isWholesaleSlug,
  europeCollectionSlugs,
  siteOrigin,
} from "../lib/public-locales";
import { productSchema } from "../lib/product-schema";
import { productMediaUrl } from "../lib/product-media-url";
import { productPresentation } from "../lib/product-presentation";
import { versionedCatalogueUrl } from "../lib/catalog-downloads";
import EuropeShell from "./EuropeShell";
import EuropeCatalog from "./EuropeCatalog";
import EuropeProductFinder from "./EuropeProductFinder";
import EuropeProduct, { EuropeCard, EuropeHeroPhoto } from "./EuropeProduct";
import EuropeInquiry from "./EuropeInquiry";
import EuropePrivacyChoices from "./EuropePrivacyChoices";
import WorkshopStyles from "./WorkshopStyles";
import EuropeCollection from "./EuropeCollection";

const titles: Record<string, CopyKey> = {
  "/": "hero",
  "/products/": "products",
  "/product-finder/": "finder",
  "/request-quote/": "quote",
  "/factory/": "factoryTitle",
  "/buyer-guide/": "guide",
  "/privacy/": "privacy",
  "/terms/": "terms",
  "/line-sheet/": "lineSheet",
  "/oem-odm/": "branding",
  "/quality-packing/": "specs",
  "/sample-order-process/": "processTitle",
  "/sourcing-review/": "custom",
};
function pageCopy(locale: EuropeLocale, key: CopyKey) {
  return t(locale, key)
    .replaceAll("{selected}", String(selectedCatalogue.styleCount))
    .replaceAll("{pages}", String(selectedCatalogue.pageCount));
}
function resolve(locale: string, path: string) {
  if (!europeLocales.includes(locale as EuropeLocale)) notFound();
  const product = products.find((p) => path === `/products/${p.slug}/`);
  const collectionSlug = path.match(/^\/collections\/([^/]+)\/$/)?.[1];
  const collection = collectionSlug && europeCollectionSlugs.some(slug => slug === collectionSlug) ? collectionSlug : undefined;
  const slug = path.match(/^\/solutions\/([^/]+)\/$/)?.[1];
  const solution = slug && isWholesaleSlug(slug) ? slug : undefined;
  if (!product && !collection && !solution && !europePages.includes(path)) notFound();
  return { locale: locale as EuropeLocale, product, collection, solution };
}
export function europeMetadata(localeId: string, path: string): Metadata {
  const { locale, product, collection, solution } = resolve(localeId, path);
  if (solution) return wholesaleMetadata(locale, solution);
  const guidance = procurementGuides[locale][path];
  const brief = path === "/sourcing-review/" ? sourcingBrief[locale] : undefined;
  const title = product
    ? `${product.code} · ${productTitle(product, locale)}`
    : collection ? europeCollection(collection, locale)!.title
    : guidance?.title ?? brief?.title ?? t(locale, titles[path]);
  const description = product
    ? productPresentation(product, locale)?.summary || `${productTitle(product, locale)}. ${t(locale, "availability")}`
    : collection ? europeCollection(collection, locale)!.description
    : path === "/terms/" ? termsSummary[locale]
    : guidance?.intro ?? brief?.intro ?? pageCopy(
        locale,
        path === "/"
          ? "intro"
          : path === "/products/" || path === "/product-finder/"
            ? "catalogIntro"
            : path === "/request-quote/"
              ? "quoteIntro"
              : path === "/factory/"
                ? "factoryText"
                : path === "/line-sheet/"
                  ? "catalogueSummary"
                : path === "/privacy/"
                  ? "privacyText"
                  : "samplesText",
      );
  return {
    title: `${title} | Beiqiang`,
    description,
    alternates: pageAlternates(path, locale),
    openGraph: {
      title,
      description,
      url: `${siteOrigin}${localizedPath(path, locale)}`,
      locale: { de: "de_DE", fr: "fr_FR", es: "es_ES" }[locale],
      images: [
        {
          url: product ? productMediaUrl(product.images[0]) : "/og.jpg",
          alt: title,
        },
      ],
    },
  };
}
export default function EuropePage({
  locale: localeId,
  path,
}: {
  locale: string;
  path: string;
}) {
  const { locale, product, collection, solution } = resolve(localeId, path);
  if (solution) return <EuropeShell locale={locale} path={path}>
    <WholesaleSolution locale={locale} slug={solution} />
  </EuropeShell>;
  const guidance = procurementGuides[locale][path];
  const href = (p: string) => localizedPath(p, locale);
  const steps = (
    <div className="europe-process">
      {[1, 2, 3, 4].map((n) => (
        <article key={n}>
          <h3>{t(locale, `step${n}` as CopyKey)}</h3>
          <p>{t(locale, `step${n}text` as CopyKey)}</p>
        </article>
      ))}
    </div>
  );
  let content;
  if (product) {
    const name = productTitle(product, locale);
    const schema = productSchema(product, name, productPresentation(product, locale)?.summary || name, siteOrigin + href(path));
    content = (
      <>
        {schema && <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org", "@type": "BreadcrumbList",
          itemListElement: [["/", t(locale, "home")], ["/products/", t(locale, "products")], [path, product.code]].map(([route, name], i) => ({
            "@type": "ListItem", position: i + 1, name, item: `${siteOrigin}${href(route)}`,
          })),
        }).replace(/</g, "\\u003c") }} />
        <EuropeProduct product={product} locale={locale} />
      </>
    );
  } else if (collection)
    content = <EuropeCollection slug={collection} locale={locale} />;
  else if (path === "/product-finder/")
    content = <EuropeProductFinder locale={locale} />;
  else if (path === "/products/")
    content = (
      <EuropeCatalog locale={locale} />
    );
  else if (path === "/request-quote/" || path === "/sourcing-review/")
    content = <EuropeInquiry locale={locale} sourcing={path === "/sourcing-review/"} />;
  else if (path === "/")
    content = (
      <>
        <section className="europe-hero">
          <div>
            <p className="eyebrow">BEIQIANG · QUANZHOU</p>
            <h1>{t(locale, "hero")}</h1>
            <p>{t(locale, "intro")}</p>
            <div className="europe-actions">
              <a className="button" href="#selected-styles">
                {t(locale, "selectedBrowse")} ↗
              </a>
              <a className="button button-secondary" href="/downloads/beiqiang-own-factory-knit-widetoe-catalog-2026.pdf" target="_blank" rel="noreferrer">
                {wholesaleCopy[locale].catalogPdf} ↓
              </a>
              <a className="studio-text-link" href={`${href("/request-quote")}?program=private-label-walking-shoes`}>
                {t(locale, "custom")} →
              </a>
            </div>
          </div>
          <EuropeHeroPhoto
            product={products.find((p) => p.code === "BQ051")!}
            locale={locale}
          />
        </section>
        <section className="europe-content" id="selected-styles">
          <h2>{t(locale, "selectTitle")}</h2>
          <p className="europe-lead">{t(locale, "selectedIntro")}</p>
          <div className="studio-product-grid">
            {selectedAssortment
              .map(({ code }) => products.find((p) => p.code === code))
              .filter(Boolean)
              .map((p) => (
                <EuropeCard key={p!.code} product={p!} locale={locale} />
              ))}
          </div>
          <a
            className="button button-secondary europe-more"
            href={href("/line-sheet")}
          >
            {t(locale, "lineSheet")} ↗
          </a>
        </section>
        <section className="europe-content europe-tinted" id="product-categories">
          <h2>{t(locale, "browseCategories")}</h2>
          <p className="europe-lead">{t(locale, "findText")}</p>
          <nav className="europe-category-grid" aria-label={t(locale, "category")}>
            {(Object.keys(categories) as (keyof typeof categories)[]).map(key => {
              const count = products.filter(p => productMatchesCatalogDirection(p, key)).length;
              const slug = discoveryCategories.find(item => item.direction === key)?.slug;
              const target = slug && europeCollectionSlugs.some(item => item === slug) ? href(`/collections/${slug}`) : `${href("/products")}?direction=${key}`;
              return count ? <a key={key} href={target}><strong>{translatedCategory(locale, key)}</strong><span>{count} {t(locale, "styleCount")} ↗</span></a> : null;
            })}
          </nav>
          <a className="button button-secondary europe-more" href={href("/products")}>{t(locale, "browseAll")} ↗</a>
        </section>
        <section className="europe-content europe-purchase-paths">
          <h2>{t(locale, "startingPoint")}</h2>
          <div className="europe-path-grid">
            <article><h3>{t(locale, "existingTitle")}</h3><p>{t(locale, "existingText")}</p><a href={href("/products")}>{t(locale, "browse")} ↗</a></article>
            <article><h3>{t(locale, "brandTitle")}</h3><p>{t(locale, "brandText")}</p><a href={href("/oem-odm")}>{t(locale, "branding")} ↗</a></article>
            <article><h3>{t(locale, "findTitle")}</h3><p>{t(locale, "findText")}</p><a href="#product-categories">{t(locale, "browseCategories")} ↑</a></article>
          </div>
        </section>
        <section className="europe-content europe-tinted">
          <h2>{t(locale, "factoryRange")}</h2>
          <p className="europe-lead">{t(locale, "supplyIntro")}</p>
          <p>{t(locale, "factoryText")}</p>
          <FactoryOrderCard locale={locale} />
          <a href={href("/factory")}>{t(locale, "factory")} ↗</a>
        </section>
        <section className="europe-content">
          <h2>{t(locale, "processTitle")}</h2>
          {steps}
        </section>
      </>
    );
  else
    content = (
      <section className="europe-content europe-editorial">
        <p className="eyebrow">BEIQIANG</p>
        <h1>{guidance?.title ?? t(locale, titles[path])}</h1>
        {path === "/factory/" ? (
          <>
            <p className="europe-lead">{t(locale, "factoryText")}</p>
            <WorkshopStyles locale={locale} />
            <video
              controls
              preload="metadata"
              poster="/videos/beiqiang-factory-tour-poster.jpg"
              width={1280}
              height={720}
              aria-label={t(locale, "factoryTitle")}
            >
              <source
                src="/videos/beiqiang-factory-tour.mp4"
                type="video/mp4"
              />
              <track
                kind="captions"
                src="/videos/beiqiang-factory-tour.en.vtt"
                srcLang="en"
                label="English"
              />
              <track
                kind="captions"
                src="/videos/beiqiang-factory-tour.zh.vtt"
                srcLang="zh"
                label="简体中文"
              />
            </video>
            <p className="europe-note">{t(locale, "videoNote")}</p>
            <h2>{t(locale, "factoryRange")}</h2>
            <p>{t(locale, "supplyIntro")}</p>
          </>
        ) : path === "/privacy/" ? (
          <>
            <p>{t(locale, "privacyText")}</p>
            <p>{t(locale, "storageText")}</p>
            <EuropePrivacyChoices locale={locale} />
          </>
        ) : path === "/terms/" ? (
          <p>{t(locale, "termsText")}</p>
        ) : path === "/line-sheet/" ? (
          <>
            <p className="europe-lead">{pageCopy(locale, "catalogueSummary")}</p>
            <div className="europe-catalogue-options">
            <article><h2>{pageCopy(locale, "selectedCatalogue")}</h2><p>{pageCopy(locale, "selectedPdfNote")}</p>
            <a className="button" href={versionedCatalogueUrl(selectedCatalogue.path)} download>{t(locale, "selectedDownload")} ↗</a>
            <Link className="studio-text-link" href="/line-sheet/">{t(locale, "selectedPreview")} ↗</Link></article>
            <article><h2>{pageCopy(locale, "fullCatalogue")}</h2>
            <p>{t(locale, "pdfNote")}</p>
            <a className="button" href={versionedCatalogueUrl(`/downloads/beiqiang-footwear-line-sheet-${locale}-2026.pdf`)} download>
              {t(locale, "downloadPdf")}
            </a>
            <a className="studio-text-link" href={href("/products")}>
              {t(locale, "browse")}
            </a>
            </article></div>
          </>
        ) : guidance ? (
          <>
            <p className="europe-lead">{guidance.intro}</p>
            {guidance.photoAlt && (
              <a className="procurement-photo" href={href("/factory")}>
                <img src="/factory-video-stills/shoe-packing.webp" alt={guidance.photoAlt} width={1600} height={900} loading="lazy" />
                <span>{t(locale, "factoryTitle")} ↗</span>
              </a>
            )}
            <div className="europe-process procurement-sections">
              {guidance.sections.map(([title, body]) => <article key={title}><h2>{title}</h2><p>{body}</p></article>)}
            </div>
            {path === "/buyer-guide/" && (
              <nav className="europe-actions">
                <WholesaleLinks locale={locale} />
                <a href={href("/sample-order-process")}>{procurementGuides[locale]["/sample-order-process/"]?.title} ↗</a>
                <a href={href("/quality-packing")}>{procurementGuides[locale]["/quality-packing/"]?.title} ↗</a>
              </nav>
            )}
          </>
        ) : null}
        {["/factory/", "/oem-odm/", "/quality-packing/", "/sample-order-process/"].includes(path) && <FactoryOrderCard locale={locale} />}
        <div className="europe-actions">
          <a className="button" href={`${href("/request-quote")}${path === "/oem-odm/" ? "?program=private-label-walking-shoes" : path === "/sample-order-process/" ? "?program=wholesale-walking-shoes" : ""}`}>
            {t(locale, path === "/oem-odm/" ? "custom" : path === "/sample-order-process/" ? "sampleRequest" : "quote")} ↗
          </a>
          <a href={href("/products")}>{t(locale, "browse")}</a>
        </div>
      </section>
    );
  return (
    <EuropeShell locale={locale} path={path}>
      {content}
    </EuropeShell>
  );
}
