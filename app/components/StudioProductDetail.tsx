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

function estimatePairWeight(product: Product, zh: boolean): string {
  const signature = `${product.group} ${product.upper} ${product.name}`.toLowerCase();
  if (/boot|chelsea|work|nurse|chef|leather|pu|microfiber|loafer/.test(signature) && !/knit|flyknit|mesh/.test(signature)) {
    return zh ? "约 650–800g / 双（EU 41/42 参考估重）" : "~650–800g / pair (EU 41/42 ref.)";
  }
  if (/athletic|chunky|sneaker|thick-sole/.test(signature) && !/slip-on/.test(signature)) {
    return zh ? "约 550–680g / 双（EU 41/42 参考估重）" : "~550–680g / pair (EU 41/42 ref.)";
  }
  return zh ? "约 420–520g / 双（EU 41/42 轻质飞织估重）" : "~420–520g / pair (EU 41/42 knit ref.)";
}

export default function StudioProductDetail({ product, locale = "en" }: { product: Product; locale?: LegacyLocale }) {
  const zh = locale === "zh";
  const t = (en: string, cn: string) => (zh ? cn : en);
  const href = (path: string) => localizedPath(path, locale);
  const name = zh ? productNameZh(product) : product.name;
  const fact = (value: string) => (zh ? factZh(value) : value);
  const productFact = (value: string) =>
    fact(value)
      .replace(/^(Knit textile upper|Mesh lining) recorded in the product package$/i, "$1")
      .replace(/Mesh lining recorded in Alibaba trunk for the listed configuration/gi, "Mesh lining for the listed configuration")
      .replace(/Mesh lining recorded in Alibaba trunk/gi, "Mesh lining for the listed configuration")
      .replace(/EVA sole recorded in the source package/gi, "EVA sole")
      .replace(/EVA \+ PEBA foamed structure recorded in the source package/gi, "EVA + PEBA foamed structure");
  const presentation = productPresentation(product, locale);
  const availability = sampleAvailabilityNotice(product.code, locale);
  const details =
    presentation?.highlights ||
    product.highlights
      .filter(value => !/hero direction|reviewed color|verified product-level/i.test(value))
      .map(productFact)
      .filter(value => !zh || /[\u4e00-\u9fff]/.test(value));
  const sole = fact(product.sole);
  const description = presentation?.summary || (zh ? productSummaryZh(product) : product.shortDescription);
  const related = getRelatedProducts(product, products, 4);
  const url = siteOrigin + href(`/products/${product.slug}`);
  const schema = productSchema(product, name, description, url);
  const weightEstimate = estimatePairWeight(product, zh);
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: t("Home", "首页"), item: `${siteOrigin}${href("/")}` },
      { "@type": "ListItem", position: 2, name: t("Products", "产品系列"), item: `${siteOrigin}${href("/products")}` },
      { "@type": "ListItem", position: 3, name: product.code, item: url },
    ],
  };

  const engineeringSpecs = [
    [t("Style Code", "款号"), product.code],
    [t("Upper", "鞋面材质"), product.upper ? fact(product.upper) : t("Confirm by sample", "按样确认")],
    [t("Outsole", "鞋底结构"), sole || t("Lightweight EVA / MD", "轻量 EVA / MD 底")],
    [t("Closure", "穿脱结构"), zh ? closureZh(product.closure) : product.closure],
    [t("Size Range", "尺码覆盖"), product.size || t("Confirm by style", "按款确认")],
    [t("Est. Weight", "单双参考重"), weightEstimate],
    [
      t("Branding Spots", "加标贴牌位"),
      t(
        "Insole print, heel/tongue transfer or woven label from 50–100 pairs/style; neutral box + custom label from 50 pairs (300–500 printed boxes).",
        "50–100 双/款起支持鞋垫印字、后跟/鞋舌热转印或织唛；50 双起中性盒贴标（300–500 个专版彩盒）。",
      ),
    ],
    [
      t("Export Carton (OPP Polybag)", "胶袋装外箱（省泡重）"),
      t(
        "25 pairs/ctn · 69×59×33.5 cm · ~17 kg · 0.1364 CBM (Amazon <50 lb friendly, ~50% lower volumetric freight).",
        "25 双/箱 · 69×59×33.5 cm · 约 17 kg · 0.1364 CBM（低于亚马逊 50 lb 限重，头程泡重省近一半）。",
      ),
    ],
    [
      t("Export Carton (Retail Box)", "鞋盒装外箱"),
      t(
        "12 pairs/ctn · approx. 64×44×36 cm · ~9–12 kg (confirmed per style & size ratio).",
        "12 双/箱 · 约 64×44×36 cm · 约 9–12 kg（按鞋型与码段核准）。",
      ),
    ],
    [
      t("Lead Time & Handover", "交期与交货方式"),
      t(
        "1–5d stock sample · 5–7d logo sample · 12–18d logo bulk · 20–30d custom color (300 pairs/colour). Direct to your designated China forwarder warehouse or freight quoted by destination.",
        "1–5 天现款寄样 · 5–7 天贴牌打样 · 12–18 天大货 · 20–30 天换色（300 双/色）。送中国境内任意指定货代仓，或按目的地核实国际货运。",
      ),
    ],
  ];

  return (
    <main lang={zh ? "zh-CN" : "en"} className="studio-page studio-product-page">
      {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      {zh ? <ChineseSiteHeader englishHref={localizedPath(`/products/${product.slug}`, "en")} /> : <SiteHeader chineseHref={localizedPath(`/products/${product.slug}`, "zh")} />}

      <nav className="studio-breadcrumb" aria-label={t("Breadcrumb", "当前位置")}>
        <Link href={href("/")}>{t("Home", "首页")}</Link>
        <span>/</span>
        <Link href={href("/products")}>{t("Products", "产品系列")}</Link>
        <span>/</span>
        <span>{product.code}</span>
      </nav>

      <section className="studio-product-hero product-detail-hero">
        <div className="studio-product-media">
          <ProductGallery product={product} name={name} locale={locale} />
        </div>
        <div className="studio-product-copy">
          <p className="studio-style-code-meta">{product.code} · {t("Quanzhou Direct Factory", "泉州源头鞋厂直供")}</p>
          <h1>{name}</h1>
          <p className="studio-product-description">{description}</p>
          <dl className="studio-specs">
            {product.upper && <div><dt>{t("Upper", "鞋面")}</dt><dd>{fact(product.upper)}</dd></div>}
            {sole && <div><dt>{t("Sole", "鞋底")}</dt><dd>{sole}</dd></div>}
            {product.size && <div><dt>{t("Size range", "尺码范围")}</dt><dd>{product.size}{product.sizeNote && <small className="studio-size-note">{fact(product.sizeNote)}</small>}</dd></div>}
            <div><dt>{t("Closure", "穿脱结构")}</dt><dd>{zh ? closureZh(product.closure) : product.closure}</dd></div>
            <div><dt>{t("Est. weight", "参考克重")}</dt><dd>{weightEstimate}</dd></div>
          </dl>
          <ProductSizeChart product={product} locale={locale} />
          <ProductColourOptions product={product} locale={locale} detail eager />
          {availability ? (
            <div className="studio-supply" data-sample-review="true">
              <span className="supply-dot" />
              <p>{availability.title}<small>{availability.detail}</small></p>
            </div>
          ) : (
            <p className="studio-factory-trust">
              {t(
                "Quanzhou Direct Factory · Est. 2015 · 1–5d Sample · 50–100 Pair Logo OEM · ≤24h Reply",
                "泉州源头鞋厂直供 · 2015 年建厂 · 1–5 天寄样 · 50–100 双起贴牌 · 24 小时内直复",
              )}
            </p>
          )}
          <FobTierStrip code={product.code} locale={locale} />
          <ProductOrderEstimator key={product.code} product={product} locale={locale} />
          <div className="studio-product-actions studio-product-actions-focused">
            <ProductSampleActions product={product} locale={locale}>
              <AddToQuoteButton product={product} locale={locale} />
            </ProductSampleActions>
          </div>
          <p className="studio-commercial-note">{productOrderCopy[locale].text}</p>
          <div className="studio-secondary-actions">
            <a className="studio-text-link" href="#inquiry">{t("Scroll to detailed inquiry form", "直达下方完整询盘表单")} ↓</a>
            <PrintProductSheetButton styleCode={product.code} locale={locale} />
            <ProductShareActions product={product} code={product.code} name={name} url={url} locale={locale} />
          </div>
        </div>
      </section>

      <section className="studio-moat-card" aria-labelledby="why-source-style-title">
        <div className="studio-moat-head">
          <div>
            <p className="eyebrow">{t("DIRECT FACTORY ADVANTAGE", "源头工厂直供优势")}</p>
            <h2 id="why-source-style-title">{t("Why Brands Source This Style", "为什么海外品牌与跨境卖家选这款")}</h2>
          </div>
          <Link
            className="studio-moat-calc-link"
            href={`${href("/solutions/amazon-fba-shopify-shoe-supplier")}#landed-cost-calculator`}
          >
            {t("Open Landed Cost & FBA Carton Calculator →", "打开到岸成本与 FBA 装箱计算器 →")}
          </Link>
        </div>
        <div className="studio-moat-grid">
          <article>
            <strong>{t("$0 Outsole Tooling (Open-Mold)", "$0 鞋底开模费（成熟公模）")}</strong>
            <p>{t("Build directly on verified EVA soles and skip $3,000+ custom mold fees.", "沿用本厂成熟公模 EVA 鞋底，直接省去数千美元开底模投入。")}</p>
          </article>
          <article>
            <strong>{t("50–100 Pair Logo OEM (12–18d)", "50–100 双起 Logo 贴牌（12–18 天）")}</strong>
            <p>{t("Insole print, heat transfer or woven label; 2-pair stock trial ships in 1–5d.", "支持鞋垫印字、热转印或织唛加标；现款 2 双试样 1–5 天发出。")}</p>
          </article>
          <article>
            <strong>{t("25-Pair 17kg OPP Carton (FBA <50 lb)", "25 双 17kg 胶袋箱（FBA <50 lb）")}</strong>
            <p>{t("69×59×33.5 cm (0.1364 CBM) stays under Amazon's 50 lb cap & cuts CBM ~50%.", "69×59×33.5 cm（0.1364 CBM）低于亚马逊 50 lb 限重，头程泡重省近一半。")}</p>
          </article>
          <article>
            <strong>{t("Direct Quanzhou QC & Measured CM Insole Fit", "泉州产线直检 · 实测 CM 内长")}</strong>
            <p>{t("Pair-by-pair workshop check and measured cm insole chart to lower fit returns.", "泉州自有车间逐双把关，配合实测 cm 鞋垫内长表压低尺码退货。")}</p>
          </article>
        </div>
      </section>

      <section className="studio-b2b-specs-section" aria-labelledby="b2b-specs-title">
        <div className="studio-b2b-specs-head">
          <div>
            <p className="eyebrow">{t("B2B ENGINEERING & LOGISTICS QUICK-SPEC", "B2B 工艺参数与外贸装箱速览")}</p>
            <h2 id="b2b-specs-title">{t(`${product.code} production, branding & carton data.`, `${product.code} 生产、贴牌与外箱物流参数`)}</h2>
          </div>
          <Link className="studio-text-link" href={href("/solutions/amazon-fba-shopify-shoe-supplier")}>
            {t("Amazon FBA & Shopify packing guide", "查看 Amazon FBA / 独立站装箱方案")} ↗
          </Link>
        </div>
        <dl className="studio-b2b-spec-grid">
          {engineeringSpecs.map(([labelText, valueText]) => (
            <div key={labelText}>
              <dt>{labelText}</dt>
              <dd>{valueText}</dd>
            </div>
          ))}
        </dl>
      </section>

      <aside className="studio-product-proof">
        <div>
          <h2>{t("Direct Quanzhou manufacturing — zero middlemen.", "泉州源头鞋厂直供，透明核价")}</h2>
          <p>{t("Inspect our 3,000+ m² workshop footage, or order 2 pairs in 1–5 days to evaluate the actual last, knit density and outsole flex before scaling to 50–100 pair Logo OEM.", "查看泉州 3,000+ ㎡ 自有产线实拍，或 2 双现款拿样（1–5 天发出）实测鞋楦、飞织密度与鞋底回弹后再下 50–100 双贴牌订单。")}</p>
        </div>
        <div>
          <Link className="studio-text-link" href={href("/factory")}>{t("Factory & production footage", "查看工厂与车间实拍")} ↗</Link>
          <a className="studio-text-link" href="#inquiry">{t(`Request ${product.code} quotation`, `获取 ${product.code} FOB 报价`)} ↗</a>
        </div>
      </aside>

      <section className="studio-order-details">
        <div><h2>{t("Construction, branding & sample checks.", "鞋款细节、贴牌与验样指南")}</h2></div>
        <div className="studio-accordions">
          <details open>
            <summary>{t("Construction details", "产品工艺细节")}<span>+</span></summary>
            <ul>
              {details.map(item => <li key={item}>{item}</li>)}
              {product.fitEvidence === "wide_toe_verified" && (
                <li>{t("Verified wide toe box forefoot profile — order 2 pairs to validate fit for your market.", "已核实宽鞋头前掌版型，建议先拿 2 双试穿确认目标市场尺码表现。")}</li>
              )}
            </ul>
          </details>
          <details>
            <summary>{t("Branding & packaging (50–100 pairs)", "加标贴牌与包装定制（50–100 双起）")}<span>+</span></summary>
            <p>{t("Add your insole print, heel/tongue transfer or woven label from 50–100 pairs/style (5–7d sample, 12–18d bulk). Neutral box + custom label starts at 50 pairs; custom printed boxes start at 300–500 pcs. Custom upper colourways start at 300 pairs/colour with zero sole tooling fee.", "50–100 双/款起可定制鞋垫印字、后跟/鞋舌热转印或织唛（5–7 天打样，12–18 天大货）；中性盒+定制贴标 50 双起，专版彩盒 300–500 个起；300 双/色可免底模费换色。")}</p>
            <Link href={href("/oem-odm")}>{t("Explore Logo OEM options", "查看轻定制与贴牌详情")} ↗</Link>
          </details>
          <details>
            <summary>{t("Export packing & logistics", "外贸装箱与头程物流")}<span>+</span></summary>
            <p className="export-packing-note">
              {t(
                "OPP Polybag Master Carton: 25 pairs/ctn · 69×59×33.5 cm · ~17 kg gross · 0.1364 CBM (fits comfortably under Amazon's 50 lb cap and cuts volumetric freight nearly in half vs boxed). Retail Boxed Carton: 12 pairs/ctn (~64×44×36 cm, ~9–12 kg). Direct delivery to your designated China forwarder warehouse or freight quoted once destination & quantity are confirmed.",
                "胶袋装标准外箱：25 双/箱 · 69×59×33.5 cm · 毛重约 17 kg · 0.1364 CBM（低于亚马逊 50 lb 限重，海空运泡重约为盒装一半）。鞋盒装：12 双/箱（约 64×44×36 cm，约 9–12 kg）。支持送中国境内任意指定货代仓，或按目的地与数量核实国际货运方案。",
              )}
            </p>
          </details>
          <details>
            <summary>{t("Sample evaluation guide", "样品评估要点")}<span>+</span></summary>
            <ProductBuyingGuide product={product} locale={locale} />
          </details>
        </div>
      </section>

      <section className="inquiry-section studio-inquiry" id="inquiry">
        <ProductInquiry product={product} code={product.code} label={`${product.code} — ${name}`} productName={product.name} alibabaProductId={product.alibabaProductId} locale={locale} />
      </section>

      <section className="studio-section">
        <div className="studio-section-heading">
          <div><h2>{t("Related styles", "相关产品")}</h2></div>
          <Link className="text-link" href={href("/products")}>{t("All products", "全部产品")} ↗</Link>
        </div>
        <div className="studio-product-grid">
          {related.map(item => <StudioProductCard key={item.code} product={item} locale={locale} />)}
        </div>
      </section>

      <StudioProductPrintSheet product={product} name={name} description={description} upper={fact(product.upper)} sole={sole} sizeNote={product.sizeNote ? fact(product.sizeNote) : undefined} url={url} locale={locale} />
      {zh ? <ChineseSiteFooter /> : <SiteFooter />}
    </main>
  );
}
