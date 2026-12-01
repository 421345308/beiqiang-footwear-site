import type { PublicLocale } from "../lib/public-locales";

// Reviewed against individual supplier offers. Remove a style when its supply is reconfirmed.
const reconfirmSamples = new Set([
  "BQ-LQ02503", "BQ-LQ050", "BQ-LQ052", "BQ-LQ25012", "BQ-LQ2505", "BQ-LQ2539",
  "BQ-LQ2558", "BQ-LQ2577", "BQ-LQ2578", "BQ-LQ2590", "BQ-LQ2597", "BQ-LQ2619",
  "BQ-LQ2623", "BQ-LQ2627", "BQ-LQ2628", "BQ-LQ2629", "BQ-LQ868", "BQ1024",
  "BQ1037", "BQ1061", "BQ1062", "BQ1067",
]);

const copy = {
  en: {
    title: "Check sample availability",
    detail: "Send your colours, sizes and quantity. We’ll check whether we can source this style or suggest a similar sample.",
    reference: "View {code} on Alibaba.com",
  },
  zh: {
    title: "此款需先确认样品",
    detail: "请告诉我们配色、尺码和双数。我们会核实本款能否供货，也可推荐相近鞋样。",
    reference: "查看 {code} 国际站商品",
  },
  de: {
    title: "Musterverfügbarkeit anfragen",
    detail: "Nennen Sie uns Farben, Größen und die Anzahl der Paare. Wir prüfen, ob wir das Modell beschaffen können, und schlagen bei Bedarf ein ähnliches Muster vor.",
    reference: "{code} auf Alibaba.com ansehen",
  },
  fr: {
    title: "Vérifier la disponibilité d’un échantillon",
    detail: "Indiquez les coloris, les pointures et le nombre de paires. Nous vérifierons si nous pouvons fournir ce modèle ou vous proposer un échantillon similaire.",
    reference: "Voir {code} sur Alibaba.com",
  },
  es: {
    title: "Consultar la disponibilidad de muestras",
    detail: "Indique los colores, las tallas y el número de pares. Comprobaremos si podemos suministrar este modelo o proponerle una muestra similar.",
    reference: "Ver {code} en Alibaba.com",
  },
} as const;

export function sampleAvailabilityNotice(code: string, locale: PublicLocale) {
  return requiresSampleCheck(code) ? copy[locale] : undefined;
}

export function requiresSampleCheck(code: string) {
  return reconfirmSamples.has(code);
}
