/* eslint-disable @next/next/no-img-element */
import { productMediaUrl } from "../lib/product-media-url";
import { factoryOrders } from "../data/factory-orders";
import Link from "next/link";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import ChineseSiteHeader from "./ChineseSiteHeader";
import ChineseSiteFooter from "./ChineseSiteFooter";
import FactoryEvidenceVideo from "./FactoryEvidenceVideo";
import HeroProductPreview from "./HeroProductPreview";
import HomeProductDiscovery from "./HomeProductDiscovery";
import SelectedStyles from "./SelectedStyles";
import { heroStyleCodes } from "../data/product-discovery";
import { products } from "../data/products";
import { localizedPath, type LegacyLocale } from "../lib/public-locales";
import { factoryVideoSchema } from "../lib/factory-video-schema";

const heroStyles = heroStyleCodes.map(code => {
  const product = products.find(style => style.code === code);
  if (!product) throw new Error(`Missing featured style: ${code}`);
  return product;
});

export default function BuyerHome({ locale = "en" }: { locale?: LegacyLocale }) {
  const zh=locale === "zh";
  const t=(en: string, cn: string) => zh ? cn : en;
  const order = factoryOrders[locale];
  const href=(path: string) => localizedPath(path,locale);

  return <main lang={zh ? "zh-CN" : "en"} className="studio-page studio-home">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(factoryVideoSchema(locale))}} />
    {zh ? <ChineseSiteHeader englishHref="/" /> : <SiteHeader chineseHref="/zh/" />}
    <section className="studio-hero" id="top">
      <div className="studio-hero-copy">
        <p className="eyebrow"><span className="studio-rule" /> {order.factory}</p>
        <h1>{t("Everyday casual footwear.","日常休闲鞋系列")}<br/><em>{t("Build your next range.","为下一批采购选款")}</em></h1>
        <div className="studio-hero-actions"><Link className="button" href={href("/products")}>{t("Browse wholesale styles","批发选款")} ↗</Link><Link className="studio-text-link" href={href("/sample-order-process")}>{t("Plan a sample","查看寄样流程")} →</Link></div>
      </div>
      <HeroProductPreview styles={heroStyles} locale={locale} />
      <div className="studio-hero-details">
        <p className="studio-hero-lead">{t("Casual footwear for importers, wholesalers and established brands. Existing styles support small orders with mixed colours and sizes. Select your styles, then discuss branding and packaging.","我们在泉州生产日常休闲鞋，供应进口商、批发商和品牌客户。现货可小量混色混码试单，看好鞋型和配色后，也可以加上自己的商标和包装。")}</p>
        <ul className="factory-metrics" aria-label={t("Factory at a glance","工厂实力")}>
          {[t("Est. 2015","始于 2015"), t("3,000+ SQM","3,000+ ㎡厂房"), t("200,000 Pairs/Yr","年产 20 万双"), t("MOQ 2 / 300 / 500","起订 2 / 300 / 500")].map(metric => <li key={metric}>{metric}</li>)}
        </ul>
        <Link className="studio-text-link" href={href("/sourcing-review")}>{t("Send a reference", "发参考找款")} →</Link>
        <Link className="workshop-film-link" href={href("/factory")}>
          <img src="/factory-video-stills/upper-finishing-preview.webp" width={192} height={108} loading="lazy" alt={t("Quality inspection at our Quanzhou factory", "泉州工厂人工质检工位")} />
          <span>{t("Quality inspection in our workshop", "车间实拍 · 人工质检")}<small>{t("Watch the factory film", "观看工厂原片")} ↗</small></span>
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

    <section className="studio-buyer-start" aria-labelledby="buyer-start-title">
      <div className="studio-buyer-start-heading"><p className="eyebrow">{t("YOUR NEXT ORDER", "采购起点")}</p><h2 id="buyer-start-title">{t("Start with the right styles.", "从合适的款式开始")}</h2><p>{t("Choose the service that fits your order, then send your preferred styles, size mix and destination.", "按采购数量与定制要求选择方案，提交款号、尺码配比和目的地。")}</p></div>
      <nav className="studio-buyer-start-grid" aria-label={t("Choose your buying route", "选择采购路径")}>
        {order.tiers.map((tier, index) => <Link key={tier.title} href={href(["/products", "/oem-odm", "/sourcing-review"][index])}>
          <strong className="studio-buyer-start-number">{tier.minimum}</strong>
          <h3>{tier.title}<span aria-hidden="true">↗</span></h3>
          <p>{[
            t("Browse our wholesale catalogue and choose your trial colours and sizes.", "浏览线上常备款式，自由挑选现货试单配色与尺码。"),
            t("Start with a catalogue style and share your logo artwork.", "从现有款式开始，提供品牌 Logo 图稿。"),
            t("Send your colourways, label artwork and box design for a quotation.", "提交配色、织唛图稿和彩盒设计，获取定制报价。"),
          ][index]}</p>
          {index === 0 && <p className="stock-trial-price">{t(
            "Ready-stock FOB from $6.73/pair at 100+ pairs. Two-pair trials typically $9.90–$12.00/pair.",
            "本厂现货 100 双起，FOB 参考价低至每双 $6.73。2 双试单约每双 $9.90–$12.00，满 100 双大货可抵扣样费。"
          )}</p>}
        </Link>)}
      </nav>
    </section>
    <SelectedStyles locale={locale} />
    <HomeProductDiscovery products={products} locale={locale} />
    <section className="studio-factory" id="factory"><div className="studio-factory-video"><FactoryEvidenceVideo locale={locale} lazy /></div><div className="studio-factory-copy"><p className="eyebrow">{t("INSIDE THE FACTORY","工厂与生产")}</p><h2>{t("A closer look at the work.","走进泉州制鞋车间")}</h2><p>{t("Established in Quanzhou in 2015, Beiqiang has a manufacturing base of over 3,000 square metres and an annual output of 200,000 pairs. See material preparation, upper stitching, shoe finishing and packing in our factory footage.","贝强鞋业 2015 年成立，自有厂房超过 3,000 ㎡，年产 20 万双。跟着镜头看看我们如何备料、车缝鞋面、检查成品和装箱。")}</p><dl><div><dt>{t("Location","生产所在地")}</dt><dd>{t("Quanzhou, Fujian, China","中国 · 福建 · 泉州")}</dd></div><div><dt>{t("Business","合作业务")}</dt><dd>OEM / ODM · {t("Private label · Wholesale","品牌贴牌 · 批发")}</dd></div></dl><Link className="studio-text-link" href={href("/factory")}>{t("Factory & company profile","工厂与公司介绍")} ↗</Link></div>
      <div className="factory-gallery">
        {[
          ["factory-exterior", "Quanzhou Direct Factory", "泉州自有厂房"],
          ["stitching-line", "Stitching & Assembly Floor", "制鞋车间产线"],
          ["upper-finishing", "Pair-by-Pair Quality Check", "人工质检工位"],
          ["materials-storage", "Order Staging & Dispatch", "大货备货与打包区"],
        ].map(([asset, en, cn]) => <figure key={asset}>
          <img src={`/factory-video-stills/${asset}.webp`} alt="" width={640} height={360} loading="lazy" />
          <figcaption>{t(en, cn)}</figcaption>
        </figure>)}
      </div>
      <div className="factory-capabilities">
        {[
          [t("Est. 2015 · 3,000+ m²", "2015 年建厂 · 3,000+ ㎡"), t("200,000 pairs annual production capacity in Quanzhou, Fujian.", "福建泉州自有制造基地，年产 20 万双。")],
          [t("Brand OEM Experience", "成熟品牌代工经验"), t("Proven production track record supporting established domestic footwear brands.", "长期为国内成熟鞋类品牌提供稳定生产支持。")],
          [t("2 / 300 / 500 Flexible MOQ", "2 / 300 / 500 灵活起订"), t("Ready-stock 2-pair trials, 300-pair private label, 500-pair deep OEM.", "2 双现货试单、300 双轻度贴牌、500 双深度定制。")],
          [t("Trade Assurance & Logistics", "信保交易与灵活发运"), t("We support Alibaba Trade Assurance and third-party QC. Choose door-to-door delivery or delivery to any China forwarder warehouse.", "支持阿里信保、第三方验货，门到门或送中国境内任意货代仓。")],
        ].map(([title, detail]) => <article key={title}><h3>{title}</h3><p>{detail}</p></article>)}
      </div>
    </section>
    <section className="studio-section studio-custom" id="customization"><div className="studio-section-heading"><div><p className="eyebrow">{t("OEM / ODM & PRIVATE LABEL","OEM / ODM 与品牌定制")}</p><h2>{t("Choose your starting point.","选择适合的合作起点")}</h2></div><p>{t("Existing styles, adaptations and new constructions need different sample plans. Tell us what you want to evaluate, and we will define the next step with you.","可以直接拿现款试穿，也可以在现款上换色、加标。有新鞋型或参考样时，我们一起核对结构、用料和打样时间。")}</p></div>
      <div className="studio-custom-grid">{order.tiers.map((tier, index) => <article key={tier.title}>
        <div className="studio-custom-image"><img src={[productMediaUrl("/catalog-thumbs/bq018.webp"), "/factory-video-stills/stitching-line.webp", "/factory-video-stills/material-cutting.webp"][index]} alt={t(["Catalogue shoe", "Workshop floor", "Footwear production station"][index], ["现款鞋样", "制鞋车间", "制鞋工位"][index])} width={640} height={430} loading="lazy" /></div>
        <h3>{tier.minimum} · {tier.title}</h3><p>{tier.detail}</p>
      </article>)}</div>
      <div className="studio-custom-foot"><p>{order.delivery}</p><Link className="button button-secondary" href={href("/oem-odm")}>{t("Explore customization","了解定制服务")} ↗</Link></div>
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
