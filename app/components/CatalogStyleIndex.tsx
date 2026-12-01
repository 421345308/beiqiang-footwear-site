import Link from "next/link";
import type { Product } from "../data/products";
import { localizedPath, type PublicLocale } from "../lib/public-locales";

const labels = {
  en: { summary: "Browse all {count} current product codes", navigation: "All current product pages" },
  zh: { summary: "浏览全部{count}个当前产品款号", navigation: "全部当前产品页" },
  de: { summary: "Alle {count} Modellnummern anzeigen", navigation: "Alle aktuellen Produktseiten" },
  fr: { summary: "Voir les {count} références", navigation: "Toutes les fiches produits actuelles" },
  es: { summary: "Ver las {count} referencias", navigation: "Todas las fichas de producto actuales" },
};

export default function CatalogStyleIndex({ products, locale }: {
  products: readonly Pick<Product, "code" | "slug">[];
  locale: PublicLocale;
}) {
  const { summary, navigation } = labels[locale];
  return (
    <details className="catalog-style-index">
      <summary>{summary.replace("{count}", String(products.length))}</summary>
      <nav aria-label={navigation}>
        {products.map(({ code, slug }) => (
          <Link key={code} href={localizedPath(`/products/${slug}/`, locale)}>{code}</Link>
        ))}
      </nav>
    </details>
  );
}
