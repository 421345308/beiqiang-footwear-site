import type { PublicLocale } from "../lib/public-locales";

export type FobTier = { minQty: number; priceUsd: number };
type FobReference = { receiptSku: string; tiers: readonly FobTier[] };

// Alibaba listing receipts. Preserve the last recorded quantity break for each SKU.
export const fobReferencePrices: Readonly<Partial<Record<string, FobReference>>> = {
  "BQ-LQ2676": { receiptSku: "BQ-LQ2676", tiers: [
    { minQty: 2, priceUsd: 14.90 },
    { minQty: 100, priceUsd: 12.90 },
    { minQty: 300, priceUsd: 11.50 },
  ] },
  "BQ-LQ069": { receiptSku: "BQ-LQ069", tiers: [
    { minQty: 2, priceUsd: 19.90 },
    { minQty: 100, priceUsd: 17.50 },
    { minQty: 300, priceUsd: 15.90 },
  ] },
  "BQ-LQ2660": { receiptSku: "BQ-LQ2660", tiers: [
    { minQty: 2, priceUsd: 19.90 },
    { minQty: 100, priceUsd: 17.50 },
    { minQty: 300, priceUsd: 15.90 },
  ] },
  "BQ-LQ068": { receiptSku: "BQ-LQ068", tiers: [
    { minQty: 2, priceUsd: 16.50 },
    { minQty: 100, priceUsd: 14.50 },
    { minQty: 300, priceUsd: 12.90 },
  ] },
  "BQ-LQ062-1": { receiptSku: "BQ-LQ062-1", tiers: [
    { minQty: 2, priceUsd: 14.90 },
    { minQty: 100, priceUsd: 12.90 },
    { minQty: 300, priceUsd: 11.50 },
  ] },
  "BQ-LQ071": { receiptSku: "BQ-LQ071", tiers: [
    { minQty: 2, priceUsd: 11.90 },
    { minQty: 100, priceUsd: 10.20 },
    { minQty: 300, priceUsd: 8.90 },
  ] },
  "BQ-LQ2678": { receiptSku: "BQ-LQ2678", tiers: [
    { minQty: 2, priceUsd: 14.90 },
    { minQty: 100, priceUsd: 12.90 },
    { minQty: 300, priceUsd: 11.50 },
  ] },
  "BQ-LQ2677": { receiptSku: "BQ-LQ2677", tiers: [
    { minQty: 2, priceUsd: 14.90 },
    { minQty: 100, priceUsd: 12.90 },
    { minQty: 300, priceUsd: 11.50 },
  ] },
  "BQ-LQ238": { receiptSku: "BQ-LQ238", tiers: [
    { minQty: 2, priceUsd: 16.50 },
    { minQty: 100, priceUsd: 14.50 },
    { minQty: 300, priceUsd: 12.90 },
  ] },
  "BQ-LQ2667-1": { receiptSku: "BQ-LQ2667-1", tiers: [
    { minQty: 2, priceUsd: 18.50 },
    { minQty: 100, priceUsd: 16.20 },
    { minQty: 300, priceUsd: 14.50 },
  ] },
  "BQ-LQ2588-1": { receiptSku: "BQ-LQ2588-1", tiers: [
    { minQty: 2, priceUsd: 18.90 },
    { minQty: 50, priceUsd: 16.19 },
    { minQty: 100, priceUsd: 15.03 },
  ] },
  "BQ001": { receiptSku: "BQ001", tiers: [
    { minQty: 2, priceUsd: 11.50 },
    { minQty: 50, priceUsd: 9.00 },
  ] },
  "BQ002": { receiptSku: "BQ002", tiers: [
    { minQty: 2, priceUsd: 11.50 },
    { minQty: 50, priceUsd: 9.00 },
  ] },
  "BQ004": { receiptSku: "BQ004", tiers: [
    { minQty: 2, priceUsd: 9.90 },
    { minQty: 50, priceUsd: 7.18 },
    { minQty: 100, priceUsd: 6.73 },
  ] },
  "BQ005": { receiptSku: "BQ005-W1", tiers: [
    { minQty: 2, priceUsd: 9.90 },
    { minQty: 50, priceUsd: 7.18 },
    { minQty: 100, priceUsd: 6.73 },
  ] },
  "BQ006": { receiptSku: "BQ006-W1", tiers: [
    { minQty: 2, priceUsd: 9.90 },
    { minQty: 50, priceUsd: 7.18 },
    { minQty: 100, priceUsd: 6.73 },
  ] },
  "BQ007": { receiptSku: "BQ007", tiers: [
    { minQty: 2, priceUsd: 9.90 },
    { minQty: 50, priceUsd: 7.18 },
    { minQty: 100, priceUsd: 6.73 },
  ] },
  "BQ008": { receiptSku: "BQ008-W1", tiers: [
    { minQty: 2, priceUsd: 12.00 },
    { minQty: 50, priceUsd: 9.50 },
    { minQty: 100, priceUsd: 9.00 },
  ] },
  "BQ009": { receiptSku: "BQ009", tiers: [
    { minQty: 2, priceUsd: 12.00 },
    { minQty: 50, priceUsd: 9.50 },
    { minQty: 100, priceUsd: 9.00 },
  ] },
  "BQ011": { receiptSku: "BQ011", tiers: [
    { minQty: 2, priceUsd: 9.90 },
    { minQty: 50, priceUsd: 7.18 },
    { minQty: 100, priceUsd: 6.73 },
  ] },
  "BQ014": { receiptSku: "BQ-014", tiers: [
    { minQty: 2, priceUsd: 9.90 },
    { minQty: 50, priceUsd: 7.18 },
    { minQty: 100, priceUsd: 6.73 },
  ] },
  "BQ018": { receiptSku: "BQ018-W1", tiers: [
    { minQty: 2, priceUsd: 11.50 },
    { minQty: 50, priceUsd: 9.50 },
    { minQty: 100, priceUsd: 9.00 },
  ] },
  "BQ019": { receiptSku: "BQ-019", tiers: [
    { minQty: 2, priceUsd: 11.50 },
    { minQty: 50, priceUsd: 9.00 },
  ] },
  "BQ023": { receiptSku: "BQ023", tiers: [
    { minQty: 2, priceUsd: 9.90 },
    { minQty: 50, priceUsd: 7.18 },
    { minQty: 100, priceUsd: 6.73 },
  ] },
  "BQ027": { receiptSku: "BQ027-W1", tiers: [
    { minQty: 2, priceUsd: 9.90 },
    { minQty: 50, priceUsd: 7.18 },
    { minQty: 100, priceUsd: 6.73 },
  ] },
  "BQ028": { receiptSku: "BQ028", tiers: [
    { minQty: 2, priceUsd: 9.90 },
    { minQty: 50, priceUsd: 7.18 },
    { minQty: 100, priceUsd: 6.73 },
  ] },
  "BQ031": { receiptSku: "BQ031-W1", tiers: [
    { minQty: 2, priceUsd: 10.50 },
    { minQty: 50, priceUsd: 8.40 },
    { minQty: 100, priceUsd: 7.80 },
  ] },
  "BQ037": { receiptSku: "BQ037", tiers: [
    { minQty: 2, priceUsd: 11.50 },
    { minQty: 50, priceUsd: 8.40 },
    { minQty: 100, priceUsd: 7.80 },
  ] },
  "BQ051": { receiptSku: "BQ051", tiers: [
    { minQty: 2, priceUsd: 11.50 },
    { minQty: 50, priceUsd: 8.40 },
    { minQty: 100, priceUsd: 7.80 },
  ] },
  "BQ053": { receiptSku: "BQ053", tiers: [
    { minQty: 2, priceUsd: 11.50 },
    { minQty: 50, priceUsd: 8.40 },
    { minQty: 100, priceUsd: 7.80 },
  ] },
};

export function formatUsd(amount: number, locale: PublicLocale) {
  if (locale === "en" || locale === "zh") return `$${amount.toFixed(2)}`;
  return `${amount.toLocaleString(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD`;
}

export function formatFobRange(code: string, locale: PublicLocale) {
  const reference = fobReferencePrices[code];
  if (!reference) return null;
  const prices = reference.tiers.map(tier => tier.priceUsd);
  const band = `${formatUsd(Math.min(...prices), locale)}–${formatUsd(Math.max(...prices), locale)}`;
  return {
    en: `FOB Ref. ${band} / pair`, zh: `FOB 参考 ${band} / 双`,
    de: `FOB-Richtpreis ${band} / Paar`, fr: `Prix indicatif FOB ${band} / paire`,
    es: `Precio FOB orientativo ${band} / par`,
  }[locale];
}
