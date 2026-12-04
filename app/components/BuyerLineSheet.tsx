/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { products } from "../data/products";
import { selectedAssortment, selectedCatalogue } from "../data/selected-assortment";
import { productNameZh } from "../data/products-zh";
import { productMediaUrl } from "../lib/product-media-url";
import { localizedPath, type LegacyLocale } from "../lib/public-locales";
import { versionedCatalogueUrl } from "../lib/catalog-downloads";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import ChineseSiteHeader from "./ChineseSiteHeader";
import ChineseSiteFooter from "./ChineseSiteFooter";
import LineSheetLeadForm from "./LineSheetLeadForm";
import ChineseLineSheetLeadForm from "./ChineseLineSheetLeadForm";

export default function BuyerLineSheet({ locale }: { locale: LegacyLocale }) {
  const zh = locale === "zh";
  const t = (en: string, cn: string) => zh ? cn : en;
  const href = (path: string) => localizedPath(path, locale);
  const fullPdf = versionedCatalogueUrl(`/downloads/beiqiang-footwear-line-sheet-${zh ? "zh-" : ""}2026.pdf`);
  const selectedPdf = versionedCatalogueUrl(selectedCatalogue.path);
  return <main className="buyer-catalogue" lang={zh ? "zh-CN" : "en"}>
    {zh ? <ChineseSiteHeader englishHref="/line-sheet/" /> : <SiteHeader chineseHref="/zh/line-sheet/" />}
    <section className="line-sheet-hero">
      <div><p className="eyebrow">{t("SELECT YOUR NEXT RANGE", "为下一批采购选款")}</p>
        <h1>{t("Selected casuals.", "日常休闲精选。")}<br />{t("For your next range.", "按鞋型和尺码挑选")}</h1>
        <p>{t("Explore eight selected styles, compare the size ranges and meet our manufacturing process. Browse the catalogue now, then ask us about the styles that fit your business.", "先翻看 8 款精选休闲鞋，对比鞋型与尺码，也看看我们的泉州车间。遇到合适的款式，把款号发给我们就能问样、询价。")}</p>
        <div className="line-sheet-hero-facts"><span>{t("8 selected styles", "8款精选")}</span><span>{t("6-page English PDF", "6页英文精选册")}</span><span>{t("Beiqiang footwear", "贝强鞋款")}</span></div>
        <div className="catalogue-download-actions"><a className="button" href={selectedPdf} target="_blank" rel="noreferrer">{t("Preview selected catalogue", "预览英文精选册")} ↗</a><a className="studio-text-link" href={selectedPdf} download>{t("Download PDF", "下载PDF")} ↓</a></div>
      </div>
      <div className="line-sheet-preview" aria-label={t("Selected style preview", "精选款预览")}>{selectedAssortment.map(item => {
        const product = products.find(p => p.code === item.code)!;
        return <article key={product.code}><Link href={href(`/products/${product.slug}`)}><img src={productMediaUrl(`/catalog-thumbs/${product.slug}.webp`)} alt={zh ? productNameZh(product) : product.name} loading="lazy" decoding="async" width={640} height={640} /></Link><div><strong>{product.code}</strong><span>{zh ? item.zh : item.en}</span></div></article>;
      })}</div>
    </section>
    <section className="line-sheet-value">
      <div><p className="eyebrow">{t("CHOOSE THE DETAIL YOU NEED", "按采购需要继续浏览")}</p><h2>{t("From a first look to a full shortlist.", "选一本适合您的产品册")}</h2></div>
      <div className="line-sheet-value-grid">
        <article><strong>01</strong><h3>{t("Selected collection", "精选系列")}</h3><p>{t("Eight styles with different assortment roles and size ranges, alongside our factory and cooperation options.", "一册看完 8 款代表鞋型、尺码范围、泉州工厂和合作方式。")}</p><a href={selectedPdf}>{t("Open the English selection", "打开英文精选册")} →</a></article>
        <article><strong>02</strong><h3>{t("Wholesale PDF catalogue", "PDF 批发产品册")}</h3><p>{t("Explore the PDF selection and visit the website for the latest styles, colours and specifications.", "浏览PDF选款，并在网站查看最新款式、配色与规格。")}</p><a href={fullPdf} target="_blank" rel="noreferrer">{t("Open English PDF", "打开中文PDF")} →</a><br /><a href={fullPdf} download>{t("Download PDF catalogue", "下载PDF产品册")} ↓</a></article>
        <article><strong>03</strong><h3>{t("Build your shortlist", "组合您的采购清单")}</h3><p>{t("Compare products online and add the styles you want to one inquiry. Sample and quotation details follow your chosen versions.", "在线比较产品，把需要的款式放入同一询价清单，再按选定款号确认样品与报价。")}</p><Link href={href("/products")}>{t("Browse and compare styles", "浏览与比较产品")} →</Link></article>
      </div>
    </section>
    <section className="line-sheet-access" id="selection-help"><div className="line-sheet-access-copy"><p className="eyebrow">{t("OPTIONAL SELECTION HELP", "需要选款建议时再填写")}</p><h2>{t("Tell us what your range needs.", "告诉我们您的系列需要什么。")}</h2><p>{t("Share your market, quantity and preferred styles when you want a tailored response. We will review the selection and the next sample or quotation step with you.", "告诉我们销售市场、大致数量和喜欢的款式，我们帮您挑样、核价。")}</p><ul><li>{t("Regional wholesale and import assortments", "区域批发与进口系列")}</li><li>{t("Existing styles for private-label review", "从现款开始做品牌贴牌")}</li><li>{t("Version-specific samples and quotations", "针对所选版本安排样品与报价")}</li></ul></div>{zh ? <ChineseLineSheetLeadForm /> : <LineSheetLeadForm />}</section>
    {zh ? <ChineseSiteFooter /> : <SiteFooter />}
  </main>;
}
