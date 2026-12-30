/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import ChineseSiteHeader from "./ChineseSiteHeader";
import ChineseSiteFooter from "./ChineseSiteFooter";
import FactoryEvidenceVideo from "./FactoryEvidenceVideo";
import HeroProductPreview from "./HeroProductPreview";
import HomeProductDiscovery from "./HomeProductDiscovery";
import SelectedStyles from "./SelectedStyles";
import FactoryComparisonTable from "./FactoryComparisonTable";
import InquiryForm from "./InquiryForm";
import { heroStyleCodes, isOwnFactoryCoreStyle } from "../data/product-discovery";
import { fobReferencePrices, formatUsd } from "../data/fob-reference-prices";
import { products } from "../data/products";
import { buildVolumeWhatsappLinks } from "../lib/context-contact";
import { localizedPath, type LegacyLocale } from "../lib/public-locales";
import { factoryVideoSchema } from "../lib/factory-video-schema";

const heroStyles = heroStyleCodes.map(code => {
  const product = products.find(style => style.code === code);
  if (!product) throw new Error(`Missing featured style: ${code}`);
  return product;
});

function corePricesAt(pairs: number) {
  return products.filter(product => isOwnFactoryCoreStyle(product.code)).flatMap(product => {
    const tier = fobReferencePrices[product.code]?.tiers.filter(t => t.minQty <= pairs).at(-1);
    return tier ? [tier.priceUsd] : [];
  });
}
const trialPrices = corePricesAt(2);
const wholesalePrices = corePricesAt(100);

export default function BuyerHome({ locale = "en" }: { locale?: LegacyLocale }) {
  const zh = locale === "zh";
  const t = (en: string, cn: string) => (zh ? cn : en);
  const trialBand = [Math.min(...trialPrices), Math.max(...trialPrices)].map(price => formatUsd(price, locale)).join("–");
  const bulkFrom = formatUsd(Math.min(...wholesalePrices), locale);
  const href = (path: string) => localizedPath(path, locale);
  const volumeLinks = buildVolumeWhatsappLinks(zh ? "/zh/" : "/");

  const trustBarItems = zh
    ? [
        "2015 泉州建厂",
        "2 双现货试单（1–5 天发货）",
        "50–100 双 Logo 贴牌",
        "12–18 天大货",
        "25 双胶袋装（17kg 适配 FBA）",
        "≤24h 厂方直复",
      ]
    : [
        "Est. 2015 Quanzhou",
        "2-Pair Rapid Sample",
        "50–100 Pairs Logo OEM",
        "12–18d Bulk",
        "25-Pair Polybag (17kg FBA-Friendly)",
        "≤24h Direct Reply",
      ];

  const commercialRoutes = [
    {
      minimum: t("2 pairs", "2 双起"),
      title: t("Ready-stock sample trial", "现货现款试单"),
      href: href("/products"),
      detail: t(
        "Dispatched in 1–5 days (typically 1–2 days in stock) with mixed colours and EU sizes so you can inspect fit, knit breathability and bonding first.",
        "1–5 天发货（常规 1–2 天），支持混色混码先测鞋楦宽度、飞织脚感与胶水粘合做工。",
      ),
      extra: trialPrices.length > 0 && wholesalePrices.length > 0
        ? t(
            `Ready-stock FOB reference from ${bulkFrom}/pair at 100 pairs · 2-pair trials ${trialBand}/pair.`,
            `100 双 FOB 参考低至 ${bulkFrom}/双 · 2 双现款试单参考 ${trialBand}/双。`,
          )
        : "",
    },
    {
      minimum: t("50–100 pairs/style", "50–100 双/款"),
      title: t("Custom Logo OEM & Box Labeling", "加 Logo 贴牌与包装定制"),
      href: href("/oem-odm"),
      detail: t(
        "Insole printing, heel/tongue transfer or woven labels from 50–100 pairs (5–7d sample, 12–18d bulk). Neutral box + custom label from 50 pairs; printed boxes from 300–500 pcs.",
        "支持鞋垫印字、热转印或织唛加标（5–7 天打样，12–18 天大货）；50 双起中性盒贴标，300–500 个起专版彩盒。",
      ),
      extra: t("Mixed EU sizes welcome across 50–100 pair starter runs.", "50–100 双首单支持多码混配，低库存启动自有品牌。"),
    },
    {
      minimum: t("300 pairs/colour", "300 双/色"),
      title: t("Custom Colorway · Zero Sole Tooling Fee", "现款换色 · 免底模费"),
      href: href("/solutions/amazon-fba-shopify-shoe-supplier"),
      detail: t(
        "Develop exclusive flyknit yarn colourways on our proven open-mold EVA outsoles with zero sole tooling fee (7–12d sample, 20–30d bulk).",
        "沿用本厂成熟公模 EVA 鞋底开发专属飞织配色，省去高额开模费（7–12 天打样，20–30 天大货）。",
      ),
      extra: t("25 pairs/ctn OPP polybag (69×59×33.5 cm, ~17 kg) cuts volumetric freight ~50%.", "25 双/箱胶袋装（69×59×33.5 cm，约 17 kg），头程体积泡重省近一半。"),
    },
  ];

  return (
    <main lang={zh ? "zh-CN" : "en"} className="studio-page studio-home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(factoryVideoSchema(locale)) }} />
      {zh ? <ChineseSiteHeader englishHref="/" /> : <SiteHeader chineseHref="/zh/" />}

      <section className="studio-hero" id="top">
        <div className="studio-hero-copy">
          <p className="studio-factory-tag">
            <span className="studio-rule" />{" "}
            {t(
              "Quanzhou Direct Factory · Wide-Toe & Flyknit Fast-OEM Specialist",
              "泉州源头快反鞋厂 · 欧美宽鞋头与飞织舒适鞋专供",
            )}
          </p>
          <h1>
            {t(
              "Wide-toe & flyknit walking shoes, direct from our Quanzhou factory.",
              "泉州源头鞋厂直供，专注欧美宽鞋头与飞织舒适步行鞋。",
            )}
          </h1>
          <p className="studio-hero-lead">
            {t(
              "50–100 pair custom logo OEM (12–18d bulk), 2-pair ready-stock trials (1–5d dispatch), and 300-pair custom colorways with zero sole tooling fee. Replies within 24h directly from our Quanzhou factory.",
              "专为国内跨境鞋类卖家（欧美宽脚舒适鞋 Shopify / Amazon $35+ 卖家）与海外品牌打造：2 双现款试单（1–5 天发货）、50–100 双加 Logo 贴牌（12–18 天大货）、300 双免底模换色，24 小时内厂方直复。",
            )}
          </p>
          <div className="studio-hero-actions">
            <Link className="button btn-primary" href={href("/products")}>
              {t("Browse wholesale styles", "浏览批发鞋款")} ↗
            </Link>
            <a className="button button-secondary" href="/downloads/beiqiang-own-factory-knit-widetoe-catalog-2026.pdf" target="_blank" rel="noreferrer">
              {t("4-Page Factory Lookbook (PDF)", "下载 4 页工厂画册 (PDF)")} ↓
            </a>
            <a className="studio-text-link" href="#quick-quote">
              {t("10-second fast quote", "10 秒快速询价")} ↓
            </a>
          </div>
        </div>

        <HeroProductPreview styles={heroStyles} locale={locale} />

        <div className="hero-trust-bar" role="region" aria-label={t("Factory key facts", "工厂核心指标")}>
          <ul>
            {trustBarItems.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="studio-hero-details">
          <div className="hero-detail-links">
            <Link className="studio-text-link" href={href("/solutions/amazon-fba-shopify-shoe-supplier")}>
              {t("Amazon FBA & Shopify DTC Prep", "跨境独立站 / 亚马逊 FBA 专供方案")} ↗
            </Link>
            <Link className="studio-text-link" href={href("/sourcing-review")}>
              {t("Send a reference photo", "发参考图找款")} →
            </Link>
          </div>
          <Link className="workshop-film-link" href={href("/factory")}>
            <div className="workshop-film-thumb">
              <img
                src="/factory-video-stills/upper-finishing.webp"
                width={160}
                height={90}
                loading="eager"
                decoding="async"
                alt={t("Quality inspection at our Quanzhou factory", "泉州工厂人工质检工位")}
              />
              <span className="workshop-play-dot" aria-hidden="true">▶</span>
            </div>
            <span>
              {t("Inside our 3,000+ m² Quanzhou floor", "实拍 · 泉州 3,000+ ㎡ 自有厂区")}
              <small>{t("Watch 3-min factory tour", "观看 3 分钟车间原片")} ↗</small>
            </span>
          </Link>
        </div>
      </section>

      <nav className="home-category-shortcuts" aria-label={t("Core footwear verticals", "核心鞋款赛道")}>
        {[
          ["/collections/wide-toe-box", "Wide Toe Box Walking", "宽鞋头舒适步行"],
          ["/collections/knit-slip-on", "Flyknit Slip-On", "飞织一脚蹬"],
          ["/solutions/mens-knit-dress-oxford-shoes-wholesale", "Men's Knit Dress Oxford", "商务飞织牛津 BQ-OX01"],
          ["/solutions/water-repellent-standing-work-shoes-oem", "Water-Repellent Work Slip-On", "防泼水久站工作 BQ-WK01"],
          ["/collections/extended-size-shoes", "Extended Big Sizes EU 46–48", "欧美大码 EU 46–48"],
          ["/collections/fleece-lined-shoes", "Fleece-Lined 6E Winter", "冬季加绒 6E 宽楦"],
        ].map(([path, en, cn]) => (
          <Link key={path} href={href(path)}>{t(en, cn)}</Link>
        ))}
        <Link className="shortcut-highlight" href={href("/solutions/amazon-fba-shopify-shoe-supplier")}>
          {t("Amazon FBA & Shopify Prep", "Amazon FBA / Shopify 供货")} ↗
        </Link>
        <Link href={href("/products")}>{t("View full catalogue", "查看全部目录")} →</Link>
      </nav>

      <section className="studio-buyer-start" aria-labelledby="buyer-start-title">
        <div className="studio-buyer-start-heading">
          <h2 id="buyer-start-title">{t("Low-MOQ factory ladder built for growing brands.", "从 2 双试单到贴牌放量的清晰起订阶梯")}</h2>
          <p>
            {t(
              "Start lean with ready stock, move to custom logo private label at 50–100 pairs, or lock exclusive colourways at 300 pairs without paying sole tooling fees.",
              "支持 2 双现货先测款，50–100 双快速加 Logo 贴牌，300 双免底模开发专属配色；泉州自有产线 + 产业带弹性协作，小单快反与大货排产均可承接。",
            )}
          </p>
        </div>
        <nav className="studio-buyer-start-grid" aria-label={t("Choose your buying route", "选择采购路径")}>
          {commercialRoutes.map(route => (
            <Link key={route.title} href={route.href}>
              <strong className="studio-buyer-start-number">{route.minimum}</strong>
              <h3>{route.title}<span aria-hidden="true">↗</span></h3>
              <p>{route.detail}</p>
              {route.extra && <p className="stock-trial-price">{route.extra}</p>}
            </Link>
          ))}
        </nav>
        <p className="home-packing-bar">
          <strong>{t("Export Packing & Freight:", "外贸装箱与交货：")}</strong>{" "}
          {t(
            "20 pairs/ctn strict FBA OPP (62×42×38 cm, ~12.5 kg — passes <50 lb & <25 in) | 25 pairs/ctn OPP polybag (69×59×33.5 cm, ~17 kg, 0.1364 CBM — 3PL/sea <50 lb friendly, ~50% lower volumetric freight) | 12 pairs/ctn boxed. Direct delivery to your designated China forwarder warehouse or freight quoted by destination.",
            "20 双/箱严卡 FBA 胶袋箱（62×42×38 cm，约 12.5 kg — 同时满足 <50 lb 与 <25 英寸）｜25 双/箱胶袋装（69×59×33.5 cm，约 17 kg，0.1364 CBM — 低于亚马逊 50 lb 限重，泡重较盒装减半）｜12 双/箱盒装。支持送中国境内任意指定货代仓，或按目的地与数量核实国际货运方案。",
          )}
        </p>
      </section>

      <SelectedStyles locale={locale} />
      <HomeProductDiscovery products={products} locale={locale} />
      <FactoryComparisonTable locale={locale} />

      <section className="studio-section home-fast-quote" id="quick-quote" aria-labelledby="fast-quote-title">
        <div className="home-fast-quote-grid">
          <div className="home-fast-quote-copy">
            <p className="eyebrow eyebrow-light">{t("DIRECT QUANZHOU FACTORY QUOTE", "泉州厂方直联快速报价")}</p>
            <h2 id="fast-quote-title">{t("Get sample costs & FOB tiers within 24 hours.", "24 小时内获取拿样方案与 FOB 阶梯价")}</h2>
            <p>
              {t(
                "Drop your Email or WhatsApp and pick your order volume — no 20-field audit form. Or tap WhatsApp below to message our factory floor directly.",
                "只需留下邮箱或 WhatsApp 并选好合作阶梯，无需填冗长表格；也可按预计双数一键直连泉州厂方 WhatsApp。",
              )}
            </p>
            <div className="fast-quote-whatsapp-grid" aria-label={t("One-tap WhatsApp by order volume", "按采购规模一键 WhatsApp")}>
              {volumeLinks.map(option => (
                <a key={option.id} className="fast-quote-wa-card" href={option.href} target="_blank" rel="noreferrer">
                  <strong>{option.title}</strong>
                  <span>{option.subtitle}</span>
                  <small>WhatsApp ↗</small>
                </a>
              ))}
            </div>
            <div className="direct-contact-card" aria-label={t("Direct factory contact", "工厂负责人直联")}>
              <strong>{t("She Peiqiang (佘培强) · Factory Owner", "佘培强 · 工厂负责人")}</strong>
              <span>{t("Quanzhou Beiqiang Footwear & Apparel Co., Ltd. · Quanzhou, Fujian, China", "泉州贝强鞋服有限公司 · 中国福建泉州")}</span>
              <div className="direct-contact-links">
                <a href="mailto:sales@beiqiang.online">sales@beiqiang.online</a>
                <a href="https://wa.me/8618959805256" target="_blank" rel="noreferrer">WhatsApp +86 189 5980 5256</a>
              </div>
            </div>
          </div>
          <div className="home-fast-quote-panel">
            <InquiryForm
              styleCode="CATALOG-2026"
              styleLabel={t("Homepage Fast Quote", "首页快速询价")}
              context="homepage"
              variant="compact"
              sourcingProgram="wide-toe-hero"
              locale={locale}
            />
          </div>
        </div>
      </section>

      <section className="studio-factory" id="factory">
        <div className="studio-factory-video">
          <FactoryEvidenceVideo locale={locale} lazy />
        </div>
        <div className="studio-factory-copy">
          <h2>{t("Inside our Quanzhou factory.", "走进泉州制鞋车间")}</h2>
          <p>
            {t(
              "Established in Quanzhou in 2015, Beiqiang operates over 3,000 square metres of own production lines alongside flexible local Quanzhou footwear cluster collaboration — supporting both 2-pair rapid trials and scaled bulk production scheduled to order.",
              "贝强鞋业 2015 年成立于泉州，拥有 3,000+ 平方米自有厂区与多条产线，并结合泉州本地产业带弹性协作，既支持 2 双试单快反，也按单排产扩产承接大货。",
            )}
          </p>
          <dl>
            <div><dt>{t("Location", "生产所在地")}</dt><dd>{t("Quanzhou, Fujian, China (Est. 2015 · 3,000+ m²)", "中国 · 福建 · 泉州（2015 年建厂 · 3,000+ ㎡）")}</dd></div>
            <div><dt>{t("Business", "合作业务")}</dt><dd>{t("2-Pair Trials · 50–100 Pair Logo OEM · 300-Pair Custom Color", "2 双试单 · 50–100 双贴牌 · 300 双免底模换色")}</dd></div>
          </dl>
          <Link className="studio-text-link" href={href("/factory")}>{t("Factory & company profile", "工厂与公司介绍")} ↗</Link>
        </div>

        <div className="factory-gallery">
          {[
            ["factory-exterior", "Quanzhou Direct Factory", "泉州自有厂房"],
            ["stitching-line", "Stitching & Assembly Floor", "制鞋车间产线"],
            ["upper-finishing", "Pair-by-Pair Quality Check", "人工质检工位"],
            ["materials-storage", "Order Staging & Dispatch", "大货备货与打包区"],
          ].map(([asset, en, cn]) => (
            <figure key={asset}>
              <img src={`/factory-video-stills/${asset}.webp`} alt={t(en, cn)} width={640} height={360} loading="lazy" />
              <figcaption>{t(en, cn)}</figcaption>
            </figure>
          ))}
        </div>

        <div className="factory-capabilities">
          {[
            [
              t("Est. 2015 · 3,000+ m² Quanzhou Floor", "2015 建厂 · 3,000+ ㎡ 泉州厂区"),
              t("Own production lines plus flexible local cluster collaboration — supporting 2-pair trials through scaled bulk orders.", "泉州自有产线 + 产业带弹性协作，既支持 2 双试单快反，也按单排产扩产承接大货。"),
            ],
            [
              t("50–100 Pair Logo OEM · 12–18d Bulk", "50–100 双 Logo 贴牌 · 12–18 天大货"),
              t("Insole, heel and tongue branding plus 50-pair neutral box labeling or 300–500 custom printed boxes.", "支持鞋垫/后跟/鞋舌加标，50 双起中性盒贴标，300–500 个起专版彩盒。"),
            ],
            [
              t("25-Pair Polybag · ~17kg Export Carton", "25 双胶袋装 · 约 17 kg 实测外箱"),
              t("69×59×33.5 cm (0.1364 CBM) polybag master cartons fit under Amazon's 50 lb limit and cut volumetric freight ~50%.", "69×59×33.5 cm（0.1364 CBM）低于亚马逊 50 lb 上限，头程泡重较盒装减半；另供 12 双盒装。"),
            ],
            [
              t("Trade Assurance & Flexible Handover", "信保交易与灵活交货"),
              t("Trade Assurance & bilateral contract supported. Direct delivery to your designated China forwarder warehouse or freight quoted by destination.", "支持阿里信保及双边合同；送中国境内任意指定货代仓，或按目的地核实国际货运方案。"),
            ],
          ].map(([title, detail]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="studio-process">
        <div><h2>{t("From 2-pair test to repeat bulk in 4 clear steps.", "4 步跑通从 2 双测款到稳定复购")}</h2></div>
        <ol>
          {[
            [t("Brief & FOB Quote (≤24h)", "需求核价（24 小时内）"), t("Share styles, logo idea & volume for exact FOB tiers.", "发来款号、Logo 需求与数量，厂方直出 FOB 阶梯价。")],
            [t("Sample Dispatch (1–7d)", "样鞋实测（1–7 天）"), t("1–5d for 2-pair stock trials; 5–7d for custom logo samples.", "2 双现款 1–5 天发出；加 Logo 打样 5–7 天出样。")],
            [t("Production & QC (12–18d)", "大货生产与质检（12–18 天）"), t("Logo OEM bulk in 12–18 days; pair-by-pair final check.", "贴牌大货 12–18 天交付，成品逐双检视。")],
            [t("Export Packing & Handover", "装箱交付"), t("25 pairs/ctn OPP polybag or 12 pairs/ctn boxed to your China forwarder.", "按 25 双袋装或 12 双盒装直发指定国内货代仓或核定海空运。")],
          ].map(([title, copy], i) => (
            <li key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{copy}</p></li>
          ))}
        </ol>
        <div className="discovery-bottom-links">
          <Link className="studio-text-link" href={href("/sample-order-process")}>{t("Sample & order process", "查看样品与订单流程")} ↗</Link>
          <Link className="studio-text-link" href={href("/resources/china-flyknit-shoe-manufacturing-cost-moq-guide")}>{t("Cost & MOQ Guide (50–300 pairs)", "飞织鞋贴牌成本与起订量指南")} ↗</Link>
        </div>
      </section>

      <section className="studio-contact-band" id="inquiry">
        <div>
          <h2>{t("Ready to test 2 pairs or quote 50–100 pair OEM?", "准备 2 双测款，或核对 50–100 双贴牌报价？")}</h2>
          <p>{t("Send your target styles, country or China forwarder preference. We reply within 24 hours directly from Quanzhou.", "告知意向款号、目标市场或国内货代仓需求，泉州厂方 24 小时内直接答复。")}</p>
        </div>
        <div>
          <Link className="button btn-primary" href={href("/request-quote")}>{t("Open quote request", "提交询价需求")} ↗</Link>
          <a className="studio-contact-email" href="mailto:sales@beiqiang.online">sales@beiqiang.online</a>
        </div>
      </section>
      {zh ? <ChineseSiteFooter /> : <SiteFooter />}
    </main>
  );
}
