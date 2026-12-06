import { wholesaleCopy } from "../data/wholesale-solutions";
import { localizedPath, wholesaleSlugs, type PublicLocale } from "../lib/public-locales";

export default function WholesaleLinks({ locale }: { locale: PublicLocale }) {
  return wholesaleSlugs.map(slug =>
    <a key={slug} href={localizedPath(`/solutions/${slug}`, locale)}>{wholesaleCopy[locale].pages[slug].title}</a>,
  );
}
