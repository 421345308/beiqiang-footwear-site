import { basePublicPath, localizedPath, publicLocales, type PublicLocale } from "./public-locales.ts";

const PRIVATE_OR_DUPLICATE_PREFIXES = [
  "/admin",
  "/buyer-workspace",
  "/inquiry-status",
  "/request-quote",
] as const;

const collectionLabels: Record<string, [string, string]> = {
  "wide-toe-box": ["wide toe box collection", "宽鞋头系列"],
  "knit-slip-on": ["knit slip-on collection", "针织易穿系列"],
  "breathable-lace-up": ["breathable lace-up collection", "透气系带系列"],
  "high-top-shoes": ["high-top and sock-style collection", "高帮与袜套系列"],
  "kids-shoes": ["kids footwear collection", "儿童鞋系列"],
  "extended-size-shoes": ["extended-size collection", "大码鞋系列"],
  "fleece-lined-shoes": ["fleece-lined options", "秋冬加绒系列"],
};

export function cleanPublicPath(pathname: string) {
  const path = String(pathname || "/").split(/[?#]/, 1)[0];
  if (!path.startsWith("/") || path.includes("..")) return "/";
  return path.slice(0, 180) || "/";
}

export function shouldShowContextContact(pathname: string) {
  const path = basePublicPath(cleanPublicPath(pathname));
  return !PRIVATE_OR_DUPLICATE_PREFIXES.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));
}

export function extractPageStyleCode(pathname: string): string {
  const path = basePublicPath(cleanPublicPath(pathname));
  const match = path.match(/^\/products\/(bq[a-z0-9-]+)\/?$/i);
  return match ? match[1].toUpperCase() : "";
}

export function describeContactPage(pathname: string, zh: boolean) {
  const path = basePublicPath(cleanPublicPath(pathname));
  const styleCode = extractPageStyleCode(pathname);
  if (styleCode) return zh ? `产品 ${styleCode} 页面` : `product ${styleCode} page`;
  const collection = path.match(/^\/collections\/([^/]+)\/?$/i)?.[1];
  if (collectionLabels[collection || ""]) return collectionLabels[collection!][zh ? 1 : 0];
  if (path.startsWith("/factory")) return zh ? "工厂与公司资料" : "factory and company information";
  if (path.startsWith("/quality-packing")) return zh ? "检查与包装流程" : "quality-check and packing process";
  if (path.startsWith("/oem-odm") || path.startsWith("/solutions/") || path.startsWith("/private-label-concept")) return zh ? "OEM／ODM采购方案" : "OEM / ODM sourcing program";
  if (path.startsWith("/products") || path.startsWith("/product-finder") || path.startsWith("/line-sheet")) return zh ? "当前产品选款" : "current product selection";
  if (path.startsWith("/buyer-guide") || path.startsWith("/sample-order-process") || path.startsWith("/resources")) return zh ? "B2B采购流程资料" : "B2B buying-process information";
  return zh ? "贝强鞋业B2B网站" : "Beiqiang B2B footwear website";
}

export type VolumeRouteId = "trial" | "logo_oem" | "custom_color" | "fba_shopify";

export type VolumeWhatsappOption = {
  id: VolumeRouteId;
  title: string;
  subtitle: string;
  href: string;
};

const volumeCopy: Record<PublicLocale, Record<VolumeRouteId, { title: string; subtitle: string; snippet: string }>> = {
  en: {
    trial: { title: "2–49 Pairs · Stock Trial", subtitle: "1–5d dispatch · Mixed sizes", snippet: "2–49 pairs ready-stock trial" },
    logo_oem: { title: "50–100 Pairs · Logo OEM", subtitle: "Insole / heel / box label · 12–18d", snippet: "50–100 pairs/style custom logo OEM" },
    custom_color: { title: "300+ Pairs · Custom Color", subtitle: "Zero sole tooling fee · 20–30d", snippet: "300+ pairs/colour custom colorway OEM" },
    fba_shopify: { title: "Amazon FBA & Shopify Prep", subtitle: "25 pairs/ctn OPP (17kg) · FNSKU", snippet: "Amazon FBA / Shopify DTC prep (25 pairs/ctn polybag)" },
  },
  zh: {
    trial: { title: "2–49 双 · 现货试单", subtitle: "1–5 天发货 · 可混色混码", snippet: "2–49 双现货试单拿样" },
    logo_oem: { title: "50–100 双 · Logo 贴牌", subtitle: "鞋垫/后跟/贴标 · 12–18 天大货", snippet: "50–100 双/款加 Logo 轻定制" },
    custom_color: { title: "300+ 双 · 现款换色 OEM", subtitle: "免底模费 · 20–30 天大货", snippet: "300 双/色现款免底模换色定制" },
    fba_shopify: { title: "跨境 FBA / 独立站专供", subtitle: "25 双袋装（17kg）· 送国内货代仓", snippet: "跨境 Amazon FBA / Shopify 供货（25 双胶袋装）" },
  },
  de: {
    trial: { title: "2–49 Paar · Lagermuster", subtitle: "Versand 1–5 Tage", snippet: "2–49 Paar Lagermuster" },
    logo_oem: { title: "50–100 Paar · Logo-OEM", subtitle: "12–18 Tage Serie", snippet: "50–100 Paar/Modell Logo-OEM" },
    custom_color: { title: "300+ Paar · Wunschfarbe", subtitle: "Keine Sohlenformkosten", snippet: "300+ Paar/Farbe Wunschfarbe OEM" },
    fba_shopify: { title: "Amazon FBA & Shopify", subtitle: "25 Paar/Karton (17 kg)", snippet: "Amazon FBA / Shopify Vorbereitung" },
  },
  fr: {
    trial: { title: "2–49 paires · Essai stock", subtitle: "Expédition 1–5 jours", snippet: "2–49 paires essai sur stock" },
    logo_oem: { title: "50–100 paires · Logo OEM", subtitle: "Production 12–18 jours", snippet: "50–100 paires/modèle logo OEM" },
    custom_color: { title: "300+ paires · Coloris OEM", subtitle: "Sans frais de moule", snippet: "300+ paires/coloris sur mesure" },
    fba_shopify: { title: "Amazon FBA & Shopify", subtitle: "25 paires/carton (17 kg)", snippet: "Préparation Amazon FBA / Shopify" },
  },
  es: {
    trial: { title: "2–49 pares · Prueba stock", subtitle: "Envío 1–5 días", snippet: "2–49 pares prueba de stock" },
    logo_oem: { title: "50–100 pares · Logo OEM", subtitle: "Producción 12–18 días", snippet: "50–100 pares/modelo logo OEM" },
    custom_color: { title: "300+ pares · Color OEM", subtitle: "Sin coste de molde", snippet: "300+ pares/color a medida" },
    fba_shopify: { title: "Amazon FBA y Shopify", subtitle: "25 pares/caja (17 kg)", snippet: "Preparación Amazon FBA / Shopify" },
  },
};

export function buildVolumeWhatsappLinks(pathname: string): VolumeWhatsappOption[] {
  const path = cleanPublicPath(pathname);
  const locale = publicLocales.find(item => item.prefix && (path === item.prefix || path.startsWith(item.prefix + "/")))?.id || "en";
  const styleCode = extractPageStyleCode(path);
  const pageUrl = `https://www.beiqiang.online${path}`;
  const routes: VolumeRouteId[] = ["trial", "logo_oem", "custom_color", "fba_shopify"];

  return routes.map((id) => {
    const item = volumeCopy[locale][id];
    const message = locale === "zh"
      ? `您好，贝强鞋业。我计划了解【${item.snippet}】${styleCode ? `，意向款号：${styleCode}` : ""}（浏览页面：${pageUrl}）。请发下现货配色、尺码及 FOB 参考报价。`
      : `Hello Beiqiang, I am inquiring about [${item.snippet}]${styleCode ? ` for style ${styleCode}` : ""} (page: ${pageUrl}). Please share available colours, sizes and FOB pricing.`;
    return {
      id,
      title: item.title,
      subtitle: item.subtitle,
      href: `https://wa.me/8618959805256?text=${encodeURIComponent(message)}`,
    };
  });
}

export function buildContextContactLinks(pathname: string) {
  const path = cleanPublicPath(pathname);
  const locale = publicLocales.find(item => item.prefix && (path === item.prefix || path.startsWith(item.prefix + "/")))?.id || "en";
  const zh = locale === "zh";
  const context = describeContactPage(path, zh);
  const styleCode = extractPageStyleCode(path);
  const european = {
    de: ["Anfrage zu", "Guten Tag, ich interessiere mich für diese Seite und bitte um Informationen zu Mustern und Preisen."],
    fr: ["Demande concernant", "Bonjour, je consulte cette page et souhaite connaître les échantillons disponibles et vos tarifs."],
    es: ["Consulta sobre", "Hola, estoy viendo esta página y quisiera consultar las muestras disponibles y sus precios."],
  };
  const translated = locale === "en" || zh ? undefined : european[locale];
  const message = translated ? translated[1] + " " + path : zh
    ? `您好，贝强鞋业。我正在查看${context}（页面：${path}）。我的目标市场／销售渠道是：[请填写]，预计采购数量是：[请填写]。请协助确认合适款式、样品方向，以及准备有效报价还需要哪些资料。`
    : `Hello Beiqiang, I am reviewing the ${context} (page: ${path}). My target market / sales channel is [please add], and my expected quantity is [please add]. Please help me confirm suitable styles, sample options and the information needed for a useful quotation.`;
  const subject = translated ? translated[0] + " " + path : zh ? `贝强鞋业采购沟通｜${context}` : `Beiqiang sourcing discussion | ${context}`;
  return {
    zh,
    locale,
    context,
    styleCode,
    whatsappHref: `https://wa.me/8618959805256?text=${encodeURIComponent(message)}`,
    emailHref: `mailto:sales@beiqiang.online?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`,
    quoteHref: localizedPath("/request-quote", locale),
    volumeLinks: buildVolumeWhatsappLinks(path),
  };
}
