import Link from "next/link";
import { getProduct } from "../data/products";
import { galleryImage } from "../lib/product-colours";
import { localizedPath, type PublicLocale } from "../lib/public-locales";

const workshopStyles = [
  {
    slug: "bq001",
    name: {
      en: "Wide toe box slip-on", zh: "宽鞋头套穿鞋", de: "Slipper mit breiter Zehenbox",
      fr: "Chaussure à enfiler à avant-pied large", es: "Zapato sin cordones con puntera amplia",
    },
  },
  {
    slug: "bq032",
    name: {
      en: "Knit lace-up", zh: "针织系带鞋", de: "Strickschuh mit Schnürung",
      fr: "Chaussure en maille à lacets", es: "Zapatilla de punto con cordones",
    },
  },
] as const;

const heading = {
  en: "Made in our workshop", zh: "贝强工厂生产的鞋款", de: "Modelle aus unserer Werkstatt",
  fr: "Deux modèles fabriqués dans notre atelier", es: "Dos modelos fabricados en nuestro taller",
};

export default function WorkshopStyles({ locale }: { locale: PublicLocale }) {
  return (
    <section className="workshop-styles" aria-labelledby="workshop-styles-title">
      {(locale === "en" || locale === "zh") && (
        <figure className="workshop-photo">
          <img src="/factory-video-stills/upper-finishing.webp" width={1600} height={900}
            alt={locale === "zh" ? "贝强工人在鞋楦上整理已缝合的鞋面" : "A Beiqiang shoemaker adjusts a stitched upper on the last"} />
          <figcaption>{locale === "zh" ? "泉州车间 · 鞋面上楦" : "Upper finishing on the last · Quanzhou"}</figcaption>
        </figure>
      )}
      <h2 id="workshop-styles-title">{heading[locale]}</h2>
      <div className="workshop-styles-list">
        {workshopStyles.map(({ slug, name }) => {
          const product = getProduct(slug);
          if (!product) return null;
          return (
            <Link key={slug} href={localizedPath(`/products/${slug}`, locale)}>
              <img src={galleryImage(product.images[0], true)} alt="" width={128} height={128} />
              <span><small>{product.code}</small><strong>{name[locale]}</strong></span>
              <span className="workshop-style-arrow" aria-hidden="true">↗</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
