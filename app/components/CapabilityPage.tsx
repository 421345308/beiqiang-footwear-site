import FactoryOrderCard from "./FactoryOrderCard";
import Link from "next/link";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";
import FactoryEvidenceVideo from "./FactoryEvidenceVideo";
import FactoryReviewPack from "./FactoryReviewPack";
import FactoryComparisonTable from "./FactoryComparisonTable";
import { factoryVideoSchema } from "../lib/factory-video-schema";
import type { ReactNode } from "react";

export type CapabilityPageData = {
  eyebrow: string;
  title: string;
  introduction: string;
  primaryCta: string;
  primaryHref?: string;
  proofLabel: string;
  proofTitle: string;
  proofCopy: string;
  images: { src: string; alt: string; caption: string }[];
  evidenceVideo?: boolean;
  stepsTitle: string;
  steps: { title: string; copy: string }[];
  confirmedTitle: string;
  confirmed: string[];
  confirmTitle: string;
  confirm: string[];
  closingTitle: string;
  closingCopy: string;
  chineseHref: string;
  factoryReviewPackProductCount?: number;
};

export default function CapabilityPage({ data, heroAside }: { data: CapabilityPageData; heroAside?: ReactNode }) {
  const webImage = (src: string) => src.startsWith("/factory/") ? src.replace("/factory/", "/factory-web/").replace(/\.(?:jpe?g|png)$/i, ".webp") : src;
  return (
    <main lang="en" className="capability-page">
      {data.evidenceVideo ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(factoryVideoSchema("en")).replace(/</g, "\\u003c"),
          }}
        />
      ) : null}
      <SiteHeader chineseHref={data.chineseHref} />
      <section className="capability-hero">
        <div>
          <p className="eyebrow">{data.eyebrow}</p>
          <h1>{data.title}</h1>
          <p className="hero-lead">{data.introduction}</p>
          <div className="hero-actions">
            <Link className="button" href={data.primaryHref || "/request-quote/"}>{data.primaryCta}</Link>
            {data.evidenceVideo && (
              <a className="button button-secondary" href="/downloads/beiqiang-own-factory-knit-widetoe-catalog-2026.pdf" target="_blank" rel="noreferrer">Download 4-page catalog (PDF)</a>
            )}
            <Link className="text-link" href="/products/">Shortlist products <span aria-hidden="true">→</span></Link>
          </div>
        </div>
        <FactoryOrderCard locale="en" />
      </section>
      {heroAside}

      <section className="section capability-proof">
        <div className="section-heading">
          <div><p className="eyebrow">{data.proofLabel}</p><h2>{data.proofTitle}</h2></div>
          <p>{data.proofCopy}</p>
        </div>
        {data.evidenceVideo && <FactoryEvidenceVideo />}
        <div className={data.evidenceVideo ? "capability-gallery factory-tour-gallery" : "capability-gallery"}>
          {data.images.map((image, index) => (
            <figure key={image.src} className={index === 0 ? "capability-gallery-lead" : ""}>
              <img src={webImage(image.src)} alt={image.alt} loading={index > 0 ? "lazy" : undefined} decoding="async" />
              <figcaption>{image.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="section capability-process">
        <div className="section-heading compact"><div><p className="eyebrow">HOW WE WORK TOGETHER</p><h2>{data.stepsTitle}</h2></div></div>
        <div className="capability-step-grid">
          {data.steps.map((step, index) => <article key={step.title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{step.title}</h3><p>{step.copy}</p></article>)}
        </div>
      </section>

      {data.chineseHref === "/zh/oem-odm/" && <FactoryComparisonTable locale="en" />}

      <section className="capability-checks">
        <article><p className="eyebrow eyebrow-light">START HERE</p><h2>{data.confirmedTitle}</h2><ul>{data.confirmed.map((item) => <li key={item}>{item}</li>)}</ul></article>
        <article><p className="eyebrow">BEFORE YOU ORDER</p><h2>{data.confirmTitle}</h2><ul>{data.confirm.map((item) => <li key={item}>{item}</li>)}</ul></article>
      </section>

      {data.factoryReviewPackProductCount ? <FactoryReviewPack productCount={data.factoryReviewPackProductCount} /> : null}

      <section className="section capability-closing">
        <div><p className="eyebrow">NEXT STEP</p><h2>{data.closingTitle}</h2><p>{data.closingCopy}</p></div>
        <div className="hero-actions"><Link className="button" href="/request-quote/">Request a quote</Link><a className="text-link" href="https://wa.me/8618959805256" target="_blank" rel="noreferrer">Discuss on WhatsApp <span aria-hidden="true">→</span></a></div>
      </section>
      <SiteFooter />
    </main>
  );
}
