import Link from "next/link";
import type { Product } from "../data/products";
import { localizedPath, type PublicLocale } from "../lib/public-locales";

const labels = {
  en: { summary: "Browse all product codes", navigation: "All current product pages" },
  zh: { summary: "查看全部款号索引", navigation: "全部当前产品页" },
  de: { summary: "Alle Modellnummern anzeigen", navigation: "Alle aktuellen Produktseiten" },
  fr: { summary: "Voir toutes les références", navigation: "Toutes les fiches produits actuelles" },
  es: { summary: "Ver todas las referencias", navigation: "Todas las fichas de producto actuales" },
};

export default function CatalogStyleIndex({ products, locale }: {
  products: readonly Pick<Product, "code" | "slug">[];
  locale: PublicLocale;
}) {
  const { summary, navigation } = labels[locale];
  return (
    <details className="catalog-style-index">
      <summary>{summary}</summary>
      <nav aria-label={navigation}>
        {products.map(({ code, slug }) => (
          <Link key={code} href={localizedPath(`/products/${slug}/`, locale)}>{code}</Link>
        ))}
      </nav>
    </details>
  );
}
