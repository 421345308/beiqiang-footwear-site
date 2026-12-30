import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";
import BuyerResourceArticle from "../../components/BuyerResourceArticle";
import { ResourceCta, ResourceProductLink, ResourceView } from "../../components/ResourceTracking";
import { resourceInquiryHref } from "../../lib/resource-inquiry";
import ProductCard from "../../components/ProductCard";
import { products } from "../../data/products";
import { buyerResources, getBuyerResource } from "../../data/resources";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return buyerResources.map((resource) => ({ slug: resource.slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resource = getBuyerResource((await params).slug); if (!resource) return {};
  const canonical = `https://www.beiqiang.online/resources/${resource.slug}/`;
  const title = resource.metaTitle || `${resource.title} | Beiqiang Footwear`;
  return { title, description: resource.description, alternates: { canonical, languages: { en: canonical, "zh-CN": `https://www.beiqiang.online/zh/resources/${resource.slug}/`, "x-default": canonical } }, openGraph: { title, description: resource.description, url: canonical, type: "article" } };
}

export default async function ResourcePage({ params }: Props) {
  const resource = getBuyerResource((await params).slug); if (!resource) notFound();
  const relatedProducts = resource.relatedProductCodes.map((code) => products.find((product) => product.code === code)).filter((product) => product !== undefined);
  const url = `https://www.beiqiang.online/resources/${resource.slug}/`;
  const structuredData = { "@context": "https://schema.org", "@graph": [
    { "@type": "Article", headline: resource.title, description: resource.description, datePublished: "2026-08-24", dateModified: resource.updated, mainEntityOfPage: url, author: { "@type": "Organization", name: "Quanzhou Beiqiang Footwear & Apparel Co., Ltd." }, publisher: { "@type": "Organization", name: "Quanzhou Beiqiang Footwear & Apparel Co., Ltd." } },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.beiqiang.online/" }, { "@type": "ListItem", position: 2, name: "Sourcing resources", item: "https://www.beiqiang.online/resources/" }, { "@type": "ListItem", position: 3, name: resource.title, item: url }] },
    ...(resource.faqs?.length ? [{ "@type": "FAQPage", mainEntity: resource.faqs.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) }] : []),
  ] };
  const quoteHref = resourceInquiryHref(resource, "en");
  return <main><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} /><ResourceView slug={resource.slug} /><SiteHeader chineseHref={`/zh/resources/${resource.slug}/`} />
    <div className="resource-breadcrumb"><Link href="/resources/">Sourcing resources</Link><span>›</span><span>{resource.title}</span></div>
    <article className="resource-article">
      <header><p className="eyebrow">{resource.eyebrow}</p><h1>{resource.title}</h1><p>{resource.description}</p><div><span>{resource.audience}</span><span>{resource.readingTime}</span><span>Updated {resource.updated}</span></div></header>
      <section className="resource-article-opening"><p>{resource.introduction}</p><strong>{resource.outcome}</strong></section>
      <div className="resource-article-layout"><div className="resource-article-body">{resource.sections.map((section) => <section key={section.heading}><h2>{section.heading}</h2>{section.copy.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.table ? <div style={{ overflowX: "auto", margin: "20px 0 12px", border: "1px solid #d9d1c5", background: "#fff" }}><table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px", lineHeight: 1.55 }}>{section.table.caption ? <caption style={{ captionSide: "top", textAlign: "left", padding: "10px 14px", fontSize: "12px", fontWeight: 700, color: "#575046", background: "#f5f1eb", borderBottom: "1px solid #d9d1c5" }}>{section.table.caption}</caption> : null}<thead><tr>{section.table.headers.map((header) => <th key={header} scope="col" style={{ textAlign: "left", padding: "10px 12px", background: "#f8f6f2", borderBottom: "1px solid #d9d1c5", color: "#1c1917", fontWeight: 700, whiteSpace: "nowrap" }}>{header}</th>)}</tr></thead><tbody>{section.table.rows.map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex} style={{ padding: "10px 12px", borderBottom: "1px solid #ece6dd", color: cellIndex === 0 ? "#1c1917" : "#44403c", fontWeight: cellIndex === 0 ? 600 : 400, verticalAlign: "top" }}>{cell}</td>)}</tr>)}</tbody></table></div> : null}{section.bullets?.length ? <ul>{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul> : null}</section>)}</div><aside className="resource-checklist"><small>BUYER CHECKLIST</small><h2>Prepare before the next review</h2><ol>{resource.checklist.map((item) => <li key={item}>{item}</li>)}</ol><p>Unknown items can be marked for confirmation. Do not guess technical or commercial facts.</p><ResourceCta slug={resource.slug} href={quoteHref}>Discuss this sourcing project</ResourceCta><p style={{ marginTop: "10px" }}><Link href="/request-quote/" className="text-link">Request a 24h written FOB quote →</Link></p></aside></div>
    </article>
    <BuyerResourceArticle slug={resource.slug} locale="en" />
    {resource.faqs?.length ? <section className="section resource-faq" id="faq"><div className="section-heading compact"><div><p className="eyebrow">FREQUENTLY ASKED QUESTIONS</p><h2>Quick factual answers for buyers.</h2></div></div><div className="faq-list">{resource.faqs.map((item) => <details key={item.question}><summary>{item.question}<span aria-hidden="true">+</span></summary><p>{item.answer}</p></details>)}</div></section> : null}
    <section className="section resource-products"><div className="section-heading"><div><p className="eyebrow">EXPLORE SHOE STYLES</p><h2>Find styles for your range.</h2></div><p>Compare the shoes, colours and details, then discuss the styles that fit your market.</p></div>{resource.relatedCollection ? <p><Link href={`/collections/${resource.relatedCollection}/`}>Browse related styles →</Link></p> : null}<div className="product-grid catalog-grid">{relatedProducts.map((product) => <div key={product.code} className="resource-product-wrapper"><ProductCard product={product} /><ResourceProductLink slug={resource.slug} href={`/products/${product.slug}/`} styleCode={product.code}>View {product.code} details →</ResourceProductLink><ResourceCta slug={resource.slug} href={resourceInquiryHref(resource, "en", product.code)} className="text-link">Request a quote for {product.code} →</ResourceCta></div>)}</div></section>
    <section className="resource-article-close"><div><p className="eyebrow eyebrow-light">NEXT COMMERCIAL STEP</p><h2>{resource.nextStep}</h2><p>A website request starts review. Price, samples, production and payment still require written confirmation and the agreed formal transaction channel.</p></div><div><ResourceCta slug={resource.slug} href={quoteHref} className="button button-light">Discuss your buying brief</ResourceCta><Link href="/request-quote/">Direct FOB quote form →</Link><Link href="/resources/">Compare all buyer guides →</Link></div></section>
    <section className="section resource-hub-intro resource-related-guides"><div className="section-heading"><div><p className="eyebrow">MORE BUYER GUIDES</p><h2>Continue with the next decision.</h2></div><p>Each guide covers one point where a sourcing project usually loses clarity. Open the one that matches your next step.</p></div><div className="resource-card-grid">{buyerResources.filter((item) => item.slug !== resource.slug).map((item, index) => <article key={item.slug}><span>{String(index + 1).padStart(2, "0")}</span><small>{item.eyebrow}</small><h3>{item.title}</h3><p>{item.description}</p><div><b>{item.audience}</b><i>{item.readingTime}</i></div><Link href={`/resources/${item.slug}/`}>Open buyer guide <span aria-hidden="true">→</span></Link></article>)}</div></section>
    <SiteFooter />
  </main>;
}
