/* eslint-disable @next/next/no-img-element */
import { productMediaUrl } from "../lib/product-media-url";
import Link from "next/link";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import ChineseSiteHeader from "./ChineseSiteHeader";
import ChineseSiteFooter from "./ChineseSiteFooter";
import FactoryEvidenceVideo from "./FactoryEvidenceVideo";
import HeroProductPreview from "./HeroProductPreview";
import HomeProductDiscovery from "./HomeProductDiscovery";
import SelectedStyles from "./SelectedStyles";
import { products } from "../data/products";
import { localizedPath, type LegacyLocale } from "../lib/public-locales";
import { factoryVideoSchema } from "../lib/factory-video-schema";

export default function BuyerHome({ locale = "en" }: { locale?: LegacyLocale }) {
  const zh=locale === "zh";
  const t=(en: string, cn: string) => zh ? cn : en;
  const href=(path: string) => localizedPath(path,locale);

  return <main lang={zh ? "zh-CN" : "en"} className="studio-page studio-home">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(factoryVideoSchema(locale))}} />
    {zh ? <ChineseSiteHeader englishHref="/" /> : <SiteHeader chineseHref="/zh/" />}
    <section className="studio-hero" id="top">
      <div className="studio-hero-copy">
        <h1>{t("Everyday casual footwear from Quanzhou.", "泉州日常休闲鞋系列")}</h1>
        <div className="studio-hero-actions">
          <Link className="button" href={href("/products")}>{t(`Browse all ${products.length} styles`, `浏览全部 ${products.length} 款`)} ↗</Link>
        </div>
      </div>
      <HeroProductPreview product={products.find(p => p.code === "BQ009")!} locale={locale} />
      <div className="studio-hero-details">
        <p className="studio-hero-lead">{t(
          "We make casual shoes in our Quanzhou workshop and source additional styles locally. For small orders with mixed colours and sizes, tell us which pairs you need.",
          "我们在泉州自有车间生产休闲鞋，也从当地选款供货。需要小量混色码采购时，告诉我们所选鞋款和配码，我们逐款确认。"
        )}</p>
        <Link className="studio-text-link" href={href("/sourcing-review")}>{t("Send a reference", "发参考找款")} →</Link>
        <Link className="workshop-film-link" href={href("/factory")}>
          <img src="/factory-video-stills/upper-finishing-preview.webp" width={192} height={108} loading="lazy" alt={t("Hands shaping a shoe upper on the last", "工人正在鞋楦上整理鞋面")} />
          <span>{t("Upper finishing in our workshop", "车间实拍 · 楦上整理鞋面")}<small>{t("Watch the factory film", "观看工厂原片")} ↗</small></span>
        </Link>
      </div>
    </section>
    <nav className="home-category-shortcuts" aria-label={t("Footwear collections", "鞋款系列")}>
      {[
        ["knit-slip-on", "Knit slip-ons", "针织套穿"],
        ["breathable-lace-up", "Lace-up casuals", "系带休闲"],
        ["wide-toe-box", "Wide toe box", "宽鞋头"],
        ["clogs-and-vented-shoes", "Clogs & vented shoes", "洞洞鞋与镂空鞋"],
      ].map(([slug, en, cn]) => <Link key={slug} href={href(`/collections/${slug}`)}>{t(en, cn)}</Link>)}
      <a href="#collections">{t("All shoe types", "全部鞋型")} ↓</a>
      <Link href={href("/oem-odm")}>{t("Private label", "品牌定制")} ↗</Link>
    </nav>
    <SelectedStyles locale={locale} />
    <HomeProductDiscovery products={products} locale={locale} />
    <section className="studio-factory" id="factory"><div className="studio-factory-video"><FactoryEvidenceVideo locale={locale} lazy /></div><div className="studio-factory-copy"><p className="eyebrow">{t("INSIDE THE FACTORY","工厂与生产")}</p><h2>{t("A closer look at the work.","看见每一道工序")}</h2><p>{t("Beiqiang was established in Quanzhou in 2015. Watch the team prepare materials, stitch uppers, finish shoes on the last and pack pairs for shipment.","贝强于 2015 年在泉州成立。原片记录了备料、鞋面车缝、楦上整理和装盒的实际工序。")}</p><dl><div><dt>{t("Location","生产所在地")}</dt><dd>{t("Quanzhou, Fujian, China","中国 · 福建 · 泉州")}</dd></div><div><dt>{t("Business","合作业务")}</dt><dd>OEM / ODM · {t("Private label · Wholesale","品牌贴牌 · 批发")}</dd></div></dl><Link className="studio-text-link" href={href("/factory")}>{t("Factory & company profile","工厂与公司介绍")} ↗</Link></div></section>
    <section className="studio-section studio-custom" id="customization"><div className="studio-section-heading"><h2>{t("Private label and development","贴牌与新款开发")}</h2><p>{t("Sample an existing style, adapt it or develop a new construction. For existing styles, ask about your logo, insoles or labels, shoe boxes and upper colours. We confirm costs and quantities for your version.","现款取样、现款改样和新结构开发分别核价。现款可讨论商标、鞋垫或标签、鞋盒及鞋面颜色。我们逐款确认样品费用和起订数量。")}</p></div>
      <div className="studio-custom-grid">{[
        ["01",t("Select an existing style","现款选样"),t("Choose the style, colour and size. Receive a sample proposal with applicable charges, timing and the version to review.","选择款式、颜色和尺码，按对应版本明确样品费用、时间和评估内容。"),productMediaUrl("/catalog-thumbs/bq018.webp")],
        ["02",t("Adapt an existing style","现款改样"),t("Share your branding, colour or packaging brief. Review feasible changes, sample scope and the cost difference for your chosen style.","提供品牌、配色或包装要求，结合所选款式评估可做调整、样品范围与成本变化。"),"/factory-video-stills/stitching-line.webp"],
        ["03",t("Explore a new construction","新结构开发评估"),t("Start with a feasibility review of the design, tooling, materials and tests. Agree the scope and sample acceptance criteria before development.","先评估设计、模具、材料与测试要求，明确开发范围及样品验收条件后再推进。"),"/factory-video-stills/material-cutting.webp"],
      ].map(([number,title,copy,img])=><article key={number}><div className="studio-custom-image"><img src={img} alt={title} width={640} height={430} loading="lazy" /><span>{number}</span></div><h3>{title}</h3><p>{copy}</p></article>)}</div>
      <div className="studio-custom-foot"><p>{t("Feasibility, sample scope, quantities and costs are agreed before development.","开发前明确可行性、样品范围、数量与费用。")}</p><Link className="button button-secondary" href={href("/oem-odm")}>{t("Explore customization","了解定制服务")} ↗</Link></div>
    </section>
    <section className="studio-process"><div><p className="eyebrow">{t("WORKING WITH BEIQIANG","合作流程")}</p><h2>{t("Clear steps. Defined specifications.","明确要求，有序推进")}</h2></div><ol>{[
      [t("Product brief","需求评估"),t("Styles, market and quantity","款式、市场与数量")],
      [t("Sample review","样品确认"),t("Fit, materials and details","合脚程度、材料与细节")],
      [t("Order agreement","订单确认"),t("Specifications, price and timing","规格、报价与排期")],
      [t("Checks & delivery","检查与交付"),t("Product checks, packing and shipment","产品检查、包装与运输")],
    ].map(([title,copy],i)=><li key={title}><span>0{i+1}</span><h3>{title}</h3><p>{copy}</p></li>)}</ol><Link className="studio-text-link" href={href("/sample-order-process")}>{t("Sample & order process","查看样品与订单流程")} ↗</Link></section>
    <section className="studio-contact-band" id="inquiry"><div><p className="eyebrow">{t("START A PROJECT","产品合作")}</p><h2>{t("Let’s develop your next collection.","开启下一季产品合作")}</h2><p>{t("Share a style reference, target market and expected quantity. We will review the product and customization requirements.","提供款式参考、目标市场和预计数量，我们将评估产品与定制要求。")}</p></div><div><Link className="button button-light" href={href("/sourcing-review")}>{t("Discuss your project","提交合作需求")} ↗</Link><a className="studio-contact-email" href="mailto:shepeiqiang@gmail.com">shepeiqiang@gmail.com</a></div></section>
    {zh ? <ChineseSiteFooter /> : <SiteFooter />}
  </main>;
}
