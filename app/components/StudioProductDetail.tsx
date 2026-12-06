import ProductOrderEstimator from "./ProductOrderEstimator";
import ProductSampleActions from "./ProductSampleActions";
import ProductSizeChart from "./ProductSizeChart";
import { productSchema } from "../lib/product-schema";
import Link from "next/link";
import { FobTierStrip } from "./ProductFobReference";
import type { Product } from "../data/products";
import { products } from "../data/products";
import { productNameZh, productSummaryZh, factZh, closureZh } from "../data/products-zh";
import { localizedPath, siteOrigin, type LegacyLocale } from "../lib/public-locales";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import ChineseSiteHeader from "./ChineseSiteHeader";
import ChineseSiteFooter from "./ChineseSiteFooter";
import FactoryOrderCard from "./FactoryOrderCard";
import ProductGallery from "./ProductGallery";
import StudioProductPrintSheet from "./StudioProductPrintSheet";
import StudioProductCard from "./StudioProductCard";
import AddToQuoteButton from "./AddToQuoteButton";
import PrintProductSheetButton from "./PrintProductSheetButton";
import ProductShareActions from "./ProductShareActions";
import ProductInquiry from "./ProductInquiry";
import ProductBuyingGuide from "./ProductBuyingGuide";
import { getRelatedProducts } from "../lib/product-buying-guide";
import ProductColourOptions from "./ProductColourOptions";
import { productPresentation, productOrderCopy } from "../lib/product-presentation";
import { sampleAvailabilityNotice } from "../data/sample-availability";

export default function StudioProductDetail({ product, locale = "en" }: { product: Product; locale?: LegacyLocale }) {
  const zh=locale === "zh";
  const t=(en: string, cn: string) => zh ? cn : en;
  const href=(path: string) => localizedPath(path,locale);
  const name=zh ? productNameZh(product) : product.name;
  const fact=(value: string) => zh ? factZh(value) : value;
  const productFact=(value: string) => fact(value)
    .replace(/^(Knit textile upper|Mesh lining) recorded in the product package$/i, "$1")
    .replace(/Mesh lining recorded in Alibaba trunk for the listed configuration/gi, "Mesh lining for the listed configuration")
    .replace(/Mesh lining recorded in Alibaba trunk/gi, "Mesh lining for the listed configuration")
    .replace(/EVA sole recorded in the source package/gi, "EVA sole")
    .replace(/EVA \+ PEBA foamed structure recorded in the source package/gi, "EVA + PEBA foamed structure");
  const presentation=productPresentation(product, locale);
  const availability=sampleAvailabilityNotice(product.code,locale);
  const details=presentation?.highlights || product.highlights.filter(value=>!/hero direction|reviewed color|verified product-level/i.test(value)).map(productFact).filter(value=>!zh || /[\u4e00-\u9fff]/.test(value));
  const sole=fact(product.sole);
  const description=presentation?.summary || (zh ? productSummaryZh(product) : product.shortDescription);
  const related=getRelatedProducts(product, products, 4);
  const url = siteOrigin + href(`/products/${product.slug}`);
  const schema = productSchema(product, name, description, url);
  const breadcrumb={"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{ "@type":"ListItem",position:1,name:t("Home","首页"),item:`${siteOrigin}${href("/")}`},{"@type":"ListItem",position:2,name:t("Products","产品系列"),item:`${siteOrigin}${href("/products")}`},{"@type":"ListItem",position:3,name:product.code,item:url}]};
  return <main lang={zh ? "zh-CN" : "en"} className="studio-page studio-product-page">
    {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g, "\\u003c")}} />}<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumb)}} />
    {zh ? <ChineseSiteHeader englishHref={localizedPath(`/products/${product.slug}`,"en")} /> : <SiteHeader chineseHref={localizedPath(`/products/${product.slug}`,"zh")} />}
    <nav className="studio-breadcrumb" aria-label={t("Breadcrumb","当前位置")}><Link href={href("/")}>{t("Home","首页")}</Link><span>/</span><Link href={href("/products")}>{t("Products","产品系列")}</Link><span>/</span><span>{product.code}</span></nav>
    <section className="studio-product-hero product-detail-hero">
      <div className="studio-product-media"><ProductGallery product={product} name={name} locale={locale} /><FactoryOrderCard locale={locale} /></div>
      <div className="studio-product-copy">
        <p className="studio-style-code-meta">{product.code}</p>
        <h1>{name}</h1><p className="studio-product-description">{description}</p>
        <dl className="studio-specs">{product.upper && <div><dt>{t("Upper","鞋面")}</dt><dd>{fact(product.upper)}</dd></div>}{sole && <div><dt>{t("Sole","鞋底")}</dt><dd>{sole}</dd></div>}{product.size && <div><dt>{t("Size range","尺码范围")}</dt><dd>{product.size}{product.sizeNote && <small className="studio-size-note">{fact(product.sizeNote)}</small>}</dd></div>}<div><dt>{t("Closure","穿脱结构")}</dt><dd>{zh ? closureZh(product.closure) : product.closure}</dd></div></dl>
          <ProductSizeChart product={product} locale={locale} />
        {availability ? <div className="studio-supply" data-sample-review="true"><span className="supply-dot" /><p>{availability.title}<small>{availability.detail}</small></p></div> :
        <p className="studio-factory-trust">{t("Quanzhou Direct Factory · Est. 2015 · 3–5 Day Sample Dispatch","泉州源头鞋厂直供 · 始于 2015 年 · 现货试单 3–5 个工作日发货")}</p>}
        <FobTierStrip code={product.code} locale={locale} />
        <ProductOrderEstimator key={product.code} product={product} locale={locale} />
        <div className="studio-product-actions"><ProductSampleActions product={product} locale={locale}><AddToQuoteButton product={product} locale={locale} /></ProductSampleActions><a className="button button-secondary" href="#inquiry">{t("Enquire about this style","咨询此款产品")} ↗</a></div>
        <ProductColourOptions product={product} locale={locale} detail />
        <p className="studio-commercial-note">{productOrderCopy[locale].text}</p>
        <div className="studio-secondary-actions"><PrintProductSheetButton styleCode={product.code} locale={locale} /><ProductShareActions product={product} code={product.code} name={name} url={url} locale={locale} /></div>
      </div>
    </section>
    <aside className="studio-product-proof"><div><h2>{t("Explore Beiqiang","了解贝强")}</h2><p>{t("See our company profile and production footage, then discuss samples and branding requirements for this style.","查看公司介绍与生产实拍，再结合本款讨论样品及品牌定制要求。")}</p></div><div><Link className="studio-text-link" href={href("/factory")}>{t("Factory & production","查看工厂与生产")} ↗</Link><a className="studio-text-link" href="#inquiry">{t(`Discuss ${product.code} samples`, `咨询 ${product.code} 样品`)} ↗</a></div></aside>
    <section className="studio-order-details">
      <div><h2>{t("From selection to specification.","从选款到订单确认")}</h2></div>
      <div className="studio-accordions">
        <details open><summary>{t("Product specifications","产品规格")}<span>+</span></summary><p>{t("Style reference","产品款号")}: {product.code}.</p><p>{product.fitEvidence==="wide_toe_verified" ? t("This style has a wide toe box. Ask us about samples to assess the overall fit.","这款前掌较宽，可以先拿样试穿，确认鞋楦是否合脚。") : t("Ask us about colours, sizes, samples and branding for this style.","欢迎咨询本款的颜色、尺码、样品和品牌定制。")}</p></details>
        <details><summary>{t("Construction details","产品细节")}<span>+</span></summary><ul>{details.map(item=><li key={item}>{item}</li>)}</ul></details>
        <details><summary>{t("Branding & packaging","品牌与包装")}<span>+</span></summary><p>{t("Submit your logo placement, colour and packaging brief. Feasibility, minimum quantities and sample costs are assessed for this specific style.","把商标位置、配色和包装要求发给我们，我们按这款鞋的做法确认起订量和打样费用。")}</p><Link href={href("/sourcing-review")}>{t("Submit a customization brief","提交定制需求")} ↗</Link></details>
        <details><summary>{t("Samples & delivery","样品与交付")}<span>+</span></summary><p>{t("Include the required colours, sizes, quantities and destination in your inquiry. The quotation will specify sample availability, charges and the proposed delivery schedule.","询盘请注明颜色、尺码、数量和目的地。我们会在报价中写明可寄的色码、样品费和预计发货时间。")}</p><p className="export-packing-note">{t("Standard export packing: typically 10–12 pairs per carton depending on style and size run. Exact carton dimensions, gross weight, and CBM are confirmed per quotation.","常规外贸装箱参考：通常 10–12 双/箱（视鞋型与码段而定），具体外箱尺寸、毛重与立方数按实单报价单核准。")}</p></details>
        <details><summary>{t("Sample evaluation guide","样品评估要点")}<span>+</span></summary><ProductBuyingGuide product={product} locale={locale} /></details>
      </div>
    </section>
    <section className="inquiry-section studio-inquiry" id="inquiry"><ProductInquiry product={product} code={product.code} label={`${product.code} — ${name}`} productName={product.name} alibabaProductId={product.alibabaProductId} locale={locale} /></section>
    <section className="studio-section"><div className="studio-section-heading"><div><h2>{t("Related styles","相关产品")}</h2></div><Link className="text-link" href={href("/products")}>{t("All products","全部产品")} ↗</Link></div><div className="studio-product-grid">{related.map(item=><StudioProductCard key={item.code} product={item} locale={locale} />)}</div></section>
    <StudioProductPrintSheet product={product} name={name} description={description} upper={fact(product.upper)} sole={sole} sizeNote={product.sizeNote ? fact(product.sizeNote) : undefined} url={url} locale={locale} />
    {zh ? <ChineseSiteFooter /> : <SiteFooter />}
  </main>;
}
