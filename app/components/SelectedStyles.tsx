import Link from "next/link";
import { products } from "../data/products";
import { selectedAssortment } from "../data/selected-assortment";
import { localizedPath, type LegacyLocale } from "../lib/public-locales";
import StudioProductCard from "./StudioProductCard";

export default function SelectedStyles({ locale }: { locale: LegacyLocale }) {
  const zh = locale === "zh";
  return <section className="studio-section selected-styles" id="selected-styles" aria-labelledby="selected-title">
    <div className="studio-section-heading">
      <h2 id="selected-title">{zh ? "三款日常休闲鞋对比" : "Compare three everyday styles"}</h2>
    </div>
    <div className="studio-product-grid">{selectedAssortment.map(item => <div key={item.code}>
      <p className="selected-style-role">{zh ? item.zh : item.en}</p>
      <StudioProductCard product={products.find(p => p.code === item.code)!} locale={locale} />
    </div>)}</div>
    <div className="discovery-bottom"><p>{zh ? "精选册还包含针织套脚、白色低帮及季节补充款。" : "The selected catalogue also features knit slip-ons, white low-tops and seasonal styles."}</p>
      <Link className="studio-text-link" href={localizedPath("/line-sheet", locale)}>{zh ? "浏览与下载精选册" : "Browse the selected catalogue"} ↗</Link>
    </div>
  </section>;
}
