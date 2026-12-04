import { fobReferencePrices, formatFobRange, formatUsd } from "../data/fob-reference-prices";
import { isOwnFactoryCoreStyle } from "../data/product-discovery";
import type { PublicLocale } from "../lib/public-locales";

const copy = {
  en: { ready: "Ready Stock · Fast OEM", quote: "FOB quote on request · 2-pair trial", heading: "FOB reference per pair", pairs: "pairs", note: "Indicative FOB China prices. Sample fee credited on bulk orders of 100+ pairs. Final quote confirmed in writing." },
  zh: { ready: "常备现货 · 支持贴牌", quote: "联系核价 · 2双起试单", heading: "FOB 参考单价（每双）", pairs: "双", note: "FOB 参考阶梯价 · 满 100 双大货可抵扣样费，最终单价按色码与包装书面核定。" },
  de: { ready: "Ab Lager · Schnelle OEM-Fertigung", quote: "FOB-Preis auf Anfrage · Muster ab 2 Paar", heading: "FOB-Richtpreis pro Paar", pairs: "Paar", note: "FOB-Richtpreise ab China. Ab 100 Paar werden die Musterkosten angerechnet. Der endgültige Preis wird schriftlich bestätigt." },
  fr: { ready: "En stock · Personnalisation rapide", quote: "Prix FOB sur demande · Essai dès 2 paires", heading: "Prix indicatif FOB par paire", pairs: "paires", note: "Prix indicatifs FOB Chine. Les frais d’échantillon sont déduits dès 100 paires. Le devis final est confirmé par écrit." },
  es: { ready: "En stock · Personalización rápida", quote: "Precio FOB bajo consulta · Prueba desde 2 pares", heading: "Precio FOB orientativo por par", pairs: "pares", note: "Precios orientativos FOB China. El coste de la muestra se descuenta a partir de 100 pares. El precio final se confirma por escrito." },
} as const;

type Props = { code: string; locale: PublicLocale };

export function CardFobReference({ code, locale }: Props) {
  return <div className="card-order-facts">
    <p>{formatFobRange(code, locale) ?? copy[locale].quote}</p>
    {isOwnFactoryCoreStyle(code) && <span className="ready-stock-tag">{copy[locale].ready}</span>}
  </div>;
}

export function FobTierStrip({ code, locale }: Props) {
  const reference = fobReferencePrices[code];
  if (!reference) return null;
  const labels = copy[locale];
  return <div className="fob-tier-strip">
    <strong>{labels.heading}</strong>
    <dl>{reference.tiers.map(({ minQty, priceUsd }, index) => {
      const next = reference.tiers[index + 1];
      return <div key={minQty}>
        <dt>{next ? `${minQty}–${next.minQty - 1}` : `${minQty}+`} {labels.pairs}</dt>
        <dd>{formatUsd(priceUsd, locale)}</dd>
      </div>;
    })}</dl>
    <p>{labels.note}</p>
  </div>;
}
