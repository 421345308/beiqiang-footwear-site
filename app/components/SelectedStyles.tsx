import Link from "next/link";
import { products } from "../data/products";
import { localizedPath, type LegacyLocale } from "../lib/public-locales";
import StudioProductCard from "./StudioProductCard";

export const homeFlagshipRoles = [
  {
    code: "BQ-OX01",
    badgeEn: "Business Casual Knit · EU 38–47",
    badgeZh: "商务飞织牛津 · EU 38–47",
    en: "Wingtip flyknit dress oxford with blank microfiber heel & tongue logo zones on our open-mold flat EVA outsole — zero sole tooling fee.",
    zh: "布洛克翼尖飞织商务牛津鞋，预留空白超纤鞋舌与后跟压印位，沿用成熟平底 EVA 公模免开底模费。",
  },
  {
    code: "BQ-WK01",
    badgeEn: "Water-Repellent Work · EU 36–45",
    badgeZh: "防泼水久站工作 · EU 36–45",
    en: "Dense splash-resistant stretch-knit slip-on with matte toe/heel scuff guards and thick all-black EVA cushioning for standing shifts.",
    zh: "高密度防泼水弹力飞织一脚蹬，配哑光护头与全黑厚底缓震 EVA，适合餐饮、医疗与长时间站立场景。",
  },
  {
    code: "BQ031",
    badgeEn: "Big-Size Wide Toe · EU 38–47",
    badgeZh: "欧美大码宽鞋头 · EU 38–47",
    en: "Verified roomy forefoot knit lace-up covering extended EU 38–47 sizes — built for wide-fit DTC brands and $35+ online sellers.",
    zh: "实核宽鞋头飞织系带步行鞋，尺码覆盖至 EU 47，适合欧美宽脚舒适鞋独立站与亚马逊高客单卖家。",
  },
] as const;

export default function SelectedStyles({ locale }: { locale: LegacyLocale }) {
  const zh = locale === "zh";
  const href = (path: string) => localizedPath(path, locale);

  return (
    <section className="studio-section selected-styles" id="selected-styles" aria-labelledby="selected-title">
      <div className="studio-section-heading">
        <div>
          <p className="eyebrow">{zh ? "本厂差异化样板" : "HIGH-MARGIN OWN-FACTORY ROLES"}</p>
          <h2 id="selected-title">{zh ? "三款立即可贴牌的主力定位款" : "Three flagship builds ready for 50–100 pair OEM."}</h2>
        </div>
        <p>
          {zh
            ? "覆盖商务飞织牛津、防泼水久站工作与大码宽鞋头三大细分场景，均基于本厂成熟公模开发，2 双即可拿样实测。"
            : "Dress knit, water-repellent work slip-on, and extended-size wide-toe — all built on proven open-mold EVA outsoles with 2-pair sample dispatch in 1–5 days."}
        </p>
      </div>
      <div className="studio-product-grid">
        {homeFlagshipRoles.map(item => {
          const product = products.find(p => p.code === item.code);
          if (!product) return null;
          return (
            <div key={item.code} className="selected-role-column">
              <span className="selected-role-badge">{zh ? item.badgeZh : item.badgeEn}</span>
              <p className="selected-style-role">{zh ? item.zh : item.en}</p>
              <StudioProductCard product={product} locale={locale} />
            </div>
          );
        })}
      </div>
      <div className="discovery-bottom">
        <p>
          {zh
            ? "做亚马逊 FBA 或欧美 Shopify 独立站？支持 25 双胶袋装（69×59×33.5 cm，约 17 kg），单箱低于亚马逊 50 lb 限重，头程泡重比盒装省近一半。"
            : "Selling on Amazon FBA or Shopify DTC? Choose 25-pair OPP polybag cartons (69×59×33.5 cm, ~17 kg — under 50 lb Amazon cap, ~50% lower volumetric freight)."}
        </p>
        <div className="discovery-bottom-links">
          <Link className="studio-text-link" href={href("/solutions/amazon-fba-shopify-shoe-supplier")}>
            {zh ? "Amazon FBA / Shopify 供货方案" : "Amazon FBA & Shopify Prep"} ↗
          </Link>
          <Link className="studio-text-link" href={href("/line-sheet")}>
            {zh ? "下载精选产品册" : "Browse selected line sheet"} ↗
          </Link>
        </div>
      </div>
    </section>
  );
}
