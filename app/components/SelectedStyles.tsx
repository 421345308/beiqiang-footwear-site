import Link from "next/link";
import { products } from "../data/products";
import { selectedAssortment } from "../data/selected-assortment";
import { localizedPath, type LegacyLocale } from "../lib/public-locales";
import StudioProductCard from "./StudioProductCard";

export default function SelectedStyles({ locale }: { locale: LegacyLocale }) {
  const zh = locale === "zh";
  return <section className="studio-section selected-styles" id="selected-styles" aria-labelledby="selected-title">
    <div className="studio-section-heading">
      <div><p className="eyebrow">{zh ? "日常休闲精选" : "SELECTED EVERYDAY CASUALS"}</p><h2 id="selected-title">{zh ? "先看这三款日常休闲鞋" : "Three starting points for your range."}</h2></div>
      <p>{zh ? "网布拼接、简洁系带和宽鞋头针织各选一款，方便您对照鞋型、配色和尺码挑样。" : "Three choices from our collection: layered mesh, clean textile and wide-toe knit. Explore the colour and size options that fit your market."}</p>
    </div>
    <div className="studio-product-grid">{selectedAssortment.map(item => <div key={item.code}>
      <p className="selected-style-role">{zh ? item.zh : item.en}</p>
      <StudioProductCard product={products.find(p => p.code === item.code)!} locale={locale} />
    </div>)}</div>
    <div className="discovery-bottom"><p>{zh ? "精选册还包含针织套脚、白色低帮及换季鞋款。" : "The selected catalogue also features knit slip-ons, white low-tops and seasonal styles."}</p>
      <Link className="studio-text-link" href={localizedPath("/line-sheet", locale)}>{zh ? "浏览与下载精选册" : "Browse the selected catalogue"} ↗</Link>
    </div>
  </section>;
}
