import type { Product } from "../data/products";
import { localizedPath, type PublicLocale } from "./public-locales.ts";
import { galleryImage, productColours } from "./product-colours.ts";
import { mergeSharedQuoteList } from "./quote-list-share.ts";
import { saveQuoteList, type QuoteLine } from "./quote-list.ts";
import { exactPairCount } from "./quote-quantities.ts";

export const orderTiers = [
  { id: "sample", pairs: 2 },
  { id: "private-label", pairs: 50 },
  { id: "oem", pairs: 300 },
] as const;

export const orderTierCopy = {
  en: {
    heading: "Choose your order tier",
    names: ["Stock trial", "Logo Private Label", "Custom Colorway OEM"],
    minimums: ["2 pairs", "50–100 pairs/style", "300 pairs/colour"],
    details: [
      "Ready-stock samples dispatched in 1–5 days (typically 1–2 days in stock) with mixed colours and EU sizes.",
      "Custom insole print, heel/tongue transfer or woven label from 50–100 pairs/style; neutral box + label from 50 pairs. 5–7d sample · 12–18d bulk.",
      "Custom upper colourways on existing open-mold EVA outsoles with zero sole tooling fee (300–500 printed boxes). 7–12d sample · 20–30d bulk.",
    ],
    quote: "Add this tier to quote list",
    base: "Base style FOB reference",
    confirm: "Final FOB confirmed in writing by colourway, packing (25-pair OPP polybag or 12-pair boxed) and volume.",
    schedule: "Replies within 24h directly from our Quanzhou factory.",
  },
  zh: {
    heading: "选择合作起订阶梯",
    names: ["现货试样", "Logo 轻贴牌", "现款换色 OEM"],
    minimums: ["2 双起", "50–100 双/款", "300 双/色"],
    details: [
      "现货现款 2 双起拿样，可混色混码，1–5 天发货（常规 1–2 天），先验版型、用料与做工。",
      "50–100 双/款支持鞋垫印字、热转印或织唛加 Logo；50 双起中性盒贴标。5–7 天打样 · 12–18 天大货。",
      "300 双/色现成公模免底模费换色（专版彩盒 300–500 个起）。7–12 天打样 · 20–30 天大货。",
    ],
    quote: "按此阶梯加入询价单",
    base: "基础款每双 FOB 参考",
    confirm: "按配色、包装（25 双胶袋装或 12 双盒装）与数量书面核定最终报价。",
    schedule: "泉州厂方 24 小时内直复。",
  },
  de: {
    heading: "Bestellstufe wählen",
    names: ["Lagermuster", "Logo-Eigenmarke", "Wunschfarbe OEM"],
    minimums: ["Ab 2 Paar", "50–100 Paar/Modell", "300 Paar/Farbe"],
    details: [
      "Lagermuster ab 2 Paar mit gemischten Farben und Größen, Versand in 1–5 Tagen.",
      "Eigenes Logo (Einlegesohle, Thermodruck oder Webetikett) ab 50–100 Paar; neutraler Karton mit Etikett ab 50 Paar. 5–7 Tage Muster · 12–18 Tage Serie.",
      "Eigene Oberfarben auf bestehenden EVA-Sohlenformen ohne Werkzeugkosten (300–500 Farbkartons). 7–12 Tage Muster · 20–30 Tage Serie.",
    ],
    quote: "Stufe zur Anfrage hinzufügen",
    base: "FOB-Richtpreis pro Paar",
    confirm: "Endgültiger FOB-Preis nach Farbe, Verpackung (25 Paar OPP-Beutel oder 12 Paar im Karton) und Menge.",
    schedule: "Direkte Werksantwort innerhalb von 24 Stunden.",
  },
  fr: {
    heading: "Choisir votre palier de commande",
    names: ["Essai sur stock", "Logo marque privée", "Coloris OEM"],
    minimums: ["Dès 2 paires", "50–100 paires/modèle", "300 paires/coloris"],
    details: [
      "Échantillons sur stock expédiés sous 1 à 5 jours avec coloris et pointures assortis.",
      "Logo sur semelle intérieure, transfert thermique ou étiquette tissée dès 50–100 paires ; boîte neutre étiquetée dès 50 paires. 5–7 j échantillon · 12–18 j série.",
      "Coloris personnalisés sur semelles EVA existantes sans frais de moule (300–500 boîtes imprimées). 7–12 j échantillon · 20–30 j série.",
    ],
    quote: "Ajouter ce palier au devis",
    base: "Prix indicatif FOB par paire",
    confirm: "Prix FOB confirmé par écrit selon le coloris, l’emballage (25 paires sachet OPP ou 12 paires en boîte) et le volume.",
    schedule: "Réponse directe de notre usine sous 24 h.",
  },
  es: {
    heading: "Elegir nivel de pedido",
    names: ["Muestras stock", "Logo marca propia", "Color OEM"],
    minimums: ["Desde 2 pares", "50–100 pares/modelo", "300 pares/color"],
    details: [
      "Muestras de stock despachadas en 1–5 días con colores y tallas surtidas.",
      "Logo en plantilla, transferencia térmica o etiqueta tejida desde 50–100 pares; caja neutra con etiqueta desde 50 pares. 5–7 d muestra · 12–18 d producción.",
      "Colores personalizados en suelas EVA abiertas sin coste de molde (300–500 cajas impresas). 7–12 d muestra · 20–30 d producción.",
    ],
    quote: "Añadir nivel al presupuesto",
    base: "Precio FOB orientativo por par",
    confirm: "Precio FOB final confirmado por escrito según color, empaque (25 pares bolsa OPP o 12 pares en caja) y cantidad.",
    schedule: "Respuesta directa de fábrica en 24 horas.",
  },
} as const;

export function tierQuoteHref(code: string, index: number, colour: string, locale: PublicLocale) {
  const params = new URLSearchParams({ style: code, orderTier: orderTiers[index].id });
  if (colour) params.set("colour", colour);
  return localizedPath("/request-quote", locale) + "?" + params;
}

export type OrderTier = typeof orderTiers[number]["id"];
export function orderTierLabel(id: OrderTier | undefined, locale: PublicLocale) {
  const index = orderTiers.findIndex(tier => tier.id === id);
  return index < 0 ? "" : orderTierCopy[locale].names[index] + " · " + orderTierCopy[locale].minimums[index];
}

export function readTierQuote(url: URL, current: QuoteLine[], catalog: Product[]) {
  const index = orderTiers.findIndex(tier => tier.id === url.searchParams.get("orderTier"));
  const product = catalog.find(item => item.code === url.searchParams.get("style"));
  if (index < 0 || !product) return null;
  const merged = mergeSharedQuoteList(current, [product.code], catalog);
  const line = merged.lines.find(item => item.code === product.code);
  if (!line) return { lines: current, full: true };
  const colour = productColours(product).find(item => item.id === url.searchParams.get("colour"));
  const tier = orderTiers[index];
  const colors = new Set(line.colors.split(",").map(name => name.trim()).filter(Boolean));
  if (colour) colors.add(colour.name);
  const minimum = tier.pairs * (tier.id === "oem" ? Math.max(1, colors.size) : 1);
  const keepQuantity = (!line.orderTier || line.orderTier === tier.id) && (exactPairCount(line.quantity) ?? 0) >= minimum;
  const updated = {
    ...line,
    orderTier: tier.id,
    quantity: keepQuantity ? line.quantity : String(minimum),
    colors: [...colors].join(", "),
    image: colour ? galleryImage(product.images[colour.imageIndex]) : line.image,
  };
  return { lines: merged.lines.map(item => item.code === product.code ? updated : item), full: false };
}

export function importTierQuote(url: URL, current: QuoteLine[], catalog: Product[], locale: PublicLocale) {
  const result = readTierQuote(url, current, catalog);
  if (!result) return null;
  if (result.full) return { lines: current, message: {
    en: "Your quote list holds 12 styles. Remove a style and reload to add this order.",
    zh: "询价单已满 12 款。请移除一款后刷新，加入本次选择。",
    de: "Ihre Liste enthält 12 Modelle. Entfernen Sie ein Modell und laden Sie die Seite neu.",
    fr: "Votre liste contient 12 modèles. Retirez un modèle puis rechargez la page.",
    es: "Su lista contiene 12 modelos. Quite uno y recargue la página para añadir este pedido.",
  }[locale] };
  try {
    saveQuoteList(result.lines);
    for (const key of ["orderTier", "colour", "style"]) url.searchParams.delete(key);
    window.history.replaceState(window.history.state, "", url);
  } catch { /* Keep the URL and in-memory form usable when storage is unavailable. */ }
  return { lines: result.lines, message: "" };
}
