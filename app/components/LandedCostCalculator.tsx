"use client";

import { useState } from "react";
import { localizedPath, type PublicLocale } from "../lib/public-locales";
import {
  EMPTY_QUOTE_REQUEST_DRAFT,
  readQuoteRequestDraft,
  saveQuoteRequestDraft,
} from "../lib/quote-request-draft";
import { trackEvent } from "../lib/tracking";

export type CalcStyleId = "flyknit" | "widetoe" | "work";
export type CalcQty = 50 | 100 | 250 | 500 | 1000;
export type CalcBrandingId = "blank" | "logo" | "color";
export type CalcPackingId = "fba20" | "opp" | "box";

type StyleOption = {
  id: CalcStyleId;
  minFob: number;
  maxFob: number;
  codes: string;
};

const STYLE_OPTIONS: readonly StyleOption[] = [
  { id: "flyknit", minFob: 8.5, maxFob: 10.0, codes: "BQ001 · BQ053" },
  { id: "widetoe", minFob: 9.0, maxFob: 10.5, codes: "BQ002 · BQ-OX01 · BQ-9002" },
  { id: "work", minFob: 9.5, maxFob: 11.5, codes: "BQ-WK01 · BQ031 · BQ008" },
];

const QTY_OPTIONS: readonly CalcQty[] = [50, 100, 250, 500, 1000];

const QTY_PRICE_WEIGHT: Record<CalcQty, number> = {
  50: 1.0,
  100: 0.75,
  250: 0.5,
  500: 0.25,
  1000: 0.0,
};

const BRANDING_CONFIG: Record<
  CalcBrandingId,
  { setupUsd: number; minQtyRecommended: number }
> = {
  blank: { setupUsd: 0, minQtyRecommended: 50 },
  logo: { setupUsd: 40, minQtyRecommended: 50 },
  color: { setupUsd: 65, minQtyRecommended: 300 },
};

const PACKING_CONFIG: Record<
  CalcPackingId,
  { pairsPerCarton: number; kgPerCarton: number; cbmPerCarton: number; dims: string }
> = {
  fba20: {
    pairsPerCarton: 20,
    kgPerCarton: 12.5,
    cbmPerCarton: 0.099,
    dims: "62×42×38 cm",
  },
  opp: {
    pairsPerCarton: 25,
    kgPerCarton: 17,
    cbmPerCarton: 0.1364,
    dims: "69×59×33.5 cm",
  },
  box: {
    pairsPerCarton: 12,
    kgPerCarton: 11,
    cbmPerCarton: 0.1014,
    dims: "64×44×36 cm",
  },
};

type CalcCopy = {
  eyebrow: string;
  heading: string;
  lead: string;
  stepStyle: string;
  stepQty: string;
  stepBranding: string;
  stepPacking: string;
  stepRetail: string;
  pairsUnit: string;
  styles: Record<CalcStyleId, { title: string; band: string }>;
  brandings: Record<CalcBrandingId, { title: string; sub: string; leadTime: string }>;
  colorMoqNote: string;
  colorMoqJump: string;
  packings: Record<CalcPackingId, { title: string; detail: string; tag: string }>;
  retailHint: string;
  resultHeading: string;
  totalExFactoryLabel: string;
  unitEffectiveLabel: (fob: string, setup: string) => string;
  fobScopeNote: string;
  cartonHeading: string;
  cartonsLabel: string;
  cbmLabel: string;
  weightLabel: string;
  fbaBadge: Record<CalcPackingId, string>;
  volSavingsActive: (pct: number, savedCbm: string, boxCtns: number) => string;
  volSavingsNudge: (pct: number, savedCbm: string) => string;
  switchFba20Btn: string;
  marginHeading: string;
  marginPerPairLabel: string;
  marginOrderLabel: string;
  marginDisclaimer: string;
  leadTimeLabel: string;
  ctaLabel: string;
  ctaSub: string;
};

const COPY: Record<PublicLocale, CalcCopy> = {
  en: {
    eyebrow: "INTERACTIVE B2B COST & FBA CARTON CALCULATOR",
    heading: "Estimate Ex-Factory Cost, FBA Cartons & Margin Headroom in 10 Seconds.",
    lead: "Run real Quanzhou factory numbers before emailing — compare strict 20-pair <25 in Amazon FBA OPP cartons, 25-pair ocean/3PL OPP cartons, and 12-pair boxed cartons alongside open-mold logo setup and unit economics.",
    stepStyle: "1. Base Open-Mold Style Tier ($0 Sole Tooling)",
    stepQty: "2. Order Quantity",
    stepBranding: "3. Private-Label Branding",
    stepPacking: "4. Export Carton Packing",
    stepRetail: "5. Target Retail Price (USD / pair)",
    pairsUnit: "pairs",
    styles: {
      flyknit: { title: "Lightweight Flyknit Slip-On", band: "~$8.50–$10.00 FOB" },
      widetoe: { title: "Wide-Toe & Knit Oxford", band: "~$9.00–$10.50 FOB" },
      work: { title: "Cushioned Sport & Work Slip-On", band: "~$9.50–$11.50 FOB" },
    },
    brandings: {
      blank: { title: "Blank Ready-Stock", sub: "$0 setup", leadTime: "1–5d sample · fast restock" },
      logo: { title: "Custom Logo Insole / Tongue", sub: "$40 avg setup ($30–$50)", leadTime: "5–7d sample · 12–18d bulk" },
      color: { title: "Custom Colorway 300+", sub: "$65 avg setup · $0 sole mold", leadTime: "7–12d sample · 20–30d bulk" },
    },
    colorMoqNote: "Custom upper colorways start at 300 pairs/colour ($0 sole tooling). Select 500+ pairs below or note 300 pairs in your quote brief.",
    colorMoqJump: "Set 500 pairs",
    packings: {
      fba20: {
        title: "20-Pair Strict FBA OPP Carton",
        detail: "62×42×38 cm (24.4\") · ~12.5 kg / 27.6 lb · 0.099 CBM",
        tag: "FBA Standard (<50 lb & <25 in)",
      },
      opp: {
        title: "25-Pair OPP Polybag Carton",
        detail: "69×59×33.5 cm (27.2\") · ~17 kg · 0.1364 CBM",
        tag: "3PL / Sea · <50 lb Cap",
      },
      box: {
        title: "12-Pair Neutral Box Carton",
        detail: "64×44×36 cm (25.2\") · ~11 kg · 0.1014 CBM",
        tag: "Retail Shoe Box",
      },
    },
    retailHint: "Slide or enter your DTC / Amazon retail price ($45–$99)",
    resultHeading: "Transparent Ex-Factory & Carton Breakdown",
    totalExFactoryLabel: "Est. Ex-Factory FOB + Setup Total",
    unitEffectiveLabel: (fob, setup) => `Indicative ${fob}/pr FOB + ${setup} setup`,
    fobScopeNote: "Excludes international freight & duties. Direct delivery to your designated China forwarder warehouse, or air/sea freight quoted once destination & quantity are confirmed.",
    cartonHeading: "Export Carton & FBA Freight Spec",
    cartonsLabel: "Master Cartons",
    cbmLabel: "Total Volume",
    weightLabel: "Est. Gross Weight",
    fbaBadge: {
      fba20: "FBA Standard Box PASS (<50 lb & <25 in!)",
      opp: "Weight <50 lb PASS (3PL / Sea / Oversize-check 27.2\")",
      box: "Weight <50 lb PASS (Retail Box · 25.2\" side)",
    },
    volSavingsActive: (pct, savedCbm, boxCtns) =>
      `Saves ${pct}% carton CBM vs. 12-pair boxed (${savedCbm} CBM & ${boxCtns} boxed cartons avoided)`,
    volSavingsNudge: (pct, savedCbm) =>
      `20-pair strict FBA OPP cuts carton volume by ${pct}% (${savedCbm} CBM saved) and passes <25 in box limits.`,
    switchFba20Btn: "Switch to 20-Pair Strict FBA",
    marginHeading: "Ex-Factory Product Margin Headroom",
    marginPerPairLabel: "Per-Pair Headroom",
    marginOrderLabel: "Order Margin Headroom",
    marginDisclaimer: "Ex-factory product margin before international freight, import duties, Amazon FBA/3PL fees, returns & ads.",
    leadTimeLabel: "Est. Production Schedule",
    ctaLabel: "Send This Exact Spec to Quanzhou Factory →",
    ctaSub: "Pre-fills your exact quantity, carton spec & FOB estimate into our 30-second quote form.",
  },
  zh: {
    eyebrow: "B2B 到岸成本与 FBA 装箱互动计算器",
    heading: "10 秒透明核算：出厂 FOB、FBA 严苛箱规与毛利空间",
    lead: "发询盘前自己先把账算清——一键对比 20 双严卡 <25 英寸 FBA 标准箱、25 双海运/3PL 省泡胶袋箱与 12 双盒装的箱数、CBM 体积与毛重，实时测算轻定制贴牌出厂总价与毛利空间。",
    stepStyle: "1. 选择本厂公模鞋型档位（$0 底模费）",
    stepQty: "2. 采购数量",
    stepBranding: "3. 贴牌与定制方式",
    stepPacking: "4. 出口外箱装箱方式",
    stepRetail: "5. 目标海外零售价（USD / 双）",
    pairsUnit: "双",
    styles: {
      flyknit: { title: "轻质飞织一脚蹬", band: "约 $8.50–$10.00 FOB" },
      widetoe: { title: "宽鞋头 / 商务飞织牛津", band: "约 $9.00–$10.50 FOB" },
      work: { title: "缓震运动 / 防泼水工作鞋", band: "约 $9.50–$11.50 FOB" },
    },
    brandings: {
      blank: { title: "现货无标 / 素面出货", sub: "$0 版费", leadTime: "现款试样 1–5 天 · 快速补货" },
      logo: { title: "轻定制加 Logo（鞋垫/鞋舌）", sub: "$40 均价版费（$30–$50）", leadTime: "打样 5–7 天 · 大货 12–18 天" },
      color: { title: "现款换色 300+ 双", sub: "$65 均价打样 · $0 底模费", leadTime: "打样 7–12 天 · 大货 20–30 天" },
    },
    colorMoqNote: "现款换色起订量为 300 双/色（免底模费）。建议切换至 500+ 双测算，或在询价备注中写明 300 双需求。",
    colorMoqJump: "切换为 500 双",
    packings: {
      fba20: {
        title: "20 双/箱 严卡 FBA 胶袋箱",
        detail: "62×42×38 cm（24.4 寸）· 约 12.5 kg / 27.6 lb · 0.099 CBM",
        tag: "FBA 标准箱（<50 lb 且 <25 英寸）",
      },
      opp: {
        title: "25 双/箱 OPP 胶袋装",
        detail: "69×59×33.5 cm（27.2 寸）· 约 17 kg · 0.1364 CBM",
        tag: "海运 / 3PL · 限重 <50 lb",
      },
      box: {
        title: "12 双/箱 中性鞋盒装",
        detail: "64×44×36 cm（25.2 寸）· 约 11 kg · 0.1014 CBM",
        tag: "独立零售盒",
      },
    },
    retailHint: "拖动或输入目标独立站 / 亚马逊售价（$45–$99）",
    resultHeading: "出厂成本、装箱体积与毛利空间实时结果",
    totalExFactoryLabel: "预估出厂 FOB + 定制版费合计",
    unitEffectiveLabel: (fob, setup) => `参考单价 ${fob}/双 FOB + ${setup} 版费/打样`,
    fobScopeNote: "不含国际头程运费与目的国关税。支持送中国境内任意指定货代仓，或按买家目的地与数量核实国际空海运方案。",
    cartonHeading: "出口外箱与 FBA 头程参数",
    cartonsLabel: "外箱数量",
    cbmLabel: "总体积",
    weightLabel: "预估总毛重",
    fbaBadge: {
      fba20: "FBA 标准箱双项通过（<50 lb 且单边 <25 英寸！）",
      opp: "重量 <50 lb 通过（适合 3PL/海运 · 最长边 27.2\" 需核超长）",
      box: "重量 <50 lb 通过（零售盒 · 最长边 25.2\"）",
    },
    volSavingsActive: (pct, savedCbm, boxCtns) =>
      `相比 12 双盒装节省 ${pct}% 外箱体积（少占 ${savedCbm} CBM，省去 ${boxCtns} 个盒装外箱）`,
    volSavingsNudge: (pct, savedCbm) =>
      `改用 20 双严卡 FBA 胶袋箱可省 ${pct}% 体积（少占 ${savedCbm} CBM）且同时满足 <25 英寸红线。`,
    switchFba20Btn: "一键切换 20 双 FBA 标准箱",
    marginHeading: "出厂产品毛利空间参考",
    marginPerPairLabel: "单双出厂毛利空间",
    marginOrderLabel: "整单出厂毛利空间",
    marginDisclaimer: "注：仅为出厂产品毛利空间（未扣除国际头程运费、关税、FBA/海外仓尾程费、退货与广告）。",
    leadTimeLabel: "参考生产周期",
    ctaLabel: "将此配置一键发送给泉州工厂核价 →",
    ctaSub: "自动带入以上双数、箱规、定制方式与参考价至 30 秒询价单，24 小时内厂方直复。",
  },
  de: {
    eyebrow: "INTERAKTIVER FOB- & FBA-KARTONRECHNER",
    heading: "FOB-Budget, FBA-Kartons & Produktmarge in 10 Sekunden berechnen.",
    lead: "Kalkulieren Sie ab Werk Quanzhou: vergleichen Sie den strengen 20-Paar-FBA-Karton (<25 in), den 25-Paar-OPP-Karton und 12-Paar-Schuhkartons inkl. Logo-Setup und Ziel-VK.",
    stepStyle: "1. Offene EVA-Sohlenklasse ($0 Sohlenwerkzeug)",
    stepQty: "2. Bestellmenge",
    stepBranding: "3. Eigenmarken-Branding",
    stepPacking: "4. Export-Umkarton",
    stepRetail: "5. Ziel-Verkaufspreis (USD / Paar)",
    pairsUnit: "Paar",
    styles: {
      flyknit: { title: "Leichter Flyknit-Slipper", band: "~$8,50–$10,00 FOB" },
      widetoe: { title: "Breite Zehenbox & Knit-Oxford", band: "~$9,00–$10,50 FOB" },
      work: { title: "Gedämpfter Sport- & Arbeitsschuh", band: "~$9,50–$11,50 FOB" },
    },
    brandings: {
      blank: { title: "Neutral ab Lager", sub: "$0 Setup", leadTime: "1–5 T. Muster" },
      logo: { title: "Eigenes Logo (Einlage/Zunge)", sub: "$40 Ø Setup ($30–$50)", leadTime: "5–7 T. Muster · 12–18 T. Serie" },
      color: { title: "Eigene Farbe ab 300+", sub: "$65 Ø Setup · $0 Sohlenform", leadTime: "7–12 T. Muster · 20–30 T. Serie" },
    },
    colorMoqNote: "Eigene Farbstellungen starten ab 300 Paar/Farbe ($0 Sohlenform). Wählen Sie 500+ Paar oder vermerken Sie 300 Paar in der Anfrage.",
    colorMoqJump: "Auf 500 Paar",
    packings: {
      fba20: {
        title: "20-Paar-FBA-Standard-OPP-Karton",
        detail: "62×42×38 cm (24,4\") · ~12,5 kg / 27,6 lb · 0,099 CBM",
        tag: "FBA Standard (<50 lb & <25 in)",
      },
      opp: {
        title: "25-Paar-OPP-Polybeutel-Karton",
        detail: "69×59×33,5 cm (27,2\") · ~17 kg · 0,1364 CBM",
        tag: "3PL / See · <50 lb Limit",
      },
      box: {
        title: "12-Paar-Schuhkarton-Umkarton",
        detail: "64×44×36 cm (25,2\") · ~11 kg · 0,1014 CBM",
        tag: "Einzelkarton",
      },
    },
    retailHint: "Ziel-VK im DTC-Shop oder bei Amazon ($45–$99)",
    resultHeading: "Ab-Werk-Budget & Kartonübersicht",
    totalExFactoryLabel: "Geschätzte Summe FOB + Setup",
    unitEffectiveLabel: (fob, setup) => `Richtwert ${fob}/Paar FOB + ${setup} Setup`,
    fobScopeNote: "Ohne internationale Fracht & Zölle. Lieferung an Ihr benanntes Speditionslager in China oder Frachtangebot je Zielort und Menge.",
    cartonHeading: "Exportkarton & FBA-Volumen",
    cartonsLabel: "Umkartons",
    cbmLabel: "Gesamtvolumen",
    weightLabel: "Gesch. Bruttogewicht",
    fbaBadge: {
      fba20: "FBA Standard Box PASS (<50 lb & <25 in!)",
      opp: "Gewicht <50 lb OK (3PL / See · 27,2\" Seite prüfen)",
      box: "Gewicht <50 lb OK (Schuhkarton · 25,2\" Seite)",
    },
    volSavingsActive: (pct, savedCbm, boxCtns) =>
      `Spart ${pct}% Kartonvolumen ggü. 12-Paar-Box (${savedCbm} CBM & ${boxCtns} Box-Kartons vermieden)`,
    volSavingsNudge: (pct, savedCbm) =>
      `20-Paar-FBA-OPP spart ${pct}% Volumen (${savedCbm} CBM weniger) und bleibt unter <25 in.`,
    switchFba20Btn: "Zu 20-Paar-FBA-OPP wechseln",
    marginHeading: "Ab-Werk-Produktmarge (Richtwert)",
    marginPerPairLabel: "Spielraum pro Paar",
    marginOrderLabel: "Spielraum gesamt",
    marginDisclaimer: "Produktmarge ab Werk vor internationaler Fracht, Zöllen, FBA-/3PL-Gebühren & Werbung.",
    leadTimeLabel: "Richt-Lieferzeit",
    ctaLabel: "Exakte Spezifikation ans Werk Quanzhou senden →",
    ctaSub: "Übernimmt Menge, Karton-Spezifikation und Richtpreis direkt ins Anfrageformular.",
  },
  fr: {
    eyebrow: "CALCULATEUR FOB & COLISAGE FBA",
    heading: "Estimez votre budget sortie usine, vos cartons FBA et votre marge en 10 s.",
    lead: "Comparez le carton strict FBA 20 paires (<25 in), le carton 25 paires en sachet OPP et le carton de 12 boîtes avec vos frais logo et votre marge produit.",
    stepStyle: "1. Gamme sur semelle EVA ouverte ($0 moule)",
    stepQty: "2. Quantité",
    stepBranding: "3. Personnalisation",
    stepPacking: "4. Colisage export",
    stepRetail: "5. Prix public cible (USD / paire)",
    pairsUnit: "paires",
    styles: {
      flyknit: { title: "Slip-on Flyknit léger", band: "~$8,50–$10,00 FOB" },
      widetoe: { title: "Bout large & Derby maille", band: "~$9,00–$10,50 FOB" },
      work: { title: "Sport amorti & Travail", band: "~$9,50–$11,50 FOB" },
    },
    brandings: {
      blank: { title: "Stock neutre", sub: "$0 frais", leadTime: "Échantillon 1–5 j" },
      logo: { title: "Logo semelle / languette", sub: "$40 moy. ($30–$50)", leadTime: "Échantillon 5–7 j · Série 12–18 j" },
      color: { title: "Coloris sur mesure 300+", sub: "$65 moy. · $0 moule semelle", leadTime: "Échantillon 7–12 j · Série 20–30 j" },
    },
    colorMoqNote: "Les coloris sur mesure démarrent à 300 paires/coloris ($0 moule semelle). Passez à 500+ paires ou indiquez 300 paires dans votre demande.",
    colorMoqJump: "Passer à 500 paires",
    packings: {
      fba20: {
        title: "Carton FBA strict 20 paires OPP",
        detail: "62×42×38 cm (24,4\") · ~12,5 kg / 27,6 lb · 0,099 CBM",
        tag: "FBA Standard (<50 lb & <25 in)",
      },
      opp: {
        title: "Carton 25 paires sachet OPP",
        detail: "69×59×33,5 cm (27,2\") · ~17 kg · 0,1364 CBM",
        tag: "3PL / Mer · <50 lb",
      },
      box: {
        title: "Carton 12 paires en boîte",
        detail: "64×44×36 cm (25,2\") · ~11 kg · 0,1014 CBM",
        tag: "Boîte neutre",
      },
    },
    retailHint: "Prix public cible DTC / Amazon ($45–$99)",
    resultHeading: "Détail sortie usine & colisage export",
    totalExFactoryLabel: "Total estimé FOB + frais initiaux",
    unitEffectiveLabel: (fob, setup) => `Indicatif ${fob}/paire FOB + ${setup} frais`,
    fobScopeNote: "Hors fret international et droits de douane. Livraison à l’entrepôt de votre transitaire en Chine ou devis fret selon destination et volume.",
    cartonHeading: "Colisage export & FBA",
    cartonsLabel: "Cartons máster",
    cbmLabel: "Volume total",
    weightLabel: "Poids brut est.",
    fbaBadge: {
      fba20: "FBA Standard Box PASS (<50 lb & <25 in!)",
      opp: "Poids <50 lb OK (3PL / Mer · côté 27,2\" à vérifier)",
      box: "Poids <50 lb OK (Boîte détail · côté 25,2\")",
    },
    volSavingsActive: (pct, savedCbm, boxCtns) =>
      `Économise ${pct}% de volume face aux boîtes (${savedCbm} CBM & ${boxCtns} cartons boîte évités)`,
    volSavingsNudge: (pct, savedCbm) =>
      `Le carton FBA 20 paires OPP réduit le volume de ${pct}% (${savedCbm} CBM gagnés) sous <25 in.`,
    switchFba20Btn: "Passer en FBA 20 paires",
    marginHeading: "Marge produit sortie usine",
    marginPerPairLabel: "Marge / paire",
    marginOrderLabel: "Marge sur la commande",
    marginDisclaimer: "Marge produit sortie usine avant fret international, douanes, frais FBA/3PL et publicité.",
    leadTimeLabel: "Délai indicatif",
    ctaLabel: "Envoyer cette config à notre usine de Quanzhou →",
    ctaSub: "Pré-remplit automatiquement vos quantités, colisage et estimation FOB dans le formulaire.",
  },
  es: {
    eyebrow: "CALCULADORA INTERACTIVA FOB Y CAJAS FBA",
    heading: "Calcule coste de fábrica, cajas FBA y margen en 10 segundos.",
    lead: "Compare la caja estricta FBA de 20 pares (<25 in), la caja de 25 pares en bolsa OPP y 12 pares en caja individual con costes de logotipo y margen objetivo.",
    stepStyle: "1. Gama sobre suela EVA abierta ($0 molde)",
    stepQty: "2. Cantidad del pedido",
    stepBranding: "3. Personalización de marca",
    stepPacking: "4. Embalaje de exportación",
    stepRetail: "5. Precio de venta objetivo (USD / par)",
    pairsUnit: "pares",
    styles: {
      flyknit: { title: "Slip-on Flyknit ligero", band: "~$8,50–$10,00 FOB" },
      widetoe: { title: "Puntera amplia y Oxford Knit", band: "~$9,00–$10,50 FOB" },
      work: { title: "Deportivo amortiguado / Trabajo", band: "~$9,50–$11,50 FOB" },
    },
    brandings: {
      blank: { title: "Stock sin marca", sub: "$0 preparación", leadTime: "Muestra 1–5 d" },
      logo: { title: "Logo en plantilla / lengüeta", sub: "$40 prom. ($30–$50)", leadTime: "Muestra 5–7 d · Serie 12–18 d" },
      color: { title: "Color propio 300+", sub: "$65 prom. · $0 molde suela", leadTime: "Muestra 7–12 d · Serie 20–30 d" },
    },
    colorMoqNote: "Los colores personalizados empiezan en 300 pares/color ($0 molde de suela). Elija 500+ pares o indique 300 pares en su solicitud.",
    colorMoqJump: "Cambiar a 500 pares",
    packings: {
      fba20: {
        title: "Caja FBA estricta 20 pares OPP",
        detail: "62×42×38 cm (24,4\") · ~12,5 kg / 27,6 lb · 0,099 CBM",
        tag: "FBA Estándar (<50 lb y <25 in)",
      },
      opp: {
        title: "Caja 25 pares en bolsa OPP",
        detail: "69×59×33,5 cm (27,2\") · ~17 kg · 0,1364 CBM",
        tag: "3PL / Mar · <50 lb",
      },
      box: {
        title: "Caja 12 pares con caja neutra",
        detail: "64×44×36 cm (25,2\") · ~11 kg · 0,1014 CBM",
        tag: "Caja individual",
      },
    },
    retailHint: "Precio objetivo en DTC / Amazon ($45–$99)",
    resultHeading: "Desglose transparente de fábrica y cajas",
    totalExFactoryLabel: "Total estimado FOB + preparación",
    unitEffectiveLabel: (fob, setup) => `Orientativo ${fob}/par FOB + ${setup} preparación`,
    fobScopeNote: "Excluye flete internacional y aranceles. Entrega en el almacén de su transitario en China o flete cotizado según destino y volumen.",
    cartonHeading: "Embalaje export y peso FBA",
    cartonsLabel: "Cajas máster",
    cbmLabel: "Volumen total",
    weightLabel: "Peso bruto est.",
    fbaBadge: {
      fba20: "FBA Standard Box PASS (<50 lb & <25 in!)",
      opp: "Peso <50 lb OK (3PL / Mar · revisar lado 27,2\")",
      box: "Peso <50 lb OK (Caja individual · lado 25,2\")",
    },
    volSavingsActive: (pct, savedCbm, boxCtns) =>
      `Ahorra ${pct}% de CBM frente a 12 pares en caja (${savedCbm} CBM y ${boxCtns} cajas evitadas)`,
    volSavingsNudge: (pct, savedCbm) =>
      `20 pares FBA OPP reduce el volumen un ${pct}% (${savedCbm} CBM menos) y cumple <25 in.`,
    switchFba20Btn: "Cambiar a 20 pares FBA",
    marginHeading: "Margen bruto de producto en fábrica",
    marginPerPairLabel: "Margen por par",
    marginOrderLabel: "Margen total del pedido",
    marginDisclaimer: "Margen de producto en fábrica antes de flete internacional, aranceles, tarifas FBA/3PL y publicidad.",
    leadTimeLabel: "Plazo orientativo",
    ctaLabel: "Enviar esta configuración exacta a Quanzhou →",
    ctaSub: "Rellena automáticamente cantidad, cajas y referencia FOB en nuestro formulario.",
  },
};

function fmtUsd(amount: number, decimals = 2): string {
  return `$${amount.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;
}

export default function LandedCostCalculator({
  locale = "en",
  defaultStyle = "widetoe",
  defaultQty = 100,
  defaultBranding = "logo",
  defaultPacking = "fba20",
  defaultProgram,
  sourceContext = "calculator",
  id = "landed-cost-calculator",
}: {
  locale?: PublicLocale;
  defaultStyle?: CalcStyleId;
  defaultQty?: CalcQty;
  defaultBranding?: CalcBrandingId;
  defaultPacking?: CalcPackingId;
  defaultProgram?: string;
  sourceContext?: string;
  id?: string;
}) {
  const c = COPY[locale];
  const [styleId, setStyleId] = useState<CalcStyleId>(defaultStyle);
  const [qty, setQty] = useState<CalcQty>(defaultQty);
  const [branding, setBranding] = useState<CalcBrandingId>(defaultBranding);
  const [packing, setPacking] = useState<CalcPackingId>(defaultPacking);
  const [retailPrice, setRetailPrice] = useState<number>(65);

  const style = STYLE_OPTIONS.find(s => s.id === styleId) ?? STYLE_OPTIONS[1];
  const weight = QTY_PRICE_WEIGHT[qty];
  const unitFob = Number((style.minFob + (style.maxFob - style.minFob) * weight).toFixed(2));
  const setupUsd = BRANDING_CONFIG[branding].setupUsd;
  const productSubtotal = unitFob * qty;
  const totalExFactory = productSubtotal + setupUsd;
  const effectiveUnitCost = totalExFactory / qty;

  const activePack = PACKING_CONFIG[packing];
  const cartons = Math.ceil(qty / activePack.pairsPerCarton);
  const totalCbm = cartons * activePack.cbmPerCarton;
  const totalKg = Math.round((qty / activePack.pairsPerCarton) * activePack.kgPerCarton);

  const isPolybag = packing === "fba20" || packing === "opp";
  const boxCartons = Math.ceil(qty / PACKING_CONFIG.box.pairsPerCarton);
  const boxCbm = boxCartons * PACKING_CONFIG.box.cbmPerCarton;
  const fba20Cbm = Math.ceil(qty / PACKING_CONFIG.fba20.pairsPerCarton) * PACKING_CONFIG.fba20.cbmPerCarton;
  const referenceOppCbm = isPolybag ? totalCbm : fba20Cbm;
  const cbmSaved = Math.max(0, boxCbm - referenceOppCbm);
  const volSavingsPct = boxCbm > 0 ? Math.round((cbmSaved / boxCbm) * 100) : 0;

  const clampedRetail = Math.min(99, Math.max(45, Number.isFinite(retailPrice) ? retailPrice : 65));
  const marginPerPair = clampedRetail - effectiveUnitCost;
  const marginPct = clampedRetail > 0 ? (marginPerPair / clampedRetail) * 100 : 0;
  const totalHeadroom = marginPerPair * qty;

  const programSlug =
    defaultProgram || (isPolybag ? "amazon-fba-shopify-shoe-supplier" : "private-label-walking-shoes");
  const quoteHref = `${localizedPath("/request-quote", locale)}?program=${programSlug}&calc_style=${styleId}&calc_qty=${qty}&calc_brand=${branding}&calc_pack=${packing}&calc_retail=${clampedRetail}`;

  function buildExactSpecBrief(): string {
    const styleCopy = c.styles[styleId];
    const brandCopy = c.brandings[branding];
    const packCopy = c.packings[packing];
    const badgeCopy = c.fbaBadge[packing];
    if (locale === "zh") {
      return [
        "【到岸成本与装箱计算器配置】",
        `鞋型档位：${styleCopy.title}（${styleCopy.band}，参考款号：${style.codes}）`,
        `采购数量：${qty} 双`,
        `贴牌方式：${brandCopy.title}（${brandCopy.sub}，${brandCopy.leadTime}）`,
        `外箱装箱：${packCopy.title}（${packCopy.detail}）`,
        `装箱测算：${cartons} 箱 · 约 ${totalKg} kg · ${totalCbm.toFixed(3)} CBM（${badgeCopy}）`,
        `预估出厂合计：${fmtUsd(totalExFactory, 0)}（约 ${fmtUsd(unitFob)}/双 FOB + ${fmtUsd(setupUsd, 0)} 版费；不含国际运费与税费）`,
        `目标零售价：${fmtUsd(clampedRetail, 0)}/双`,
        "交货方式：请核定送中国境内任意指定货代仓，或按目的国家与箱数核实国际空海运方案。",
      ].join("\n");
    }
    return [
      "[Landed Cost & FBA Carton Calculator Spec]",
      `Style Tier: ${styleCopy.title} (${styleCopy.band}; ref. ${style.codes})`,
      `Order Quantity: ${qty} pairs`,
      `Branding: ${brandCopy.title} (${brandCopy.sub}; ${brandCopy.leadTime})`,
      `Packing: ${packCopy.title} (${packCopy.detail})`,
      `Carton Math: ${cartons} cartons · ~${totalKg} kg gross · ${totalCbm.toFixed(3)} CBM (${badgeCopy})`,
      `Est. Ex-Factory Total: ${fmtUsd(totalExFactory, 0)} (${fmtUsd(unitFob)}/pr FOB + ${fmtUsd(setupUsd, 0)} setup; excl. intl freight & duties)`,
      `Target Retail Price: ${fmtUsd(clampedRetail, 0)}/pair`,
      "Logistics: Direct to designated China forwarder warehouse or quote international air/sea freight by destination.",
    ].join("\n");
  }

  function handleSendSpec() {
    const existing = readQuoteRequestDraft() ?? EMPTY_QUOTE_REQUEST_DRAFT;
    const specBrief = buildExactSpecBrief();
    const adaptationIntent =
      branding === "color"
        ? "color_review"
        : branding === "logo"
          ? "private_label"
          : "existing_style_wholesale";
    saveQuoteRequestDraft({
      ...existing,
      buyerType: isPolybag ? "Amazon / TikTok seller" : "Brand / private label",
      projectPath: "base_style_adaptation",
      bulkQuantity: `${qty} ${c.pairsUnit}`,
      buyerTargetCost: `${fmtUsd(unitFob)}/pair FOB`,
      sourcingProgram: programSlug,
      requirements: specBrief,
      adaptationBrief: {
        ...existing.adaptationBrief,
        intent: adaptationIntent,
        brandingPlacement: c.brandings[branding].title,
        packingLabeling: `${c.packings[packing].title} (${cartons} ctns, ${totalCbm.toFixed(3)} CBM, ~${totalKg} kg)`,
      },
    });
    trackEvent("calculator_quote_cta", {
      context: sourceContext,
      styleId,
      qty,
      branding,
      packing,
    });
  }

  const showColorMoqNotice = branding === "color" && qty < 300;

  return (
    <section className="landed-calc" id={id} aria-labelledby={`${id}-title`}>
      <div className="landed-calc-head">
        <p className="eyebrow">{c.eyebrow}</p>
        <h2 id={`${id}-title`}>{c.heading}</h2>
        <p>{c.lead}</p>
      </div>

      <div className="landed-calc-grid">
        <div className="landed-calc-controls">
          <div className="calc-group" role="group" aria-label={c.stepStyle}>
            <span className="calc-label">{c.stepStyle}</span>
            <div className="calc-option-stack">
              {STYLE_OPTIONS.map(opt => {
                const active = styleId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`calc-choice${active ? " is-active" : ""}`}
                    aria-pressed={active}
                    data-calc-style={opt.id}
                    onClick={() => setStyleId(opt.id)}
                  >
                    <strong>{c.styles[opt.id].title}</strong>
                    <span>{c.styles[opt.id].band}</span>
                    <small>{opt.codes}</small>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="calc-group" role="group" aria-label={c.stepQty}>
            <span className="calc-label">{c.stepQty}</span>
            <div className="calc-qty-pills">
              {QTY_OPTIONS.map(optionQty => {
                const active = qty === optionQty;
                return (
                  <button
                    key={optionQty}
                    type="button"
                    className={`calc-qty-btn${active ? " is-active" : ""}`}
                    aria-pressed={active}
                    data-calc-qty={optionQty}
                    onClick={() => setQty(optionQty)}
                  >
                    {optionQty.toLocaleString("en-US")} {c.pairsUnit}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="calc-group" role="group" aria-label={c.stepBranding}>
            <span className="calc-label">{c.stepBranding}</span>
            <div className="calc-option-stack">
              {(["blank", "logo", "color"] as const).map(optId => {
                const active = branding === optId;
                return (
                  <button
                    key={optId}
                    type="button"
                    className={`calc-choice${active ? " is-active" : ""}`}
                    aria-pressed={active}
                    data-calc-branding={optId}
                    onClick={() => setBranding(optId)}
                  >
                    <strong>{c.brandings[optId].title}</strong>
                    <span>{c.brandings[optId].sub}</span>
                    <small>{c.brandings[optId].leadTime}</small>
                  </button>
                );
              })}
            </div>
            {showColorMoqNotice && (
              <div className="calc-moq-alert" role="status">
                <span>{c.colorMoqNote}</span>
                <button type="button" onClick={() => setQty(500)}>
                  {c.colorMoqJump}
                </button>
              </div>
            )}
          </div>

          <div className="calc-group" role="group" aria-label={c.stepPacking}>
            <span className="calc-label">{c.stepPacking}</span>
            <div className="calc-pack-grid">
              {(["fba20", "opp", "box"] as const).map(optId => {
                const active = packing === optId;
                return (
                  <button
                    key={optId}
                    type="button"
                    className={`calc-choice${active ? " is-active" : ""}`}
                    aria-pressed={active}
                    data-calc-packing={optId}
                    onClick={() => setPacking(optId)}
                  >
                    <em className={`calc-pack-tag${optId === "fba20" ? " is-fba" : optId === "opp" ? " is-sea" : ""}`}>
                      {c.packings[optId].tag}
                    </em>
                    <strong>{c.packings[optId].title}</strong>
                    <small>{c.packings[optId].detail}</small>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="calc-group">
            <div className="calc-retail-row">
              <label className="calc-label" htmlFor={`${id}-retail-range`}>
                {c.stepRetail}
              </label>
              <div className="calc-retail-input-wrap">
                <span aria-hidden="true">$</span>
                <input
                  id={`${id}-retail-num`}
                  type="number"
                  min={45}
                  max={99}
                  step={1}
                  value={retailPrice}
                  aria-label={c.stepRetail}
                  onChange={e => {
                    const parsed = Number(e.target.value);
                    if (Number.isFinite(parsed)) setRetailPrice(parsed);
                  }}
                  onBlur={() => setRetailPrice(clampedRetail)}
                />
              </div>
            </div>
            <input
              id={`${id}-retail-range`}
              className="calc-range"
              type="range"
              min={45}
              max={99}
              step={1}
              value={clampedRetail}
              onChange={e => setRetailPrice(Number(e.target.value))}
            />
            <div className="calc-range-scale" aria-hidden="true">
              <span>$45</span>
              <span>$65</span>
              <span>$85</span>
              <span>$99</span>
            </div>
            <p className="calc-retail-hint">{c.retailHint}</p>
          </div>
        </div>

        <aside className="landed-calc-summary" aria-live="polite">
          <p className="calc-summary-eyebrow">{c.resultHeading}</p>

          <div className="calc-hero-metric">
            <span>{c.totalExFactoryLabel}</span>
            <strong data-calc-output="total-ex-factory">{fmtUsd(totalExFactory, 0)}</strong>
            <small data-calc-output="unit-effective">
              {c.unitEffectiveLabel(fmtUsd(unitFob), fmtUsd(setupUsd, 0))} ·{" "}
              {fmtUsd(effectiveUnitCost)} / {locale === "zh" ? "双综合出厂" : "pair eff."}
            </small>
          </div>
          <p className="calc-scope-note">{c.fobScopeNote}</p>

          <div className="calc-card-block">
            <div className="calc-card-title-row">
              <h3>{c.cartonHeading}</h3>
              <span
                className={`calc-fba-badge${packing === "fba20" ? " is-strict-pass" : packing === "opp" ? " is-weight-only" : " is-retail-box"}`}
                data-calc-output="fba-badge"
              >
                {c.fbaBadge[packing]}
              </span>
            </div>
            <dl className="calc-stat-trio">
              <div>
                <dt>{c.cartonsLabel}</dt>
                <dd data-calc-output="cartons">
                  {cartons} {locale === "zh" ? "箱" : cartons === 1 ? "ctn" : "ctns"}
                </dd>
              </div>
              <div>
                <dt>{c.cbmLabel}</dt>
                <dd data-calc-output="cbm">{totalCbm.toFixed(3)} CBM</dd>
              </div>
              <div>
                <dt>{c.weightLabel}</dt>
                <dd data-calc-output="weight">~{totalKg} kg</dd>
              </div>
            </dl>
            {isPolybag ? (
              <p className="calc-savings-banner" data-calc-output="vol-savings">
                {c.volSavingsActive(volSavingsPct, cbmSaved.toFixed(3), boxCartons)}
              </p>
            ) : (
              <div className="calc-savings-nudge" data-calc-output="vol-savings">
                <span>{c.volSavingsNudge(volSavingsPct, cbmSaved.toFixed(3))}</span>
                <button type="button" onClick={() => setPacking("fba20")}>
                  {c.switchFba20Btn}
                </button>
              </div>
            )}
          </div>

          <div className="calc-card-block">
            <h3>{c.marginHeading}</h3>
            <dl className="calc-stat-duo">
              <div>
                <dt>{c.marginPerPairLabel}</dt>
                <dd data-calc-output="margin-pair">
                  {fmtUsd(marginPerPair)} <small>({marginPct.toFixed(1)}%)</small>
                </dd>
              </div>
              <div>
                <dt>{c.marginOrderLabel}</dt>
                <dd data-calc-output="margin-order">{fmtUsd(totalHeadroom, 0)}</dd>
              </div>
            </dl>
            <p className="calc-margin-disclaimer">{c.marginDisclaimer}</p>
          </div>

          <div className="calc-schedule-row">
            <span>{c.leadTimeLabel}</span>
            <strong>{c.brandings[branding].leadTime}</strong>
          </div>

          <a
            href={quoteHref}
            className="button btn-primary calc-cta-btn"
            data-calc-cta="send-spec"
            onClick={handleSendSpec}
          >
            {c.ctaLabel}
          </a>
          <p className="calc-cta-sub">{c.ctaSub}</p>
        </aside>
      </div>
    </section>
  );
}
