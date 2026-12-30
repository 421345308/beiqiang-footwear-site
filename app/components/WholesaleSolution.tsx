/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { wholesaleCopy } from "../data/wholesale-solutions";
import { wholesaleAssortment } from "../data/wholesale-assortment";
import { productNameZh, factZh } from "../data/products-zh";
import { productTitle, productSizeNote } from "../data/europe-products";
import { localizedPath, pageAlternates, siteOrigin, type PublicLocale, type WholesaleSlug } from "../lib/public-locales";
import { productMediaUrl } from "../lib/product-media-url";
import FactoryOrderCard from "./FactoryOrderCard";
import LandedCostCalculator from "./LandedCostCalculator";

export function wholesaleMetadata(locale: PublicLocale, slug: WholesaleSlug): Metadata {
  const { title, intro } = wholesaleCopy[locale].pages[slug];
  const alternates = pageAlternates(`/solutions/${slug}`, locale);
  return {
    title: `${title} | Beiqiang`, description: intro, alternates,
    openGraph: { title, description: intro, url: alternates.canonical, type: "website" },
    twitter: { card: "summary", title, description: intro },
  };
}

export default function WholesaleSolution({ locale, slug }: { locale: PublicLocale; slug: WholesaleSlug }) {
  const copy = wholesaleCopy[locale];
  const page = copy.pages[slug];
  const path = localizedPath(`/solutions/${slug}`, locale);
  const quoteHref = localizedPath("/request-quote", locale) + "?program=" + slug;
  const factoryHref = localizedPath("/factory", locale);
  const proofPhotos = [
    "/factory-video-stills/factory-exterior.webp",
    "/factory-video-stills/stitching-line.webp",
    "/factory-video-stills/materials-storage.webp",
  ] as const;
  const items = wholesaleAssortment(slug).map(product => ({
    product, href: localizedPath(`/products/${product.slug}`, locale),
    name: locale === "en" ? product.name : locale === "zh" ? productNameZh(product) : productTitle(product, locale),
    sizeNote: !product.sizeNote ? "" : locale === "en" ? product.sizeNote
      : locale === "zh" ? factZh(product.sizeNote) : productSizeNote(product.sizeNote, locale),
  }));
  const faq = [[page.question, page.answer], [copy.sampleQuestion, copy.sampleAnswer]];
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CollectionPage", "@id": siteOrigin + path, url: siteOrigin + path,
        name: page.title, description: page.intro, inLanguage: locale,
        mainEntity: { "@type": "ItemList", itemListElement: items.map(({ href, name }, i) => ({
          "@type": "ListItem", position: i + 1, url: siteOrigin + href, name,
        })) },
      },
      { "@type": "FAQPage", "@id": siteOrigin + path + "#faq", inLanguage: locale,
        mainEntity: faq.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
      },
    ],
  };
  return <article className="wholesale-solution">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <header className="wholesale-intro">
      <p className="eyebrow">{copy.factory}</p>
      <h1>{page.title}</h1>
      <p>{page.intro}</p>
      <div className="studio-hero-actions">
        <a className="button" href={quoteHref + "&sample=2"}>{copy.sample}</a>
        <a className="studio-text-link" href={quoteHref}>{copy.quote} <span aria-hidden="true">→</span></a>
        <a className="studio-text-link" href="/downloads/beiqiang-own-factory-knit-widetoe-catalog-2026.pdf" target="_blank" rel="noreferrer">{copy.catalogPdf} <span aria-hidden="true">↓</span></a>
      </div>
    </header>
    <section className="wholesale-styles">
      <h2>{copy.styles}</h2>
      <div className="studio-product-grid">
        {items.map(({ product, name, href, sizeNote }) => <a className="studio-card" href={href} key={product.code}>
          <span className="product-image"><img src={productMediaUrl(`/catalog-thumbs/${product.slug}.webp`)} alt="" loading="lazy" width={640} height={640} /></span>
          <div className="product-meta"><span className="product-code">{product.code}</span><span>{product.size}</span></div>
          <h3>{name}</h3>
          {sizeNote && <p className="card-size">{sizeNote}</p>}
        </a>)}
      </div>
    </section>
    {slug === "amazon-fba-shopify-shoe-supplier" && (
      <LandedCostCalculator
        locale={locale}
        defaultStyle="widetoe"
        defaultQty={100}
        defaultBranding="logo"
        defaultPacking="opp"
        sourceContext={`solution_${slug}`}
      />
    )}
    <section className="wholesale-factory-proof">
      <div className="wholesale-factory-head">
        <div>
          <p className="eyebrow">{copy.factoryProof.eyebrow}</p>
          <h2>{copy.factoryProof.heading}</h2>
          <p>{copy.factoryProof.body}</p>
        </div>
        <a className="studio-text-link" href={factoryHref}>
          {copy.factoryProof.cta} <span aria-hidden="true">→</span>
        </a>
      </div>
      <div className="wholesale-factory-grid">
        {proofPhotos.map((src, idx) => (
          <figure key={src}>
            <img src={src} alt={copy.factoryProof.captions[idx]} loading="lazy" width={640} height={420} />
            <figcaption>{copy.factoryProof.captions[idx]}</figcaption>
          </figure>
        ))}
      </div>
    </section>
    <div className="wholesale-details">
      <FactoryOrderCard locale={locale} />
      <section id="faq">
        <h2>{copy.questions}</h2>
        {faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
      </section>
    </div>
  </article>;
}
