import Link from "next/link";
import ChineseSiteFooter from "./ChineseSiteFooter";
import ChineseSiteHeader from "./ChineseSiteHeader";
import FactoryEvidenceVideo from "./FactoryEvidenceVideo";
import FactoryReviewPack from "./FactoryReviewPack";
import type { ReactNode } from "react";

export type ChineseCapabilityPageData = {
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
  englishHref: string;
  factoryReviewPackProductCount?: number;
};

export default function ChineseCapabilityPage({ data, heroAside }: { data: ChineseCapabilityPageData; heroAside?: ReactNode }) {
  const webImage = (src: string) => src.startsWith("/factory/") ? src.replace("/factory/", "/factory-web/").replace(/\.(?:jpe?g|png)$/i, ".webp") : src;
  return <main>
    <ChineseSiteHeader englishHref={data.englishHref} />
    <section className="capability-hero"><div><p className="eyebrow">{data.eyebrow}</p><h1>{data.title}</h1><p className="hero-lead">{data.introduction}</p><div className="hero-actions"><Link className="button" href={data.primaryHref || "/zh/request-quote/"}>{data.primaryCta}</Link><Link className="text-link" href="/zh/products/">选择产品 <span aria-hidden="true">→</span></Link></div></div>
      {heroAside ?? <aside className="capability-brief"><small>还没确定从哪里开始？</small><strong>提供参考款、销售市场和大致数量，就可以开始聊。</strong><p>不必先选好款号，也可以请我们协助选款。</p><Link className="text-link" href="/zh/sourcing-review/">咨询选款与定制 →</Link></aside>}
    </section>
    <section className="section capability-proof"><div className="section-heading"><div><p className="eyebrow">{data.proofLabel}</p><h2>{data.proofTitle}</h2></div><p>{data.proofCopy}</p></div>{data.evidenceVideo ? <FactoryEvidenceVideo locale="zh" /> : null}<div className="capability-gallery">{data.images.map((image, index) => <figure key={image.src} className={index === 0 ? "capability-gallery-lead" : ""}><img src={webImage(image.src)} alt={image.alt} loading={index > 0 ? "lazy" : undefined} decoding="async" /><figcaption>{image.caption}</figcaption></figure>)}</div></section>
    <section className="section capability-process"><div className="section-heading compact"><div><p className="eyebrow">合作步骤</p><h2>{data.stepsTitle}</h2></div></div><div className="capability-step-grid">{data.steps.map((step, index) => <article key={step.title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{step.title}</h3><p>{step.copy}</p></article>)}</div></section>
    <section className="capability-checks"><article><p className="eyebrow eyebrow-light">先了解这些</p><h2>{data.confirmedTitle}</h2><ul>{data.confirmed.map((item) => <li key={item}>{item}</li>)}</ul></article><article><p className="eyebrow">按订单确认</p><h2>{data.confirmTitle}</h2><ul>{data.confirm.map((item) => <li key={item}>{item}</li>)}</ul></article></section>
    {data.factoryReviewPackProductCount ? <FactoryReviewPack productCount={data.factoryReviewPackProductCount} locale="zh" /> : null}
    <section className="section capability-closing"><div><p className="eyebrow">下一步</p><h2>{data.closingTitle}</h2><p>{data.closingCopy}</p></div><div className="hero-actions"><Link className="button" href="/zh/request-quote/">提交询价</Link><a className="text-link" href="https://wa.me/8618959805256" target="_blank" rel="noreferrer">通过WhatsApp沟通 <span aria-hidden="true">→</span></a></div></section>
    <ChineseSiteFooter />
  </main>;
}
