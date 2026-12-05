import { basePublicPath, localizedPath, publicLocales } from "./public-locales.ts";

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

export function describeContactPage(pathname: string, zh: boolean) {
  const path = cleanPublicPath(pathname).replace(/^\/zh(?=\/|$)/, "") || "/";
  const product = path.match(/^\/products\/(bq(?:\d{3,4}|-(?:lq(?:059|060|2597)|c2627|ca67|m858)))\/?$/i);
  if (product) return zh ? `产品 ${product[1].toUpperCase()} 页面` : `product ${product[1].toUpperCase()} page`;
  const collection = path.match(/^\/collections\/([^/]+)\/?$/i)?.[1];
  if (collectionLabels[collection || ""]) return collectionLabels[collection!][zh ? 1 : 0];
  if (path.startsWith("/factory")) return zh ? "工厂与公司资料" : "factory and company information";
  if (path.startsWith("/quality-packing")) return zh ? "检查与包装流程" : "quality-check and packing process";
  if (path.startsWith("/oem-odm") || path.startsWith("/solutions/") || path.startsWith("/private-label-concept")) return zh ? "OEM／ODM采购方案" : "OEM / ODM sourcing program";
  if (path.startsWith("/products") || path.startsWith("/product-finder") || path.startsWith("/line-sheet")) return zh ? "当前产品选款" : "current product selection";
  if (path.startsWith("/buyer-guide") || path.startsWith("/sample-order-process") || path.startsWith("/resources")) return zh ? "B2B采购流程资料" : "B2B buying-process information";
  return zh ? "贝强鞋业B2B网站" : "Beiqiang B2B footwear website";
}

export function buildContextContactLinks(pathname: string) {
  const path = cleanPublicPath(pathname);
  const locale = publicLocales.find(item => item.prefix && (path === item.prefix || path.startsWith(item.prefix + "/")))?.id || "en";
  const zh = locale === "zh";
  const context = describeContactPage(path, zh);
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
    zh, locale,
    context,
    whatsappHref: `https://wa.me/8618959805256?text=${encodeURIComponent(message)}`,
    emailHref: `mailto:shepeiqiang@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`,
    quoteHref: localizedPath("/request-quote", locale),
  };
}
