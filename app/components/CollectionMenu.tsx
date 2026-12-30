import Link from "next/link";
import { productCount } from "../data/catalog-meta";

const coreNavigationVerticals = [
  { slug: "wide-toe-box", en: "Wide toe box", zh: "宽鞋头系列" },
  { slug: "knit-slip-on", en: "Knit slip-ons", zh: "飞织针织套穿" },
  { slug: "breathable-lace-up", en: "Breathable lace-ups", zh: "透气系带步行鞋" },
  { slug: "extended-size-shoes", en: "Big sizes EU 46–48", zh: "大码男鞋 EU 46–48" },
  { slug: "fleece-lined-shoes", en: "Fleece-lined 6E winter", zh: "冬季加绒 6E 宽楦" },
] as const;

export default function CollectionMenu({ locale, onSelect }: {
  locale: "en" | "zh";
  onSelect?: (label: string) => void;
}) {
  const zh = locale === "zh";
  const allLabel = zh ? `全部批发鞋款 (${productCount}) →` : `All wholesale styles (${productCount}) →`;
  return (
    <section className="nav-collections">
      <h3>{zh ? "五大核心优势系列" : "Core factory verticals"}</h3>
      <div className="nav-collection-links">
        {coreNavigationVerticals.map(category => (
          <Link
            key={category.slug}
            href={`${zh ? "/zh" : ""}/collections/${category.slug}/`}
            onClick={onSelect ? () => onSelect(category[locale]) : undefined}
          >
            {category[locale]}
          </Link>
        ))}
        <Link
          href={zh ? "/zh/products/" : "/products/"}
          onClick={onSelect ? () => onSelect(allLabel) : undefined}
        >
          {allLabel}
        </Link>
      </div>
    </section>
  );
}
