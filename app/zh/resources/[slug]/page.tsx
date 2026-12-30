import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { resourceInquiryHref } from "../../../lib/resource-inquiry";
import ChineseProductCard from "../../../components/ChineseProductCard";
import ChineseSiteHeader from "../../../components/ChineseSiteHeader";
import ChineseSiteFooter from "../../../components/ChineseSiteFooter";
import BuyerResourceArticle from "../../../components/BuyerResourceArticle";
import { ResourceCta, ResourceProductLink, ResourceView } from "../../../components/ResourceTracking";
import { products } from "../../../data/products";
import { chineseBuyerResources, getChineseBuyerResource } from "../../../data/resources-zh";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return chineseBuyerResources.map((resource) => ({ slug: resource.slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resource = getChineseBuyerResource((await params).slug);
  if (!resource) return {};
  const canonical = `https://www.beiqiang.online/zh/resources/${resource.slug}/`;
  const english = `https://www.beiqiang.online/resources/${resource.slug}/`;
  const title = resource.metaTitle || `${resource.title} | 贝强鞋业`;
  return { title, description: resource.description, alternates: { canonical, languages: { "zh-CN": canonical, en: english, "x-default": english } }, openGraph: { title, description: resource.description, url: canonical, type: "article", locale: "zh_CN" } };
}

export default async function ChineseResourcePage({ params }: Props) {
  const resource = getChineseBuyerResource((await params).slug);
  if (!resource) notFound();
  const relatedProducts = resource.relatedProductCodes.map((code) => products.find((product) => product.code === code)).filter((product) => product !== undefined);
  const url = `https://www.beiqiang.online/zh/resources/${resource.slug}/`;
  const structuredData = { "@context": "https://schema.org", "@graph": [
    { "@type": "Article", headline: resource.title, description: resource.description, datePublished: "2026-08-28", dateModified: resource.updated, mainEntityOfPage: url, inLanguage: "zh-CN", author: { "@type": "Organization", name: "Quanzhou Beiqiang Footwear & Apparel Co., Ltd." }, publisher: { "@type": "Organization", name: "Quanzhou Beiqiang Footwear & Apparel Co., Ltd." } },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "中文首页", item: "https://www.beiqiang.online/zh/" }, { "@type": "ListItem", position: 2, name: "采购知识", item: "https://www.beiqiang.online/zh/resources/" }, { "@type": "ListItem", position: 3, name: resource.title, item: url }] },
    ...(resource.faqs?.length ? [{ "@type": "FAQPage", inLanguage: "zh-CN", mainEntity: resource.faqs.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) }] : []),
  ] };
  const quoteHref = resourceInquiryHref(resource, "zh");
  return <main><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} /><ResourceView slug={resource.slug} /><ChineseSiteHeader englishHref={`/resources/${resource.slug}/`} />
    <div className="resource-breadcrumb"><Link href="/zh/resources/">采购知识</Link><span>›</span><span>{resource.title}</span></div>
    <article className="resource-article"><header><p className="eyebrow">{resource.eyebrow}</p><h1>{resource.title}</h1><p>{resource.description}</p><div><span>{resource.audience}</span><span>{resource.readingTime}</span><span>更新于 {resource.updated}</span></div></header>
      <section className="resource-article-opening"><p>{resource.introduction}</p><strong>{resource.outcome}</strong></section>
      <div className="resource-article-layout"><div className="resource-article-body">{resource.sections.map((section) => <section key={section.heading}><h2>{section.heading}</h2>{section.copy.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.table ? <div style={{ overflowX: "auto", margin: "20px 0 12px", border: "1px solid #d9d1c5", background: "#fff" }}><table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px", lineHeight: 1.55 }}>{section.table.caption ? <caption style={{ captionSide: "top", textAlign: "left", padding: "10px 14px", fontSize: "12px", fontWeight: 700, color: "#575046", background: "#f5f1eb", borderBottom: "1px solid #d9d1c5" }}>{section.table.caption}</caption> : null}<thead><tr>{section.table.headers.map((header) => <th key={header} scope="col" style={{ textAlign: "left", padding: "10px 12px", background: "#f8f6f2", borderBottom: "1px solid #d9d1c5", color: "#1c1917", fontWeight: 700, whiteSpace: "nowrap" }}>{header}</th>)}</tr></thead><tbody>{section.table.rows.map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex} style={{ padding: "10px 12px", borderBottom: "1px solid #ece6dd", color: cellIndex === 0 ? "#1c1917" : "#44403c", fontWeight: cellIndex === 0 ? 600 : 400, verticalAlign: "top" }}>{cell}</td>)}</tr>)}</tbody></table></div> : null}{section.bullets?.length ? <ul>{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul> : null}</section>)}</div><aside className="resource-checklist"><small>买家清单</small><h2>准备您的采购需求</h2><ol>{resource.checklist.map((item) => <li key={item}>{item}</li>)}</ol><p>整理好您的需求后，欢迎与我们讨论选款、样品和报价。</p><ResourceCta slug={resource.slug} href={quoteHref}>讨论这份采购需求</ResourceCta><p style={{ marginTop: "10px" }}><Link href="/zh/request-quote/" className="text-link">直接提交 24 小时 FOB 询价 →</Link></p></aside></div>
    </article>
    <BuyerResourceArticle slug={resource.slug} locale="zh" />
    {resource.faqs?.length ? <section className="section resource-faq" id="faq"><div className="section-heading compact"><div><p className="eyebrow">常见问题</p><h2>采购高频直答</h2></div></div><div className="faq-list">{resource.faqs.map((item) => <details key={item.question}><summary>{item.question}<span aria-hidden="true">+</span></summary><p>{item.answer}</p></details>)}</div></section> : null}
    <section className="section resource-products"><div className="section-heading"><div><p className="eyebrow">推荐鞋款</p><h2>从产品系列中寻找合适款式。</h2></div><p>查看图片、配色和产品细节，挑选适合您市场的鞋款。</p></div>{resource.relatedCollection ? <p><Link href={`/zh/collections/${resource.relatedCollection}/`}>查看相关产品系列 →</Link></p> : null}<div className="product-grid catalog-grid">{relatedProducts.map((product) => <div key={product.code} className="resource-product-wrapper"><ChineseProductCard product={product} /><ResourceProductLink slug={resource.slug} href={`/zh/products/${product.slug}/`} styleCode={product.code}>查看{product.code}详情 →</ResourceProductLink><ResourceCta slug={resource.slug} href={resourceInquiryHref(resource, "zh", product.code)} className="text-link">咨询{product.code} →</ResourceCta></div>)}</div></section>
    <section className="resource-article-close"><div><p className="eyebrow eyebrow-light">下一商业步骤</p><h2>{resource.nextStep}</h2><p>网站提交只会启动审核；价格、样品、生产和付款仍需书面确认，并进入双方约定的正式交易渠道。</p></div><div><ResourceCta slug={resource.slug} href={quoteHref} className="button button-light">讨论这份采购需求</ResourceCta><Link href="/zh/request-quote/">直接进入 FOB 询价表 →</Link><Link href="/zh/resources/">比较全部采购指南 →</Link></div></section>
    <section className="section resource-hub-intro resource-related-guides"><div className="section-heading"><div><p className="eyebrow">继续阅读</p><h2>按你下一步要解决的问题接着看。</h2></div><p>每篇指南对应采购流程里一个容易失去清晰度的地方，选与你当前阶段相符的那一篇。</p></div><div className="resource-card-grid">{chineseBuyerResources.filter((item) => item.slug !== resource.slug).map((item, index) => <article key={item.slug}><span>{String(index + 1).padStart(2, "0")}</span><small>{item.eyebrow}</small><h3>{item.title}</h3><p>{item.description}</p><div><b>{item.audience}</b><i>{item.readingTime}</i></div><Link href={`/zh/resources/${item.slug}/`}>查看指南 <span aria-hidden="true">→</span></Link></article>)}</div></section>
    <ChineseSiteFooter />
  </main>;
}
