import reviewedCatalog from "./reviewed-catalog.json" with { type: "json" };
// This registry controls which product pages are published.
const coreProductCodes = Array.from({ length: 31 }, (_, i) => `BQ${String(i + 1).padStart(3, "0")}`);
export const ADDITIONAL_PRODUCT_CODES = new Set([...reviewedCatalog.map(product => product.code), "BQ038", "BQ047", "BQ1009", "BQ-C2627", "BQ-CA67", "BQ-M858", "BQ-LQ059", "BQ-LQ060",
  "BQ-LQ2676", "BQ-LQ069", "BQ-LQ2660", "BQ-LQ068", "BQ-LQ062-1", "BQ-LQ071", "BQ-LQ2678", "BQ-LQ2677", "BQ-LQ238", "BQ-LQ2667-1",
  "BQ-S0921", "BQ-S2663", "BQ-S2672", "BQ-S2576", "BQ-SJ52", "BQ-OX01", "BQ-WK01",
]);
export const PUBLISHED_PRODUCT_CODES = new Set([...coreProductCodes, ...ADDITIONAL_PRODUCT_CODES]);
