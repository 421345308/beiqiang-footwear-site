import Link from "next/link";
import { localizedPath, type LegacyLocale } from "../lib/public-locales";

export default function QuoteEmptyStart({ locale = "en" }: { locale?: LegacyLocale }) {
  const zh = locale === "zh";
  return <div className="quote-empty-start">
    <Link className="button button-light" href={localizedPath("/products", locale)}>{zh ? "浏览鞋款" : "Browse shoes"}</Link>
    <Link className="button button-secondary" href={localizedPath("/sourcing-review", locale)}>{zh ? "发参考找款" : "Send a shoe reference"}</Link>
  </div>;
}
