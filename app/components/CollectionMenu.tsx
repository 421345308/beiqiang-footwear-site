import Link from "next/link";
import { discoveryCategories } from "../data/product-discovery";

export default function CollectionMenu({ locale, onSelect }: {
  locale: "en" | "zh";
  onSelect?: (label: string) => void;
}) {
  const zh = locale === "zh";
  return (
    <section className="nav-collections">
      <h3>{zh ? "按系列选鞋" : "Browse collections"}</h3>
      <div className="nav-collection-links">
        {discoveryCategories.map(category => (
          <Link
            key={category.slug}
            href={`${zh ? "/zh" : ""}/collections/${category.slug}/`}
            onClick={onSelect ? () => onSelect(category[locale]) : undefined}
          >
            {category[locale]}
          </Link>
        ))}
      </div>
    </section>
  );
}
