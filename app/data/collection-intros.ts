import type { CollectionSlug } from "./products";
import type { LegacyLocale } from "../lib/public-locales";

const collectionIntros: Partial<Record<CollectionSlug, Record<LegacyLocale, string>>> = {
  "ankle-boots": {
    en: "Compare lace-up and side-zip ankle boots, including styles with padded collars or fleece linings.",
    zh: "比较系带和侧拉链短靴，按款查看软垫鞋口、加绒内里和尺码。",
  },
  "casual-sneakers": {
    en: "Compare low-top casual sneakers with mesh panels, layered uppers or chunky soles, and check the colours and sizes shown for each style.",
    zh: "从低帮休闲鞋中按网面、拼接鞋面或厚底外形选款，再看单款实拍配色和尺码。",
  },
  "loafers-and-derbies": {
    en: "Compare slip-on loafers and lace-up derbies, with options such as metal trim, perforated uppers and chunky soles.",
    zh: "比较套穿乐福鞋与系带德比鞋，按款查看金属饰件、打孔鞋面或厚底结构。",
  },
  "slide-sandals": {
    en: "Compare wide-strap slides and toe-post sandals, then check each style’s photographed colours and size range.",
    zh: "比较宽带拖鞋和夹趾凉鞋，按单款核对实拍配色和尺码范围。",
  },
};

export function collectionIntro(slug: CollectionSlug, locale: LegacyLocale, fallback: string) {
  return collectionIntros[slug]?.[locale] ?? fallback;
}
