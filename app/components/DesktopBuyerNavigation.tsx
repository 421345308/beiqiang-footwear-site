import Link from "next/link";
import CollectionMenu from "./CollectionMenu";
import LanguageSelector from "./LanguageSelector";

type Props = {
  locale?: "en" | "zh";
  alternateHref: string;
};

const englishGroups = [
  {
    label: "Products",
    wide: true,
    links: [
      ["All wholesale styles", "/products/", "Search, filter and compare the current online catalogue."],
      ["Find styles", "/product-finder/", "Answer a few sourcing questions to narrow the current range."],
      ["Download line sheet", "/line-sheet/", "Preview selected styles or open the PDF catalogue."],
    ],
  },
  {
    label: "Programs",
    links: [
      ["Amazon FBA & Shopify DTC Prep", "/solutions/amazon-fba-shopify-shoe-supplier/", "50–100 pair logo OEM, FNSKU labels, 20-pair <25 in FBA & 25-pair 17kg polybag cartons."],
      ["Men's Knit Dress Oxford Wholesale", "/solutions/mens-knit-dress-oxford-shoes-wholesale/", "BQ-OX01 EU 38–47 knit dress oxfords with blank logo zones ($8.60–$9.90 FOB ref., 50-pair OEM)."],
      ["Water-Repellent Standing Work OEM", "/solutions/water-repellent-standing-work-shoes-oem/", "BQ-WK01 splash-resistant standing knit slip-ons for clinics, hospitality & retail (50-pair OEM)."],
      ["Wide toe box wholesale", "/solutions/wide-toe-box-shoes-wholesale/", "Roomy forefoot walking shoes with 2-pair samples and 50–100 pair private label."],
      ["Breathable knit walking OEM", "/solutions/breathable-knit-walking-shoes-oem/", "Own-factory flyknit & sock-knit walking shoes across EU 35–47."],
      ["Big sizes EU 46–48 factory", "/solutions/big-size-eu-48-mens-shoes-factory/", "Extended men's footwear runs up to EU 48 direct from Quanzhou."],
      ["6E wide winter boots OEM", "/solutions/6e-wide-winter-boots-oem/", "Plush-lined extra-wide winter comfort boots up to EU 48."],
      ["Private-label walking shoes", "/solutions/private-label-walking-shoes/", "Custom insole logo, labels and retail packaging from 50–100 pairs."],
      ["Wholesale walking shoes", "/solutions/wholesale-walking-shoes/", "Build a multi-style wholesale brief."],
      ["OEM knit-shoe development", "/solutions/oem-knit-shoes/", "Custom colourways from 300 pairs on open EVA moulds."],
      ["OEM / ODM overview", "/oem-odm/", "Materials, branding and packaging tiers."],
      ["Logo concept studio", "/private-label-concept/", "Create a non-production artwork discussion brief."],
    ],
  },
  {
    label: "Verify",
    links: [
      ["Factory", "/factory/", "View the factory tour and company profile."],
      ["Quality & packing", "/quality-packing/", "See checking steps and 25-pair polybag / 12-pair box carton specs."],
      ["Sample & order process", "/sample-order-process/", "2-pair stock trial (1–5d dispatch) to 12–18d logo OEM production."],
    ],
  },
  {
    label: "How to buy",
    links: [
      ["Cost & MOQ Guide (50–300 Pairs)", "/resources/china-flyknit-shoe-manufacturing-cost-moq-guide/", "Transparent breakdown of 2-pair trials, 50–100 pair logo OEM & 300-pair colorways."],
      ["B2B buyer guide", "/buyer-guide/", "Follow the decisions from shortlist to order handover."],
      ["Sourcing resources", "/resources/", "Use buyer checklists and decision guides."],
      ["Contact us", "/sourcing-review/", "Ask Beiqiang to review a broader sourcing brief."],
    ],
  },
] as const;

const chineseGroups = [
  {
    label: "产品选款",
    wide: true,
    links: [
      ["全部产品目录", "/zh/products/", "按鞋型、颜色和尺码筛选，选中款式可并排比较。"],
      ["采购选款助手", "/zh/product-finder/", "选好销售渠道和鞋型偏好，快速找到合适款式。"],
      ["浏览产品目录", "/zh/line-sheet/", "预览精选款式或打开PDF产品目录。"],
    ],
  },
  {
    label: "采购方案",
    links: [
      ["亚马逊 FBA 与独立站快反供货", "/zh/solutions/amazon-fba-shopify-shoe-supplier/", "50–100 双起加标贴牌、FNSKU 贴码、20 双 <25 英寸 FBA 箱与 25 双 17kg 省泡重外箱。"],
      ["男士商务飞织牛津鞋批发 OEM", "/zh/solutions/mens-knit-dress-oxford-shoes-wholesale/", "BQ-OX01（EU 38–47，空白超纤标位，$8.60–$9.90 FOB 参考，50 双贴牌）。"],
      ["防泼水久站工作鞋一脚蹬 OEM", "/zh/solutions/water-repellent-standing-work-shoes-oem/", "BQ-WK01（EU 36–45，诊所/餐饮/零售久站防泼水密织，透明非劳保边界，50 双贴牌）。"],
      ["宽鞋头批发专页", "/zh/solutions/wide-toe-box-shoes-wholesale/", "宽前掌步行鞋 2 双试单与 50–100 双轻定制贴牌方案。"],
      ["透气针织步行鞋 OEM", "/zh/solutions/breathable-knit-walking-shoes-oem/", "本厂主力飞织与袜口步行鞋系列，覆盖 EU 35–47。"],
      ["EU 46–48 大码男鞋工厂", "/zh/solutions/big-size-eu-48-mens-shoes-factory/", "泉州直供覆盖至 EU 48 的大码男鞋系列。"],
      ["6E 加宽冬季加绒靴 OEM", "/zh/solutions/6e-wide-winter-boots-oem/", "厚绒保暖宽楦冬靴批发与定制。"],
      ["品牌贴牌鞋", "/zh/solutions/private-label-walking-shoes/", "50–100 双起加鞋垫标/织唛与 50 双起中性盒贴标。"],
      ["步行鞋批发", "/zh/solutions/wholesale-walking-shoes/", "整理多款批发采购需求。"],
      ["OEM针织鞋开发", "/zh/solutions/oem-knit-shoes/", "现成公模底 300 双/色换色定制，省开模费。"],
      ["OEM / ODM概览", "/zh/oem-odm/", "了解 2 / 50–100 / 300 阶梯起订量、打样和包装选择。"],
      ["Logo概念工作台", "/zh/private-label-concept/", "在鞋图上标出 Logo 位置，和我们讨论打样。"],
    ],
  },
  {
    label: "了解工厂",
    links: [
      ["工厂与实拍", "/zh/factory/", "查看工厂实拍与公司资料。"],
      ["检查与包装", "/zh/quality-packing/", "看出货前如何质检及 25 双袋装 / 12 双盒装实测箱规。"],
      ["样品与订单流程", "/zh/sample-order-process/", "了解 2 双试单（1–5 天发货）到 12–18 天贴牌排期。"],
    ],
  },
  {
    label: "如何采购",
    links: [
      ["成本与起订量指南（50–300 双）", "/zh/resources/china-flyknit-shoe-manufacturing-cost-moq-guide/", "详解 2 双试单、50–100 双加标与 300 双换色费用与周期。"],
      ["B2B采购指南", "/zh/buyer-guide/", "从选款到订单交接逐步核对。"],
      ["采购知识与清单", "/zh/resources/", "使用买家清单和决策指南。"],
      ["产品与定制咨询", "/zh/sourcing-review/", "发来参考图、目标市场和数量，和我们直接聊。"],
    ],
  },
] as const;

export default function DesktopBuyerNavigation({ locale = "en", alternateHref }: Props) {
  const zh = locale === "zh";
  const groups = zh ? chineseGroups : englishGroups;
  return (
    <nav className="desktop-buyer-nav" aria-label={zh ? "中文主导航" : "Primary buyer navigation"}>
      {groups.map((group) => (
        <details className="nav-menu" key={group.label}>
          <summary>{group.label}</summary>
          <div className={`nav-menu-panel${"wide" in group && group.wide ? " nav-menu-panel-wide" : ""}`}>
            {group.links.map(([label, href, description]) => (
              <Link href={href} key={href}>
                <strong>{label}</strong>
                <small>{description}</small>
              </Link>
            ))}
            {"wide" in group && <CollectionMenu locale={locale} />}
          </div>
        </details>
      ))}
      <Link href={zh ? "/zh/request-quote/" : "/request-quote/"}>
        {zh ? "联系我们" : "Contact us"}
      </Link>
      <LanguageSelector locale={locale} alternateHref={alternateHref} />
    </nav>
  );
}
