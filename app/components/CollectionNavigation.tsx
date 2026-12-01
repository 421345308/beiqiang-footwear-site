import Link from "next/link";
import { discoveryCategories } from "../data/product-discovery";
import { localizedPath, type LegacyLocale } from "../lib/public-locales";
import { CollectionQuoteLink } from "./CollectionTracking";

export default function CollectionNavigation({ slug, locale, quoteHref }: {
  slug: string;
  locale: LegacyLocale;
  quoteHref: string;
}) {
  const chinese = locale === "zh";

  return (
    <div className="collection-navigation">
      <div className="collection-hero-actions">
        <CollectionQuoteLink slug={slug} href={quoteHref} className="button">
          {chinese ? "开始询价" : "Start quote"}
        </CollectionQuoteLink>
      </div>
      <details className="collection-switcher-details">
        <summary>{chinese ? "浏览其他系列" : "Browse other collections"}</summary>
        <nav className="collection-switcher" aria-label={chinese ? "产品系列" : "Product collections"}>
          <Link href={localizedPath("/products", locale)}>{chinese ? "全部产品" : "All products"}</Link>
          {discoveryCategories.map((item) => (
            <Link
              key={item.slug}
              href={localizedPath(`/collections/${item.slug}`, locale)}
              aria-current={item.slug === slug ? "page" : undefined}
            >
              {chinese ? item.zh : item.en}
            </Link>
          ))}
        </nav>
      </details>
    </div>
  );
}
