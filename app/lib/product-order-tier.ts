import type { Product } from "../data/products";
import { factoryOrders } from "../data/factory-orders.ts";
import { localizedPath, type PublicLocale } from "./public-locales.ts";
import { galleryImage, productColours } from "./product-colours.ts";
import { mergeSharedQuoteList } from "./quote-list-share.ts";
import { saveQuoteList, type QuoteLine } from "./quote-list.ts";
import { exactPairCount } from "./quote-quantities.ts";

export const orderTiers = [
  { id: "sample", pairs: 2 },
  { id: "private-label", pairs: 300 },
  { id: "oem", pairs: 500 },
] as const;

export const orderTierCopy = {
  en: { heading: "Order options", names: ["Sample trial", "Light private label", "Deep OEM"], quote: "Request quote", base: "Base style per pair", confirm: "Confirm exact FOB by colourway and size run.", schedule: "Customisation costs and lead time are confirmed in the quote." },
  zh: { heading: "选择订购方式", names: ["付费试样", "轻度贴牌", "深度 OEM"], quote: "获取报价", base: "基础款每双参考价", confirm: "按配色与尺码配比确认 FOB 报价。", schedule: "定制费用及生产交期随报价确认。" },
  de: { heading: "Bestelloptionen", names: ["Kostenpflichtige Muster", "Eigenmarke", "OEM nach Vorgabe"], quote: "Angebot anfordern", base: "Basismodell pro Paar", confirm: "Der genaue FOB-Preis richtet sich nach Farbe und Größenverteilung.", schedule: "Kosten und Lieferzeit für die Anpassung werden im Angebot bestätigt." },
  fr: { heading: "Options de commande", names: ["Échantillons payants", "Marque privée", "OEM sur mesure"], quote: "Demander un devis", base: "Modèle de base par paire", confirm: "Le prix FOB exact dépend du coloris et de la répartition des pointures.", schedule: "Le devis précise le coût et le délai de personnalisation." },
  es: { heading: "Opciones de pedido", names: ["Muestras de pago", "Marca propia", "OEM a medida"], quote: "Solicitar presupuesto", base: "Modelo base por par", confirm: "El precio FOB exacto se confirma según el color y el reparto de tallas.", schedule: "El presupuesto incluye el coste y el plazo de personalización." },
} as const;

export function tierQuoteHref(code: string, index: number, colour: string, locale: PublicLocale) {
  const params = new URLSearchParams({ style: code, orderTier: orderTiers[index].id });
  if (colour) params.set("colour", colour);
  return localizedPath("/request-quote", locale) + "?" + params;
}

export type OrderTier = typeof orderTiers[number]["id"];
export function orderTierLabel(id: OrderTier | undefined, locale: PublicLocale) {
  const index = orderTiers.findIndex(tier => tier.id === id);
  return index < 0 ? "" : orderTierCopy[locale].names[index] + " · " + factoryOrders[locale].tiers[index].minimum;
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
