import type { Product } from "../data/products";
import { fobReferencePrices } from "../data/fob-reference-prices";
import type { LegacyLocale } from "./public-locales";

function trimAtWord(text: string, maxLength: number) {
  if (text.length <= maxLength) return text;
  const sliced = text.slice(0, maxLength - 1).trimEnd();
  const lastSpace = sliced.lastIndexOf(" ");
  return (lastSpace > 14 ? sliced.slice(0, lastSpace) : sliced).replace(/[,:;·\-–—]+$/, "");
}

function formatLowestFob(code: string) {
  const ref = fobReferencePrices[code];
  if (!ref || !ref.tiers.length) return null;
  const prices = ref.tiers.map((tier) => tier.priceUsd);
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const fmt = (n: number) => (Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`);
  return { min: fmt(min), max: fmt(max), band: min === max ? fmt(min) : `${fmt(min)}–${fmt(max)}` };
}

const heroProductOverrides: Record<string, Record<LegacyLocale, { title: string; description: string }>> = {
  BQ002: {
    en: {
      title: "BQ002 Wide Toe Box Knit Slip-On · $9 FOB · 50-Pr | Beiqiang",
      description:
        "BQ002 Extra Wide Toe Box Flyknit Slip-On (EU 36–45, $9–$11.50 FOB ref.). Quanzhou factory: 2-pair sample (1–5d), 50-pair logo MOQ (12–18d), $0 sole mold, 25-pair 17kg FBA carton.",
    },
    zh: {
      title: "BQ002 加宽鞋头飞织一脚蹬｜$9起FOB·50双贴牌｜贝强鞋厂",
      description:
        "BQ002 欧美真宽鞋头飞织套脚步行鞋（EU 36–45，FOB参考$9–$11.50）：泉州源头厂2双试样（1–5天发）、50双加Logo（12–18天）、25双17kg FBA省泡胶袋箱规。",
    },
  },
  BQ001: {
    en: {
      title: "BQ001 Wide Toe Box Knit Slip-On · $9 FOB · 50-Pr | Beiqiang",
      description:
        "BQ001 Wide Toe Box Flyknit Walking Slip-On (EU 36–45, $9–$11.50 FOB ref.). Quanzhou direct OEM: 2-pair stock trial (1–5d), 50-pair logo MOQ, 25-pair 17kg OPP FBA cartons.",
    },
    zh: {
      title: "BQ001 宽鞋头飞织步行套脚鞋｜$9起FOB·50双贴牌｜贝强",
      description:
        "BQ001 真宽鞋头飞织步行鞋（EU 36–45，FOB参考$9–$11.50）：2双现货试样（1–5天发）、50双加Logo贴牌、$0底模费、25双17kg FBA省泡外箱。",
    },
  },
  "BQ-OX01": {
    en: {
      title: "BQ-OX01 Men's Knit Dress Oxford Wholesale · $8.60 | Beiqiang",
      description:
        "BQ-OX01 Men's Breathable Knit Dress Oxford Sneaker (EU 38–47, $8.60–$9.90 FOB ref., blank logo patches). 50-pair logo OEM (12–18d), $0 sole mold, 25-pair 17kg FBA carton.",
    },
    zh: {
      title: "BQ-OX01 男士商务飞织牛津鞋批发OEM｜$8.60起·EU 38–47｜贝强",
      description:
        "BQ-OX01 泉州本厂男士透气商务飞织牛津鞋（EU 38–47，FOB参考$8.60–$9.90，空白超纤标位）：50双加Logo贴牌（12–18天）、300双免底模换色、25双17kg箱规。",
    },
  },
  "BQ-WK01": {
    en: {
      title: "BQ-WK01 Splash-Resistant Work Knit Slip-On OEM | Beiqiang",
      description:
        "BQ-WK01 Standing Work Knit Slip-On for healthcare & hospitality (EU 36–45, $9.20–$10.50 FOB ref., splash-resistant knit + matte mudguard). 50-pair logo OEM, 25-pair 17kg carton.",
    },
    zh: {
      title: "BQ-WK01 防泼水久站工作飞织一脚蹬OEM｜$9.20起·50双贴牌｜贝强",
      description:
        "BQ-WK01 医护/餐饮久站防泼水密织套脚工作鞋（EU 36–45，FOB参考$9.20–$10.50，全黑厚底EVA）：50双加Logo贴牌（12–18天）、300双换色、25双17kg省泡外箱。",
    },
  },
  BQ031: {
    en: {
      title: "BQ031 Wide Toe Knit Lace-Up (EU 38–47) · $7.80 | Beiqiang",
      description:
        "BQ031 Wide Toe Box Knit Lace-Up Walking Shoe (extended EU 38–47, $7.80–$10.50 FOB ref.). 2-pair sample (1–5d), 50-pair logo OEM (12–18d), measured cm insole, 25-pair 17kg carton.",
    },
    zh: {
      title: "BQ031 宽鞋头大码飞织系带鞋（EU 38–47）｜$7.80起｜贝强",
      description:
        "BQ031 宽鞋头大码飞织系带步行鞋（EU 38–47，FOB参考$7.80–$10.50）：2双现货试样（1–5天发）、50双加Logo贴牌、实测cm鞋垫内长、25双17kg FBA外箱。",
    },
  },
  "BQ-9002": {
    en: {
      title: "BQ-9002 Sculpted EVA Knit Slip-On (EU 38–47) | Beiqiang",
      description:
        "BQ-9002 Breathable Flyknit Slip-On with Sculpted EVA Sole (EU 38–47, $10.08–$11.40 FOB ref.). 2-pair sample (1–5d), 50-pair logo MOQ (12–18d), 25-pair 17kg OPP FBA cartons.",
    },
    zh: {
      title: "BQ-9002 立体EVA底飞织一脚蹬（EU 38–47）｜50双贴牌｜贝强",
      description:
        "BQ-9002 泉州本厂立体缓震EVA飞织套脚鞋（EU 38–47，FOB参考$10.08–$11.40）：2双1–5天发样、50双加Logo、300双免底模换色、25双17kg FBA省泡箱。",
    },
  },
  "BQ-LQ069": {
    en: {
      title: "BQ-LQ069 6E Extra Wide Winter Boots (EU 39–48) | Beiqiang",
      description:
        "BQ-LQ069 6E Extra Wide Plush-Lined Winter Boots (EU 39–48, $15.90–$19.90 FOB ref.). 2-pair fit trial (1–5d), 50-pair logo OEM, measured cm insole sizing from Quanzhou.",
    },
    zh: {
      title: "BQ-LQ069 6E加宽厚绒冬靴（EU 39–48）｜50双OEM贴牌｜贝强",
      description:
        "BQ-LQ069 欧美6E前掌加宽厚绒冬靴（EU 39–48，FOB参考$15.90–$19.90）：2双试样、50双轻定制贴牌，适配欧美冬季宽脚大码舒适鞋独立站与亚马逊卖家。",
    },
  },
};

export function productSeoMetadata(
  product: Product,
  locale: LegacyLocale,
  displayName: string,
  fallbackSummary: string,
): { title: string; description: string } {
  const hero = heroProductOverrides[product.code]?.[locale];
  if (hero) return hero;
  const fob = formatLowestFob(product.code);
  if (locale === "zh") {
    const priceTag = fob ? `FOB ${fob.min}起` : "工厂直供";
    const title = `${product.code} ${displayName}｜${priceTag}·50双加Logo｜贝强`;
    const sizeText = product.size ? `尺码 ${product.size}，` : "";
    const description = `${product.code} ${displayName}（泉州源头鞋厂直供，${fob ? `FOB参考 ${fob.band}/双，` : ""}${sizeText}${product.colors.length}色可选）：支持2双现货试样（1–5天发）、50双轻定制加Logo（12–18天）与25双17kg FBA省泡胶袋箱规。`;
    return { title, description };
  }

  const suffix = fob ? ` · From ${fob.min} FOB | Beiqiang` : ` · 50-Pair OEM | Beiqiang`;
  const prefix = `${product.code} `;
  const maxNameLength = Math.max(18, 63 - prefix.length - suffix.length);
  const shortName = trimAtWord(
    displayName
      .replace(/\bWalking Shoes\b/i, "Walking Shoe")
      .replace(/\bwith Lightweight EVA Sole\b/i, "EVA")
      .replace(/\bwith Sculpted EVA Sole\b/i, "EVA"),
    maxNameLength,
  );
  const title = `${prefix}${shortName}${suffix}`;
  const priceSnippet = fob ? `${fob.band} FOB ref.` : "$8–$15 FOB ref.";
  const sizeSnippet = product.size ? `${product.size}, ` : "";
  const description = trimAtWord(
    `${product.code} ${displayName} (${sizeSnippet}${priceSnippet}). Quanzhou direct factory: 2-pair sample (1–5d), 50-pair logo MOQ (12–18d), $0 sole mold, 25-pair 17kg FBA carton. ${fallbackSummary}`,
    160,
  );
  return { title, description };
}

const collectionOverrides: Record<string, Record<LegacyLocale, { title: string; description: string }>> = {
  "wide-toe-box": {
    en: {
      title: "Wide Toe Box Shoe Factory · 50-Pair Logo MOQ | Beiqiang",
      description:
        "Quanzhou direct factory for verified wide toe box flyknit shoes ($8–$15 FOB ref.): 2-pair sample (1–5d), 50-pair logo MOQ (12–18d), $0 sole mold, 25-pair 17kg FBA carton.",
    },
    zh: {
      title: "宽鞋头步行鞋泉州源头工厂｜50双加Logo·2双试样｜贝强",
      description:
        "泉州源头鞋厂直供真宽鞋头飞织步行鞋（BQ002/BQ001/BQ031，FOB参考$8–$15）：2双现货试样（1–5天发）、50双加Logo贴牌、25双17kg省泡胶袋箱规。",
    },
  },
  "knit-slip-on": {
    en: {
      title: "Flyknit Slip-On Shoe Factory · 50-Pair Logo MOQ | Beiqiang",
      description:
        "Direct Quanzhou manufacturer of breathable flyknit slip-on walking shoes ($7.80–$11.50 FOB ref.): 2-pair trial (1–5d), 50-pair logo OEM, 25-pair 17kg OPP cartons.",
    },
    zh: {
      title: "飞织一脚蹬步行鞋源头厂｜50双贴牌·25双17kg箱｜贝强",
      description:
        "泉州源头厂直供免系带飞织步行鞋（BQ002/BQ-9002/BQ-WK01/BQ037）：2双1–5天发样、50双加Logo贴牌（$0底模费）、25双17kg FBA省泡箱规。",
    },
  },
  "breathable-lace-up": {
    en: {
      title: "Breathable Knit Lace-Up Shoe OEM · 50-Pair MOQ | Beiqiang",
      description:
        "Quanzhou direct OEM for breathable flyknit lace-up walkers & EU 38–47 dress oxfords (BQ-OX01, BQ031). 2-pair sample (1–5d), 50-pair logo OEM, 300-pair custom colors.",
    },
    zh: {
      title: "透气飞织系带鞋与商务牛津OEM｜50双贴牌·300双换色｜贝强",
      description:
        "泉州自有产线直供透气飞织系带鞋及EU 38–47商务飞织牛津（BQ-OX01/BQ031/BQ009）：2双试样、50双加Logo、300双免底模换色。",
    },
  },
  "extended-size-shoes": {
    en: {
      title: "Big Size Men's Shoe Factory (EU 46–48) · 50-Pr | Beiqiang",
      description:
        "Quanzhou direct factory for extended big-size casual & wide-toe shoes up to EU 47–48 (BQ031, BQ-OX01, BQ-LQ069). Verified cm insole sizing, 2-pair trial, 50-pair OEM.",
    },
    zh: {
      title: "大码男鞋源头工厂（EU 46–48）｜50双加Logo贴牌｜贝强",
      description:
        "专注欧美大码蓝海（EU 46–48）：实测cm鞋垫内长管控，支持2双试样（1–5天发）、50双轻定制贴牌与25双17kg FBA省泡外箱直发货代仓。",
    },
  },
  "fleece-lined-shoes": {
    en: {
      title: "Fleece-Lined Winter Knit Shoe Factory · 50-Pair | Beiqiang",
      description:
        "Quanzhou direct factory for fleece-lined knit slip-ons (BQ048, BQ037, BQ053) & 6E wide winter boots (BQ-LQ069). 2-pair sample (1–5d), 50-pair logo OEM, 24h FOB quote.",
    },
    zh: {
      title: "秋冬加绒飞织鞋与6E宽头冬靴厂｜50双贴牌快反｜贝强",
      description:
        "泉州源头直供加绒飞织一脚蹬（BQ048/BQ038）与6E加宽厚绒冬靴（BQ-LQ069，至EU 48）：2双快反试样、50双加Logo贴牌、24小时书面报价。",
    },
  },
};

export function collectionSeoMetadata(
  slug: string,
  locale: LegacyLocale,
  fallbackTitle: string,
  fallbackDescription: string,
): { title: string; description: string } {
  const hit = collectionOverrides[slug]?.[locale];
  if (hit) return hit;
  if (locale === "zh") {
    return {
      title: `${fallbackTitle}｜50双贴牌·泉州鞋厂｜贝强鞋业`,
      description: `${fallbackDescription} 支持2双现货试样（1–5天发）、50–100双加Logo贴牌及25双17kg省泡胶袋装箱。`,
    };
  }
  const suffix = " · 50-Pair OEM | Beiqiang";
  return {
    title: `${trimAtWord(fallbackTitle, 63 - suffix.length)}${suffix}`,
    description: trimAtWord(
      `${fallbackDescription} Quanzhou direct factory (est. 2015): 2-pair trial (1–5d), 50-pair logo OEM, 25-pair 17kg OPP cartons.`,
      158,
    ),
  };
}

const solutionOverrides: Record<string, Record<LegacyLocale, { title: string; description: string }>> = {
  "amazon-fba-shopify-shoe-supplier": {
    en: {
      title: "Amazon FBA Shoe Supplier | 50-Pair MOQ, FNSKU & 17kg Carton",
      description:
        "Quanzhou direct factory for Amazon FBA & Shopify wide-toe flyknit shoes ($8–$15 FOB): 50-pair logo MOQ (12–18d), $0 sole mold, FNSKU polybags & 25-pair 17kg (<50 lb) carton.",
    },
    zh: {
      title: "亚马逊FBA与Shopify宽脚鞋工厂｜50双贴牌·FNSKU·17kg箱｜贝强",
      description:
        "专供欧美宽脚舒适鞋亚马逊FBA（$35+精品）与独立站卖家：2双试样、50双加Logo（$0底模费、12–18天大货）、FNSKU贴标+25双17kg省泡胶袋箱规（低于50 lb限重）。",
    },
  },
  "wide-toe-box-shoes-wholesale": {
    en: {
      title: "Wide Toe Box Shoes Wholesale · $9 FOB · 50-Pair | Beiqiang",
      description:
        "Factory-direct wide toe box flyknit slip-ons (BQ002, BQ001) & EU 38–47 lace-ups (BQ031). 2-pair sample in 1–5d, 50-pair custom logo OEM, 25-pair 17kg OPP FBA cartons.",
    },
    zh: {
      title: "宽鞋头步行鞋源头批发｜$9起FOB·50双加Logo｜贝强鞋厂",
      description:
        "泉州自有产线直供真宽鞋头飞织套脚鞋（BQ002/BQ001）与大码系带款（BQ031）：2双1–5天发样、50双贴牌、25双17kg省泡胶袋装。",
    },
  },
  "big-size-eu-48-mens-shoes-factory": {
    en: {
      title: "Big Size Men's Shoes Factory (Up to EU 48) · OEM | Beiqiang",
      description:
        "Direct Quanzhou manufacturer for big-size men's walking & wide comfort shoes up to EU 48. Measured cm insole sizing, 2-pair sample (1–5d), 50-pair logo OEM, 24h quote.",
    },
    zh: {
      title: "EU 48大码男鞋源头工厂｜2双试样·50双贴牌OEM｜贝强",
      description:
        "欧美大码男鞋源头工厂（覆盖至EU 48）：支持2双试样实测内长（cm）、50–100双加Logo贴牌、25双17kg省泡箱规直发指定货代仓。",
    },
  },
  "6e-wide-winter-boots-oem": {
    en: {
      title: "6E Wide Winter Boots OEM · Plush Lined · 50-Pair | Beiqiang",
      description:
        "Source 6E extra-wide plush-lined winter boots (BQ-LQ069, EU 39–48) & wide winter walkers direct from Quanzhou. 2-pair sample (1–5d), 50-pair logo OEM, 24h FOB quote.",
    },
    zh: {
      title: "6E加宽厚绒冬靴OEM工厂｜EU 39–48·50双贴牌｜贝强",
      description:
        "欧美冬季宽脚保暖刚需：6E前掌加宽厚绒冬靴BQ-LQ069（EU 39–48）及低帮加绒宽头款，支持2双试样与50–100双轻定制贴牌。",
    },
  },
  "breathable-knit-walking-shoes-oem": {
    en: {
      title: "Flyknit Walking Shoes OEM · $0 Sole Mold · 50 Pr | Beiqiang",
      description:
        "Quanzhou direct flyknit EVA shoe OEM (est. 2015): wide-toe slip-ons, knit dress oxfords (BQ-OX01) & work slip-ons (BQ-WK01). 50-pair logo MOQ, 300-pair custom color.",
    },
    zh: {
      title: "飞织步行鞋泉州OEM源头厂｜50双加Logo·$0底模费｜贝强",
      description:
        "泉州自有产线（EU 35–47）：宽头飞织（BQ002）、商务飞织牛津（BQ-OX01）、防泼水工作鞋（BQ-WK01），50双加Logo、300双公模免底模换色。",
    },
  },
  "mens-knit-dress-oxford-shoes-wholesale": {
    en: {
      title: "Men's Knit Dress Oxford Wholesale | 50-Pair Logo OEM | Beiqiang",
      description:
        "Men's knit dress oxford wholesale (BQ-OX01, EU 38–47, $8.60–$9.90 FOB ref.). Blank logo patches, 50-pair OEM (12–18d), $0 sole mold, 20-pair <25 in FBA & 25-pair 17kg cartons.",
    },
    zh: {
      title: "男士商务飞织牛津鞋源头批发｜50双加Logo·EU 38–47｜贝强",
      description:
        "泉州本厂男士透气商务飞织牛津鞋批发与OEM（BQ-OX01，EU 38–47，FOB参考$8.60–$9.90）：空白超纤标位，50双贴牌（12–18天）、$0底模费，支持20双严卡25寸FBA箱。",
    },
  },
  "water-repellent-standing-work-shoes-oem": {
    en: {
      title: "Water-Repellent Standing Work Shoes OEM | 50-Pair MOQ | Beiqiang",
      description:
        "Splash-resistant knit work slip-ons (BQ-WK01, EU 36–45, $9.20–$10.50 FOB) for clinics & hospitality. 50-pair logo OEM, honest non-PPE scope & 20-pair <25 in FBA box.",
    },
    zh: {
      title: "防泼水久站工作飞织一脚蹬OEM｜50双贴牌·诊所餐饮｜贝强",
      description:
        "泉州源头防泼水密织久站工作一脚蹬OEM（BQ-WK01，EU 36–45，FOB参考$9.20–$10.50）：适配诊所、酒店餐饮与零售久站，透明区分日常防泼水与浸水/钢头劳保边界。",
    },
  },
  "wholesale-walking-shoes": {
    en: {
      title: "Wholesale Walking Shoes Direct · 2-Pair Trial | Beiqiang",
      description:
        "Quanzhou direct wholesale walking & flyknit shoes ($8–$15 FOB ref.). Start with 2 mixed pairs (1–5d) and cut freight nearly in half with 25-pair 17kg OPP cartons.",
    },
    zh: {
      title: "休闲步行鞋泉州源头批发｜2双混码试样·$8-$15 FOB｜贝强",
      description:
        "2015年泉州源头鞋厂直供飞织与轻质EVA步行鞋（FOB参考$8–$15）：2双起混色混码试样（1–5天发），25双17kg省泡胶袋箱规大幅压低头程运费。",
    },
  },
  "private-label-walking-shoes": {
    en: {
      title: "Private Label Shoes Factory · 50-Pair Logo MOQ | Beiqiang",
      description:
        "Launch private-label flyknit & wide-toe shoes from 50–100 pairs/style ($30–$50 logo setup, 12–18d bulk, $0 sole mold fee). 25-pair 17kg FBA cartons from Quanzhou.",
    },
    zh: {
      title: "自有品牌鞋类贴牌工厂｜50双加Logo·12-18天交货｜贝强",
      description:
        "泉州源头厂公模零开模费贴牌：50–100双/款加鞋垫/织唛/热转印Logo（5–7天打样、12–18天大货），300双/色换色，25双17kg省泡箱规。",
    },
  },
  "oem-knit-shoes": {
    en: {
      title: "Custom Knit Shoes OEM · 300-Pair Color · $0 Mold | Beiqiang",
      description:
        "Develop custom flyknit patterns & Pantone colorways from 300 pairs/color on open-mold EVA soles ($0 sole tooling, 7–12d sample, 20–30d bulk). NDA supported.",
    },
    zh: {
      title: "飞织鞋来样定制与OEM开发｜300双换色·$0底模费｜贝强",
      description:
        "沿用成熟公模EVA大底定制潘通配色与飞织纹路（300双/色，7–12天打样、20–30天大货，免数千美元底模费），支持签署NDA与深度开模评估。",
    },
  },
};

export function solutionSeoMetadata(
  slug: string,
  locale: LegacyLocale,
  fallbackTitle: string,
  fallbackDescription: string,
): { title: string; description: string } {
  const hit = solutionOverrides[slug]?.[locale];
  if (hit) return hit;
  return {
    title: locale === "zh" ? `${fallbackTitle} | 贝强鞋业` : `${trimAtWord(fallbackTitle, 48)} | Beiqiang`,
    description: fallbackDescription,
  };
}
