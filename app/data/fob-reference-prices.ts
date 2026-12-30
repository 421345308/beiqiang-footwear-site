import type { PublicLocale } from "../lib/public-locales";

export type FobTier = { minQty: number; priceUsd: number };
type FobReference = { receiptSku: string; listingId?: string; tiers: readonly FobTier[] };

// Alibaba listing receipts. Preserve the last recorded quantity break for each SKU.
export const fobReferencePrices: Readonly<Partial<Record<string, FobReference>>> = {
  "BQ-S0921": { receiptSku: "BQ-S0921", tiers: [
    { minQty: 2, priceUsd: 10.50 },
    { minQty: 100, priceUsd: 9.50 },
    { minQty: 300, priceUsd: 8.90 },
  ] },
  "BQ-S2663": { receiptSku: "BQ-S2663", tiers: [
    { minQty: 2, priceUsd: 11.50 },
    { minQty: 100, priceUsd: 10.20 },
    { minQty: 300, priceUsd: 9.50 },
  ] },
  "BQ-S2672": { receiptSku: "BQ-S2672", tiers: [
    { minQty: 2, priceUsd: 11.50 },
    { minQty: 100, priceUsd: 10.20 },
    { minQty: 300, priceUsd: 9.50 },
  ] },
  "BQ-S2576": { receiptSku: "BQ-S2576", tiers: [
    { minQty: 2, priceUsd: 13.80 },
    { minQty: 100, priceUsd: 12.40 },
    { minQty: 300, priceUsd: 11.50 },
  ] },
  "BQ-SJ52": { receiptSku: "BQ-SJ52", tiers: [
    { minQty: 2, priceUsd: 11.80 },
    { minQty: 100, priceUsd: 10.60 },
    { minQty: 300, priceUsd: 9.80 },
  ] },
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
  "BQ038": { receiptSku: "BQ038 / M889", listingId: "1601924732369", tiers: [
    { minQty: 2, priceUsd: 9.00 },
    { minQty: 50, priceUsd: 8.40 },
    { minQty: 100, priceUsd: 7.80 },
  ] },
  "BQ047": { receiptSku: "BQ047 / A189", listingId: "10000047208726", tiers: [
    { minQty: 2, priceUsd: 9.00 },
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
  // Exact website listing IDs from 国际站商品.json → formal_fields.file.
  // Every colour/size ladder also matches 双站款号_国际站采购条件.csv (2026-12-02).
  "BQ-9002": { receiptSku: "BQ-9002", listingId: "1602003801096", tiers: [
    { minQty: 2, priceUsd: 11.40 }, { minQty: 50, priceUsd: 11.15 }, { minQty: 100, priceUsd: 10.90 }, { minQty: 1000, priceUsd: 10.08 },
  ] },
  "BQ-C2627": { receiptSku: "BQ-C2627", listingId: "1601969885846", tiers: [
    { minQty: 2, priceUsd: 5.16 }, { minQty: 50, priceUsd: 4.81 }, { minQty: 100, priceUsd: 4.47 },
  ] },
  "BQ-CA67": { receiptSku: "BQ-CA67", listingId: "1601969861694", tiers: [
    { minQty: 2, priceUsd: 3.36 }, { minQty: 50, priceUsd: 3.14 }, { minQty: 100, priceUsd: 2.92 },
  ] },
  "BQ-CS929": { receiptSku: "BQ-CS929", listingId: "1601970118386", tiers: [
    { minQty: 2, priceUsd: 21.27 }, { minQty: 50, priceUsd: 19.85 }, { minQty: 100, priceUsd: 18.44 },
  ] },
  "BQ-L3522": { receiptSku: "BQ-L3522", listingId: "1601969920294", tiers: [
    { minQty: 2, priceUsd: 19.04 }, { minQty: 50, priceUsd: 17.77 }, { minQty: 100, priceUsd: 16.50 },
  ] },
  "BQ-LQ011": { receiptSku: "BQ-LQ011", listingId: "1601975906283", tiers: [
    { minQty: 2, priceUsd: 12.23 }, { minQty: 50, priceUsd: 11.41 }, { minQty: 100, priceUsd: 10.60 },
  ] },
  "BQ-LQ012": { receiptSku: "BQ-LQ012", listingId: "1601975969050", tiers: [
    { minQty: 2, priceUsd: 12.23 }, { minQty: 50, priceUsd: 11.41 }, { minQty: 100, priceUsd: 10.60 },
  ] },
  "BQ-LQ013": { receiptSku: "BQ-LQ013", listingId: "1601975911526", tiers: [
    { minQty: 2, priceUsd: 11.56 }, { minQty: 50, priceUsd: 10.79 }, { minQty: 100, priceUsd: 10.02 },
  ] },
  "BQ-LQ015": { receiptSku: "BQ-LQ015", listingId: "1601975924693", tiers: [
    { minQty: 2, priceUsd: 12.23 }, { minQty: 50, priceUsd: 11.41 }, { minQty: 100, priceUsd: 10.60 },
  ] },
  "BQ-LQ016": { receiptSku: "BQ-LQ016", listingId: "1601975285993", tiers: [
    { minQty: 2, priceUsd: 14.45 }, { minQty: 50, priceUsd: 13.49 }, { minQty: 100, priceUsd: 12.53 },
  ] },
  "BQ-LQ017": { receiptSku: "BQ-LQ017", listingId: "1601975178233", tiers: [
    { minQty: 2, priceUsd: 12.23 }, { minQty: 50, priceUsd: 11.41 }, { minQty: 100, priceUsd: 10.60 },
  ] },
  "BQ-LQ018": { receiptSku: "BQ-LQ018", listingId: "1601974978404", tiers: [
    { minQty: 2, priceUsd: 13.12 }, { minQty: 50, priceUsd: 12.24 }, { minQty: 100, priceUsd: 11.37 },
  ] },
  "BQ-LQ021": { receiptSku: "BQ-LQ021", listingId: "1601974859471", tiers: [
    { minQty: 2, priceUsd: 16.67 }, { minQty: 50, priceUsd: 15.56 }, { minQty: 100, priceUsd: 14.45 },
  ] },
  "BQ-LQ023": { receiptSku: "BQ-LQ023", listingId: "1601974946496", tiers: [
    { minQty: 2, priceUsd: 13.12 }, { minQty: 50, priceUsd: 12.24 }, { minQty: 100, priceUsd: 11.37 },
  ] },
  "BQ-LQ02412": { receiptSku: "BQ-LQ02412", listingId: "1601980268012", tiers: [
    { minQty: 2, priceUsd: 13.02 }, { minQty: 50, priceUsd: 12.15 }, { minQty: 100, priceUsd: 11.29 },
  ] },
  "BQ-LQ02505": { receiptSku: "BQ-LQ02505", listingId: "1601980799940", tiers: [
    { minQty: 2, priceUsd: 13.47 }, { minQty: 50, priceUsd: 12.57 }, { minQty: 100, priceUsd: 11.68 },
  ] },
  "BQ-LQ02507": { receiptSku: "BQ-LQ02507", listingId: "1601973978339", tiers: [
    { minQty: 2, priceUsd: 17.79 }, { minQty: 50, priceUsd: 16.60 }, { minQty: 100, priceUsd: 15.42 },
  ] },
  "BQ-LQ02508": { receiptSku: "BQ-LQ02508", listingId: "1601973995230", tiers: [
    { minQty: 2, priceUsd: 17.34 }, { minQty: 50, priceUsd: 16.19 }, { minQty: 100, priceUsd: 15.03 },
  ] },
  "BQ-LQ02601": { receiptSku: "BQ-LQ02601", listingId: "1601973814505", tiers: [
    { minQty: 2, priceUsd: 8.01 }, { minQty: 50, priceUsd: 7.47 }, { minQty: 100, priceUsd: 6.94 },
  ] },
  "BQ-LQ02602": { receiptSku: "BQ-LQ02602", listingId: "1601973869140", tiers: [
    { minQty: 2, priceUsd: 18.90 }, { minQty: 50, priceUsd: 17.64 }, { minQty: 100, priceUsd: 16.38 },
  ] },
  "BQ-LQ02603": { receiptSku: "BQ-LQ02603", listingId: "1601973784646", tiers: [
    { minQty: 2, priceUsd: 20.01 }, { minQty: 50, priceUsd: 18.68 }, { minQty: 100, priceUsd: 17.34 },
  ] },
  "BQ-LQ029": { receiptSku: "BQ-LQ029", listingId: "1601975754227", tiers: [
    { minQty: 2, priceUsd: 13.12 }, { minQty: 50, priceUsd: 12.24 }, { minQty: 100, priceUsd: 11.37 },
  ] },
  "BQ-LQ032": { receiptSku: "BQ-LQ032", listingId: "1601973736928", tiers: [
    { minQty: 2, priceUsd: 13.12 }, { minQty: 50, priceUsd: 12.24 }, { minQty: 100, priceUsd: 11.37 },
  ] },
  "BQ-LQ0323F": { receiptSku: "BQ-LQ0323F", listingId: "1601980406877", tiers: [
    { minQty: 2, priceUsd: 12.35 }, { minQty: 50, priceUsd: 11.53 }, { minQty: 100, priceUsd: 10.70 },
  ] },
  "BQ-LQ033": { receiptSku: "BQ-LQ033", listingId: "1601973792546", tiers: [
    { minQty: 2, priceUsd: 13.12 }, { minQty: 50, priceUsd: 12.24 }, { minQty: 100, priceUsd: 11.37 },
  ] },
  "BQ-LQ053": { receiptSku: "BQ-LQ053", listingId: "1601973846232", tiers: [
    { minQty: 2, priceUsd: 13.12 }, { minQty: 50, priceUsd: 12.24 }, { minQty: 100, priceUsd: 11.37 },
  ] },
  "BQ-LQ055": { receiptSku: "BQ-LQ055", listingId: "1601973841032", tiers: [
    { minQty: 2, priceUsd: 15.12 }, { minQty: 50, priceUsd: 14.11 }, { minQty: 100, priceUsd: 13.10 },
  ] },
  "BQ-LQ058": { receiptSku: "BQ-LQ058", listingId: "1601973821133", tiers: [
    { minQty: 2, priceUsd: 15.12 }, { minQty: 50, priceUsd: 14.11 }, { minQty: 100, priceUsd: 13.10 },
  ] },
  "BQ-LQ059": { receiptSku: "BQ-LQ059", listingId: "1601972951733", tiers: [
    { minQty: 2, priceUsd: 15.12 }, { minQty: 50, priceUsd: 14.11 }, { minQty: 100, priceUsd: 13.10 },
  ] },
  "BQ-LQ060": { receiptSku: "BQ-LQ060", listingId: "1601972944790", tiers: [
    { minQty: 2, priceUsd: 14.45 }, { minQty: 50, priceUsd: 13.49 }, { minQty: 100, priceUsd: 12.53 },
  ] },
  "BQ-LQ061": { receiptSku: "BQ-LQ061", listingId: "1601972965417", tiers: [
    { minQty: 2, priceUsd: 13.12 }, { minQty: 50, priceUsd: 12.24 }, { minQty: 100, priceUsd: 11.37 },
  ] },
  "BQ-LQ1026": { receiptSku: "BQ-LQ1026", listingId: "1601981444129", tiers: [
    { minQty: 2, priceUsd: 14.59 }, { minQty: 50, priceUsd: 13.62 }, { minQty: 100, priceUsd: 12.65 },
  ] },
  "BQ-LQ117-1": { receiptSku: "BQ-LQ117-1", listingId: "1601980823102", tiers: [
    { minQty: 2, priceUsd: 8.76 }, { minQty: 50, priceUsd: 8.17 }, { minQty: 100, priceUsd: 7.59 },
  ] },
  "BQ-LQ1212": { receiptSku: "BQ-LQ1212", listingId: "1601973808453", tiers: [
    { minQty: 2, priceUsd: 11.56 }, { minQty: 50, priceUsd: 10.79 }, { minQty: 100, priceUsd: 10.02 },
  ] },
  "BQ-LQ213": { receiptSku: "BQ-LQ213", listingId: "1601973876011", tiers: [
    { minQty: 2, priceUsd: 11.56 }, { minQty: 50, priceUsd: 10.79 }, { minQty: 100, priceUsd: 10.02 },
  ] },
  "BQ-LQ2132": { receiptSku: "BQ-LQ2132", listingId: "1601980401860", tiers: [
    { minQty: 2, priceUsd: 11.68 }, { minQty: 50, priceUsd: 10.90 }, { minQty: 100, priceUsd: 10.12 },
  ] },
  "BQ-LQ2413": { receiptSku: "BQ-LQ2413", listingId: "1601976190044", tiers: [
    { minQty: 2, priceUsd: 15.12 }, { minQty: 50, priceUsd: 14.11 }, { minQty: 100, priceUsd: 13.10 },
  ] },
  "BQ-LQ2415": { receiptSku: "BQ-LQ2415", listingId: "1601976088655", tiers: [
    { minQty: 2, priceUsd: 15.12 }, { minQty: 50, priceUsd: 14.11 }, { minQty: 100, priceUsd: 13.10 },
  ] },
  "BQ-LQ2416": { receiptSku: "BQ-LQ2416", listingId: "1601976114323", tiers: [
    { minQty: 2, priceUsd: 17.34 }, { minQty: 50, priceUsd: 16.19 }, { minQty: 100, priceUsd: 15.03 },
  ] },
  "BQ-LQ2418": { receiptSku: "BQ-LQ2418", listingId: "1601979461922", tiers: [
    { minQty: 2, priceUsd: 17.51 }, { minQty: 50, priceUsd: 16.34 }, { minQty: 100, priceUsd: 15.18 },
  ] },
  "BQ-LQ25016": { receiptSku: "BQ-LQ25016", listingId: "1601973730776", tiers: [
    { minQty: 2, priceUsd: 19.56 }, { minQty: 50, priceUsd: 18.26 }, { minQty: 100, priceUsd: 16.96 },
  ] },
  "BQ-LQ25017": { receiptSku: "BQ-LQ25017", listingId: "1601973850058", tiers: [
    { minQty: 2, priceUsd: 19.56 }, { minQty: 50, priceUsd: 18.26 }, { minQty: 100, priceUsd: 16.96 },
  ] },
  "BQ-LQ25021": { receiptSku: "BQ-LQ25021", listingId: "1601973854304", tiers: [
    { minQty: 2, priceUsd: 14.45 }, { minQty: 50, priceUsd: 13.49 }, { minQty: 100, priceUsd: 12.53 },
  ] },
  "BQ-LQ2509": { receiptSku: "BQ-LQ2509", listingId: "1601980840117", tiers: [
    { minQty: 2, priceUsd: 15.27 }, { minQty: 50, priceUsd: 14.25 }, { minQty: 100, priceUsd: 13.23 },
  ] },
  "BQ-LQ2510": { receiptSku: "BQ-LQ2510", listingId: "1601973747919", tiers: [
    { minQty: 2, priceUsd: 15.34 }, { minQty: 50, priceUsd: 14.32 }, { minQty: 100, priceUsd: 13.30 },
  ] },
  "BQ-LQ2559": { receiptSku: "BQ-LQ2559", listingId: "1601975753865", tiers: [
    { minQty: 2, priceUsd: 11.56 }, { minQty: 50, priceUsd: 10.79 }, { minQty: 100, priceUsd: 10.02 },
  ] },
  "BQ-LQ2560": { receiptSku: "BQ-LQ2560", listingId: "1601975826614", tiers: [
    { minQty: 2, priceUsd: 11.56 }, { minQty: 50, priceUsd: 10.79 }, { minQty: 100, priceUsd: 10.02 },
  ] },
  "BQ-LQ2561": { receiptSku: "BQ-LQ2561", listingId: "1601975844350", tiers: [
    { minQty: 2, priceUsd: 16.01 }, { minQty: 50, priceUsd: 14.94 }, { minQty: 100, priceUsd: 13.87 },
  ] },
  "BQ-LQ2572": { receiptSku: "BQ-LQ2572", listingId: "1601974755167", tiers: [
    { minQty: 2, priceUsd: 12.90 }, { minQty: 50, priceUsd: 12.04 }, { minQty: 100, priceUsd: 11.18 },
  ] },
  "BQ-LQ2575": { receiptSku: "BQ-LQ2575", listingId: "1601979969696", tiers: [
    { minQty: 2, priceUsd: 22.00 }, { minQty: 50, priceUsd: 20.53 }, { minQty: 100, priceUsd: 19.07 },
  ] },
  "BQ-LQ2576": { receiptSku: "BQ-LQ2576", listingId: "1601979492425", tiers: [
    { minQty: 2, priceUsd: 13.25 }, { minQty: 50, priceUsd: 12.36 }, { minQty: 100, priceUsd: 11.48 },
  ] },
  "BQ-LQ2579": { receiptSku: "BQ-LQ2579", listingId: "1601979948441", tiers: [
    { minQty: 2, priceUsd: 22.00 }, { minQty: 50, priceUsd: 20.53 }, { minQty: 100, priceUsd: 19.07 },
  ] },
  "BQ-LQ2580": { receiptSku: "BQ-LQ2580", listingId: "1601975631791", tiers: [
    { minQty: 2, priceUsd: 16.01 }, { minQty: 50, priceUsd: 14.94 }, { minQty: 100, priceUsd: 13.87 },
  ] },
  "BQ-LQ2596": { receiptSku: "BQ-LQ2596", listingId: "1601973842356", tiers: [
    { minQty: 2, priceUsd: 17.34 }, { minQty: 50, priceUsd: 16.19 }, { minQty: 100, priceUsd: 15.03 },
  ] },
  "BQ-LQ2598": { receiptSku: "BQ-LQ2598", listingId: "1601973831465", tiers: [
    { minQty: 2, priceUsd: 13.12 }, { minQty: 50, priceUsd: 12.24 }, { minQty: 100, priceUsd: 11.37 },
  ] },
  "BQ-LQ2599-1": { receiptSku: "BQ-LQ2599-1", listingId: "1601973741932", tiers: [
    { minQty: 2, priceUsd: 11.56 }, { minQty: 50, priceUsd: 10.79 }, { minQty: 100, priceUsd: 10.02 },
  ] },
  "BQ-LQ2620": { receiptSku: "BQ-LQ2620", listingId: "1601973661443", tiers: [
    { minQty: 2, priceUsd: 16.01 }, { minQty: 50, priceUsd: 14.94 }, { minQty: 100, priceUsd: 13.87 },
  ] },
  "BQ-LQ2626": { receiptSku: "BQ-LQ2626", listingId: "1601973769589", tiers: [
    { minQty: 2, priceUsd: 13.12 }, { minQty: 50, priceUsd: 12.24 }, { minQty: 100, priceUsd: 11.37 },
  ] },
  "BQ-LQ2633": { receiptSku: "BQ-LQ2633", listingId: "1601973753470", tiers: [
    { minQty: 2, priceUsd: 13.12 }, { minQty: 50, priceUsd: 12.24 }, { minQty: 100, priceUsd: 11.37 },
  ] },
  "BQ-LQ2639": { receiptSku: "BQ-LQ2639", listingId: "1601973586995", tiers: [
    { minQty: 2, priceUsd: 16.67 }, { minQty: 50, priceUsd: 15.56 }, { minQty: 100, priceUsd: 14.45 },
  ] },
  "BQ-LQ2651": { receiptSku: "BQ-LQ2651", listingId: "1601973652504", tiers: [
    { minQty: 2, priceUsd: 14.45 }, { minQty: 50, priceUsd: 13.49 }, { minQty: 100, priceUsd: 12.53 },
  ] },
  "BQ-LQ2652": { receiptSku: "BQ-LQ2652", listingId: "1601973617634", tiers: [
    { minQty: 2, priceUsd: 14.45 }, { minQty: 50, priceUsd: 13.49 }, { minQty: 100, priceUsd: 12.53 },
  ] },
  "BQ-LQ2658": { receiptSku: "BQ-LQ2658", listingId: "1601973663435", tiers: [
    { minQty: 2, priceUsd: 13.12 }, { minQty: 50, priceUsd: 12.24 }, { minQty: 100, priceUsd: 11.37 },
  ] },
  "BQ-LQ2659": { receiptSku: "BQ-LQ2659", listingId: "1601973622603", tiers: [
    { minQty: 2, priceUsd: 13.12 }, { minQty: 50, priceUsd: 12.24 }, { minQty: 100, priceUsd: 11.37 },
  ] },
  "BQ-LQ2772": { receiptSku: "BQ-LQ2772", listingId: "1601980491300", tiers: [
    { minQty: 2, priceUsd: 10.78 }, { minQty: 50, priceUsd: 10.06 }, { minQty: 100, priceUsd: 9.34 },
  ] },
  "BQ-LQ822": { receiptSku: "BQ-LQ822", listingId: "1601979745492", tiers: [
    { minQty: 2, priceUsd: 10.78 }, { minQty: 50, priceUsd: 10.06 }, { minQty: 100, priceUsd: 9.34 },
  ] },
  "BQ-LQ909": { receiptSku: "BQ-LQ909", listingId: "1601980350419", tiers: [
    { minQty: 2, priceUsd: 13.47 }, { minQty: 50, priceUsd: 12.57 }, { minQty: 100, priceUsd: 11.68 },
  ] },
  "BQ-LQ923": { receiptSku: "BQ-LQ923", listingId: "1601980209795", tiers: [
    { minQty: 2, priceUsd: 15.27 }, { minQty: 50, priceUsd: 14.25 }, { minQty: 100, priceUsd: 13.23 },
  ] },
  "BQ-LQ924": { receiptSku: "BQ-LQ924", listingId: "1601981373425", tiers: [
    { minQty: 2, priceUsd: 14.59 }, { minQty: 50, priceUsd: 13.62 }, { minQty: 100, priceUsd: 12.65 },
  ] },
  "BQ-LQ931": { receiptSku: "BQ-LQ931", listingId: "1601980063799", tiers: [
    { minQty: 2, priceUsd: 15.27 }, { minQty: 50, priceUsd: 14.25 }, { minQty: 100, priceUsd: 13.23 },
  ] },
  "BQ-LQ9705": { receiptSku: "BQ-LQ9705", listingId: "1601980506275", tiers: [
    { minQty: 2, priceUsd: 13.47 }, { minQty: 50, priceUsd: 12.57 }, { minQty: 100, priceUsd: 11.68 },
  ] },
  "BQ-LQK502": { receiptSku: "BQ-LQK502", listingId: "1601981328500", tiers: [
    { minQty: 2, priceUsd: 15.27 }, { minQty: 50, priceUsd: 14.25 }, { minQty: 100, priceUsd: 13.23 },
  ] },
  "BQ-LQST-117": { receiptSku: "BQ-LQST-117", listingId: "1601981409773", tiers: [
    { minQty: 2, priceUsd: 8.76 }, { minQty: 50, priceUsd: 8.17 }, { minQty: 100, priceUsd: 7.59 },
  ] },
  "BQ-M858": { receiptSku: "BQ-M858", listingId: "1601969853888", tiers: [
    { minQty: 2, priceUsd: 16.80 }, { minQty: 50, priceUsd: 15.68 }, { minQty: 100, priceUsd: 14.56 },
  ] },
  "BQ003": { receiptSku: "BQ003 / R1218", listingId: "10000043200726", tiers: [
    { minQty: 2, priceUsd: 7.48 }, { minQty: 50, priceUsd: 7.18 }, { minQty: 100, priceUsd: 6.73 },
  ] },
  "BQ010": { receiptSku: "BQ-010", listingId: "1601825160204", tiers: [
    { minQty: 2, priceUsd: 7.48 }, { minQty: 50, priceUsd: 7.18 }, { minQty: 100, priceUsd: 6.73 },
  ] },
  "BQ012": { receiptSku: "BQ-012", listingId: "10000043744505", tiers: [
    { minQty: 2, priceUsd: 7.48 }, { minQty: 50, priceUsd: 7.18 }, { minQty: 100, priceUsd: 6.73 },
  ] },
  "BQ013": { receiptSku: "BQ-013", listingId: "10000043763325", tiers: [
    { minQty: 2, priceUsd: 7.48 }, { minQty: 50, priceUsd: 7.18 }, { minQty: 100, priceUsd: 6.73 },
  ] },
  "BQ015": { receiptSku: "BQ015-W1 / R1811", listingId: "1601939743040", tiers: [
    { minQty: 2, priceUsd: 7.48 }, { minQty: 50, priceUsd: 7.18 }, { minQty: 100, priceUsd: 6.73 },
  ] },
  "BQ016": { receiptSku: "BQ016-W1 / 201", listingId: "1601939608691", tiers: [
    { minQty: 2, priceUsd: 7.48 }, { minQty: 50, priceUsd: 7.18 }, { minQty: 100, priceUsd: 6.73 },
  ] },
  "BQ017": { receiptSku: "BQ-017", listingId: "10000044034049", tiers: [
    { minQty: 2, priceUsd: 7.48 }, { minQty: 50, priceUsd: 7.18 }, { minQty: 100, priceUsd: 6.73 },
  ] },
  "BQ020": { receiptSku: "BQ020 / A218", listingId: "1601839073314", tiers: [
    { minQty: 2, priceUsd: 7.48 }, { minQty: 50, priceUsd: 7.18 }, { minQty: 100, priceUsd: 6.73 },
  ] },
  "BQ021": { receiptSku: "BQ-021", listingId: "1601838963947", tiers: [
    { minQty: 2, priceUsd: 7.48 }, { minQty: 50, priceUsd: 7.18 }, { minQty: 100, priceUsd: 6.73 },
  ] },
  "BQ022": { receiptSku: "BQ-022", listingId: "10000043991998", tiers: [
    { minQty: 2, priceUsd: 7.48 }, { minQty: 50, priceUsd: 7.18 }, { minQty: 100, priceUsd: 6.73 },
  ] },
  "BQ024": { receiptSku: "BQ024 / A830", listingId: "10000044041031", tiers: [
    { minQty: 2, priceUsd: 7.48 }, { minQty: 50, priceUsd: 7.18 }, { minQty: 100, priceUsd: 6.73 },
  ] },
  "BQ025": { receiptSku: "BQ025 / A1689", listingId: "10000044024484", tiers: [
    { minQty: 2, priceUsd: 7.48 }, { minQty: 50, priceUsd: 7.18 }, { minQty: 100, priceUsd: 6.73 },
  ] },
  "BQ026": { receiptSku: "BQ026 / T5828", listingId: "10000044011929", tiers: [
    { minQty: 2, priceUsd: 7.48 }, { minQty: 50, priceUsd: 7.18 }, { minQty: 100, priceUsd: 6.73 },
  ] },
  "BQ029": { receiptSku: "BQ029 / A025", listingId: "1601839062659", tiers: [
    { minQty: 2, priceUsd: 7.48 }, { minQty: 50, priceUsd: 7.18 }, { minQty: 100, priceUsd: 6.73 },
  ] },
  "BQ030": { receiptSku: "BQ030 / A811", listingId: "1601839050756", tiers: [
    { minQty: 2, priceUsd: 7.48 }, { minQty: 50, priceUsd: 7.18 }, { minQty: 100, priceUsd: 6.73 },
  ] },
  "BQ032": { receiptSku: "BQ032 / ZX2212", listingId: "10000046653813", tiers: [
    { minQty: 2, priceUsd: 9.49 }, { minQty: 50, priceUsd: 9.19 }, { minQty: 100, priceUsd: 8.17 },
  ] },
  "BQ033": { receiptSku: "BQ033 / T5503", listingId: "1601924345456", tiers: [
    { minQty: 2, priceUsd: 9.00 }, { minQty: 50, priceUsd: 8.40 }, { minQty: 100, priceUsd: 7.80 },
  ] },
  "BQ034": { receiptSku: "BQ034 / T5505", listingId: "11000037600317", tiers: [
    { minQty: 2, priceUsd: 9.00 }, { minQty: 50, priceUsd: 8.40 }, { minQty: 100, priceUsd: 7.80 },
  ] },
  "BQ035": { receiptSku: "BQ-035 / A001", listingId: "10000046705043", tiers: [
    { minQty: 2, priceUsd: 9.00 }, { minQty: 50, priceUsd: 8.40 }, { minQty: 100, priceUsd: 7.80 },
  ] },
  "BQ036": { receiptSku: "BQ036 / 8025", listingId: "1601924292931", tiers: [
    { minQty: 2, priceUsd: 9.49 }, { minQty: 50, priceUsd: 9.19 }, { minQty: 100, priceUsd: 9.09 },
  ] },
  "BQ039": { receiptSku: "BQ039 / 155", listingId: "1601924755368", tiers: [
    { minQty: 2, priceUsd: 9.00 }, { minQty: 50, priceUsd: 8.40 }, { minQty: 100, priceUsd: 7.80 },
  ] },
  "BQ042": { receiptSku: "BQ042 / 206", listingId: "10000047166193", tiers: [
    { minQty: 2, priceUsd: 9.00 }, { minQty: 50, priceUsd: 8.40 }, { minQty: 100, priceUsd: 7.80 },
  ] },
  "BQ043": { receiptSku: "BQ043 / 8008", listingId: "10000047175212", tiers: [
    { minQty: 2, priceUsd: 9.00 }, { minQty: 50, priceUsd: 8.40 }, { minQty: 100, priceUsd: 7.80 },
  ] },
  "BQ044": { receiptSku: "BQ044 / 811", listingId: "10000047221334", tiers: [
    { minQty: 2, priceUsd: 9.00 }, { minQty: 50, priceUsd: 8.40 }, { minQty: 100, priceUsd: 7.80 },
  ] },
  "BQ048": { receiptSku: "BQ048 / A212", listingId: "10000047198577", tiers: [
    { minQty: 2, priceUsd: 9.00 }, { minQty: 50, priceUsd: 8.40 }, { minQty: 100, priceUsd: 7.80 },
  ] },
  "BQ050": { receiptSku: "BQ050 / A828", listingId: "10000047196608", tiers: [
    { minQty: 2, priceUsd: 9.00 }, { minQty: 50, priceUsd: 8.40 }, { minQty: 100, priceUsd: 7.80 },
  ] },
  "BQ052": { receiptSku: "BQ052 / 9212", listingId: "10000047201716", tiers: [
    { minQty: 2, priceUsd: 9.00 }, { minQty: 50, priceUsd: 8.40 }, { minQty: 100, priceUsd: 7.80 },
  ] },
  "BQ060": { receiptSku: "BQ060 / A350", listingId: "10000047396313", tiers: [
    { minQty: 2, priceUsd: 9.00 }, { minQty: 50, priceUsd: 8.40 }, { minQty: 100, priceUsd: 7.80 },
  ] },
  "BQ061": { receiptSku: "BQ061 / AA811", listingId: "10000047356491", tiers: [
    { minQty: 2, priceUsd: 9.00 }, { minQty: 50, priceUsd: 8.40 }, { minQty: 100, priceUsd: 7.80 },
  ] },
  "BQ1003": { receiptSku: "BQ1003-A", listingId: "1601943312845", tiers: [
    { minQty: 2, priceUsd: 15.76 }, { minQty: 50, priceUsd: 14.71 }, { minQty: 100, priceUsd: 13.66 },
  ] },
  "BQ1005": { receiptSku: "BQ1005-A", listingId: "1601943335751", tiers: [
    { minQty: 2, priceUsd: 12.89 }, { minQty: 50, priceUsd: 12.03 }, { minQty: 100, priceUsd: 11.17 },
  ] },
  "BQ1009": { receiptSku: "BQ1009-C", listingId: "1601943520149", tiers: [
    { minQty: 2, priceUsd: 10.14 }, { minQty: 50, priceUsd: 9.46 }, { minQty: 100, priceUsd: 8.79 },
  ] },
  "BQ1013": { receiptSku: "BQ1013-A", listingId: "1601943542214", tiers: [
    { minQty: 2, priceUsd: 15.31 }, { minQty: 50, priceUsd: 14.29 }, { minQty: 100, priceUsd: 13.27 },
  ] },
  "BQ1017": { receiptSku: "BQ1017-A", listingId: "1601943484872", tiers: [
    { minQty: 2, priceUsd: 9.01 }, { minQty: 50, priceUsd: 8.41 }, { minQty: 100, priceUsd: 7.81 },
  ] },
  "BQ1021": { receiptSku: "BQ1021-A", listingId: "1601943593293", tiers: [
    { minQty: 2, priceUsd: 10.82 }, { minQty: 50, priceUsd: 10.09 }, { minQty: 100, priceUsd: 9.37 },
  ] },
  "BQ1029": { receiptSku: "BQ1029-A", listingId: "1601943544741", tiers: [
    { minQty: 2, priceUsd: 7.41 }, { minQty: 50, priceUsd: 6.92 }, { minQty: 100, priceUsd: 6.42 },
  ] },
  "BQ1031": { receiptSku: "BQ1031-A", listingId: "1601943665060", tiers: [
    { minQty: 2, priceUsd: 7.86 }, { minQty: 50, priceUsd: 7.34 }, { minQty: 100, priceUsd: 6.81 },
  ] },
  "BQ1032": { receiptSku: "BQ1032-A", listingId: "1601943665138", tiers: [
    { minQty: 2, priceUsd: 8.53 }, { minQty: 50, priceUsd: 7.96 }, { minQty: 100, priceUsd: 7.40 },
  ] },
  "BQ1035": { receiptSku: "BQ1035-A", listingId: "1601943568763", tiers: [
    { minQty: 2, priceUsd: 12.80 }, { minQty: 50, priceUsd: 11.94 }, { minQty: 100, priceUsd: 11.09 },
  ] },
  "BQ1036": { receiptSku: "BQ1036-A", listingId: "1601943627431", tiers: [
    { minQty: 2, priceUsd: 7.86 }, { minQty: 50, priceUsd: 7.34 }, { minQty: 100, priceUsd: 6.81 },
  ] },
  "BQ1038": { receiptSku: "BQ1038-A", listingId: "1601943620588", tiers: [
    { minQty: 2, priceUsd: 7.86 }, { minQty: 50, priceUsd: 7.34 }, { minQty: 100, priceUsd: 6.81 },
  ] },
  "BQ1040": { receiptSku: "BQ1040-A", listingId: "1601943686274", tiers: [
    { minQty: 2, priceUsd: 6.29 }, { minQty: 50, priceUsd: 5.87 }, { minQty: 100, priceUsd: 5.45 },
  ] },
  "BQ1041": { receiptSku: "BQ1041-A", listingId: "1601943614836", tiers: [
    { minQty: 2, priceUsd: 9.43 }, { minQty: 50, priceUsd: 8.80 }, { minQty: 100, priceUsd: 8.17 },
  ] },
  "BQ1043": { receiptSku: "BQ1043-A", listingId: "1601943607904", tiers: [
    { minQty: 2, priceUsd: 7.86 }, { minQty: 50, priceUsd: 7.34 }, { minQty: 100, priceUsd: 6.81 },
  ] },
  "BQ1045": { receiptSku: "BQ1045-A", listingId: "1601943687504", tiers: [
    { minQty: 2, priceUsd: 2.92 }, { minQty: 50, priceUsd: 2.73 }, { minQty: 100, priceUsd: 2.53 },
  ] },
  "BQ1046": { receiptSku: "BQ1046-A", listingId: "1601943660658", tiers: [
    { minQty: 2, priceUsd: 8.31 }, { minQty: 50, priceUsd: 7.76 }, { minQty: 100, priceUsd: 7.20 },
  ] },
  "BQ1047": { receiptSku: "BQ1047-A", listingId: "1601943670678", tiers: [
    { minQty: 2, priceUsd: 11.23 }, { minQty: 50, priceUsd: 10.48 }, { minQty: 100, priceUsd: 9.73 },
  ] },
  "BQ1048": { receiptSku: "BQ1048-A", listingId: "1601943649788", tiers: [
    { minQty: 2, priceUsd: 8.08 }, { minQty: 50, priceUsd: 7.55 }, { minQty: 100, priceUsd: 7.01 },
  ] },
  "BQ1049": { receiptSku: "BQ1049-A", listingId: "1601943633918", tiers: [
    { minQty: 2, priceUsd: 7.86 }, { minQty: 50, priceUsd: 7.34 }, { minQty: 100, priceUsd: 6.81 },
  ] },
  "BQ1050": { receiptSku: "BQ1050-A", listingId: "1601943774082", tiers: [
    { minQty: 2, priceUsd: 9.66 }, { minQty: 50, priceUsd: 9.01 }, { minQty: 100, priceUsd: 8.37 },
  ] },
  "BQ1051": { receiptSku: "BQ1051-A", listingId: "1601943653819", tiers: [
    { minQty: 2, priceUsd: 18.41 }, { minQty: 50, priceUsd: 17.18 }, { minQty: 100, priceUsd: 15.95 },
  ] },
  "BQ1052": { receiptSku: "BQ1052-A", listingId: "1601943742273", tiers: [
    { minQty: 2, priceUsd: 5.17 }, { minQty: 50, priceUsd: 4.82 }, { minQty: 100, priceUsd: 4.48 },
  ] },
  "BQ1053": { receiptSku: "BQ1053-A", listingId: "1601943687648", tiers: [
    { minQty: 2, priceUsd: 6.51 }, { minQty: 50, priceUsd: 6.08 }, { minQty: 100, priceUsd: 5.65 },
  ] },
  "BQ1055": { receiptSku: "BQ1055-A", listingId: "1601943672753", tiers: [
    { minQty: 2, priceUsd: 8.98 }, { minQty: 50, priceUsd: 8.38 }, { minQty: 100, priceUsd: 7.79 },
  ] },
  "BQ1056": { receiptSku: "BQ1056-A", listingId: "1601943775160", tiers: [
    { minQty: 2, priceUsd: 7.86 }, { minQty: 50, priceUsd: 7.34 }, { minQty: 100, priceUsd: 6.81 },
  ] },
  "BQ1057": { receiptSku: "BQ1057-A", listingId: "1601943768215", tiers: [
    { minQty: 2, priceUsd: 9.43 }, { minQty: 50, priceUsd: 8.80 }, { minQty: 100, priceUsd: 8.17 },
  ] },
  "BQ1058": { receiptSku: "BQ1058-A", listingId: "1601943793113", tiers: [
    { minQty: 2, priceUsd: 9.43 }, { minQty: 50, priceUsd: 8.80 }, { minQty: 100, priceUsd: 8.17 },
  ] },
  "BQ1059": { receiptSku: "BQ1059-A", listingId: "1601943790138", tiers: [
    { minQty: 2, priceUsd: 6.74 }, { minQty: 50, priceUsd: 6.29 }, { minQty: 100, priceUsd: 5.84 },
  ] },
  "BQ1060": { receiptSku: "BQ1060-A", listingId: "1601943755354", tiers: [
    { minQty: 2, priceUsd: 9.43 }, { minQty: 50, priceUsd: 8.80 }, { minQty: 100, priceUsd: 8.17 },
  ] },
  "BQ1063": { receiptSku: "BQ1063-A", listingId: "1601943653995", tiers: [
    { minQty: 2, priceUsd: 9.21 }, { minQty: 50, priceUsd: 8.59 }, { minQty: 100, priceUsd: 7.98 },
  ] },
  "BQ1065": { receiptSku: "BQ1065-A", listingId: "1601943738486", tiers: [
    { minQty: 2, priceUsd: 4.49 }, { minQty: 50, priceUsd: 4.19 }, { minQty: 100, priceUsd: 3.90 },
  ] },
  "BQ1066": { receiptSku: "BQ1066-A", listingId: "1601943734532", tiers: [
    { minQty: 2, priceUsd: 8.08 }, { minQty: 50, priceUsd: 7.55 }, { minQty: 100, priceUsd: 7.01 },
  ] },
  "BQ-OX01": { receiptSku: "BQ-OX01", listingId: "1602061089080", tiers: [
    { minQty: 50, priceUsd: 9.90 }, { minQty: 100, priceUsd: 9.20 }, { minQty: 300, priceUsd: 8.60 },
  ] },
  "BQ-WK01": { receiptSku: "BQ-WK01", listingId: "1602061092072", tiers: [
    { minQty: 50, priceUsd: 10.50 }, { minQty: 100, priceUsd: 9.80 }, { minQty: 300, priceUsd: 9.20 },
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
