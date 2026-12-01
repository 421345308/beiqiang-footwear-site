import catalogImages from "./catalog-images.json" with { type: "json" };
import type { CollectionSlug, Product } from "./products.ts";

type VerifiedProductInput = Omit<Product, "slug" | "images" | "tier" | "buyerFit" | "highlights" | "confirmBeforeQuote" | "collections"> & {
  collections?: CollectionSlug[];
  highlights?: string[];
  confirmBeforeQuote?: string[];
};

const commonConfirm = [
  "Order quantity and size ratio",
  "Current color availability",
  "Packing and target timing",
];

function buildProduct(input: VerifiedProductInput): Product {
  const slug = input.code.toLowerCase();
  const files = (catalogImages as Record<string, string[]>)[slug];
  if (!files) throw new Error(`Missing generated image manifest entry for ${slug}. Run npm run catalog:sync.`);
  return {
    ...input,
    slug,
    collections: input.collections ?? (input.closure === "Slip-On" ? ["knit-slip-on"] : ["breathable-lace-up"]),
    tier: "New",
    buyerFit: input.group.includes("Kids")
      ? "Kids-footwear importers, wholesalers and channel buyers"
      : "Footwear importers, wholesalers, marketplace sellers and brand buyers",
    highlights: input.highlights ?? [input.upper, `${input.closure} construction`, `${input.colors.length} reviewed color directions`],
    confirmBeforeQuote: input.confirmBeforeQuote ?? ["Lining and exact material execution", ...commonConfirm],
    images: files.map((name) => `/catalog/${slug}/${name}.jpg`),
  };
}

export const verifiedProducts: Product[] = [
  buildProduct({ code: "BQ032", sourceModel: "BQ032", name: "Regular-Fit Large-Size Knit Lace-Up Walking Shoes", shortDescription: "Regular-fit knit lace-up direction with an extended EU 38-47 size range.", group: "Large Size Casual Walking Shoes", closure: "Lace-Up", upper: "Knitted textile upper", sole: "Material confirmed before quotation", size: "EU 38-47", colors: ["Apricot", "Blue", "White", "Grey", "Black White", "All Black"], fitEvidence: "regular_fit", alibabaProductId: "10000046653813" }),
  buildProduct({ code: "BQ038", sourceModel: "BQ038", name: "Chunky Knit Lace-Up Casual Shoes", shortDescription: "Chunky knit lace-up style with selected fleece-lined variants.", group: "Seasonal Knit Casual Shoes", closure: "Lace-Up", upper: "Knitted textile upper", sole: "EVA sole", size: "EU 35-45", colors: ["Black White", "White", "All Black", "Black White Fleece", "All Black Fleece"], fitEvidence: "regular_fit", alibabaProductId: "1601924732369" }),
  buildProduct({ code: "BQ039", sourceModel: "BQ039", name: "High-Top Stretch-Knit Slip-On Casual Shoes", shortDescription: "Stretch-knit sock profile with a segmented sole appearance.", group: "High Top Sock Casual Shoes", closure: "Slip-On", upper: "Stretch knitted textile upper", sole: "Segmented foamed sole", size: "EU 35-45", colors: ["Black", "Red"], fitEvidence: "regular_fit", alibabaProductId: "1601924755368" }),
  buildProduct({ code: "BQ040", sourceModel: "BQ040", name: "MD-Sole Knit Slip-On Casual Shoes", shortDescription: "Men's knit slip-on direction with a segmented MD foam sole.", group: "Men Slip-On Casual Shoes", closure: "Slip-On", upper: "Knitted textile upper", sole: "MD foam sole", size: "EU 39-45", colors: ["Black White", "Grey", "All Black"], fitEvidence: "regular_fit", alibabaProductId: "1601924792152" }),
  buildProduct({ code: "BQ041", sourceModel: "BQ041", name: "Kids Knit Slip-On Walking Shoes", shortDescription: "Kids easy-on walking direction with three photographed color combinations.", group: "Kids Slip-On Walking Shoes", closure: "Slip-On", upper: "Knitted textile upper", sole: "Foamed cushion sole", size: "EU 31-40", colors: ["Black White Gold", "Royal Blue Gold", "Purple Gold"], fitEvidence: "regular_fit", alibabaProductId: "10000047127570" }),
  buildProduct({ code: "BQ042", sourceModel: "BQ042", name: "Knit Lace-Up Cushion Casual Shoes", shortDescription: "Knit lace-up casual direction with a cushioned sole profile.", group: "Knit Lace-Up Casual Shoes", closure: "Lace-Up", upper: "Knitted textile upper", sole: "Rubber-plastic sole", size: "EU 35-45", colors: ["Black White", "Beige", "All Black"], fitEvidence: "regular_fit", alibabaProductId: "10000047166193" }),
  buildProduct({ code: "BQ043", sourceModel: "BQ043", name: "Chunky EVA Knit Lace-Up Casual Shoes", shortDescription: "Thick-sole knit lace-up direction with four neutral colors.", group: "Chunky Knit Casual Shoes", closure: "Lace-Up", upper: "Knitted textile upper", sole: "EVA sole", size: "EU 35-45", colors: ["Grey", "Black White", "White", "All Black"], fitEvidence: "regular_fit", alibabaProductId: "10000047175212" }),
  buildProduct({ code: "BQ044", sourceModel: "BQ044", name: "Low-Profile Knit Lace-Up Casual Shoes", shortDescription: "Low-profile knit lace-up style with six reviewed color directions.", group: "Breathable Knit Casual Shoes", closure: "Lace-Up", upper: "Knitted textile upper", sole: "Rubber-plastic sole", size: "EU 35-45", colors: ["Black White", "All Black", "White Grey", "White Green", "White Purple", "White Pink"], fitEvidence: "regular_fit", alibabaProductId: "10000047221334" }),
  buildProduct({ code: "BQ045", sourceModel: "BQ045", name: "Men's High-Top Knit Sock Casual Shoes", shortDescription: "Men's high-top sock direction in three dark commercial colors.", group: "Men High Top Sock Casual Shoes", closure: "Slip-On", upper: "High-top knitted textile upper", sole: "Rubber-plastic EVA sole", size: "EU 39-45", colors: ["Black White", "All Black", "Black Gold"], fitEvidence: "regular_fit", alibabaProductId: "10000047160193" }),
  buildProduct({ code: "BQ046", sourceModel: "BQ046", name: "High-Top Knit Sock EVA Casual Shoes", shortDescription: "High-top knit sock profile across EU 35-45.", group: "High Top Sock Casual Shoes", closure: "Slip-On", upper: "High-top knitted textile upper", sole: "Rubber-plastic EVA sole", size: "EU 35-45", colors: ["Black White", "All Black", "Red"], fitEvidence: "regular_fit", alibabaProductId: "10000047187673" }),
  buildProduct({ code: "BQ047", sourceModel: "BQ047", name: "Men's High-Top Knit Slip-On Casual Shoes", shortDescription: "Men's high-top easy-on style with two black-led sole directions.", group: "Men High Top Slip-On Casual Shoes", closure: "Slip-On", upper: "High-top knitted textile upper", sole: "Rubber-plastic EVA sole", size: "EU 39-45", colors: ["Black White", "Black Black"], fitEvidence: "regular_fit", alibabaProductId: "10000047208726" }),
  buildProduct({ code: "BQ048", sourceModel: "BQ048", name: "Knit Slip-On Casual Shoes with Fleece Options", shortDescription: "Knit easy-on family with regular and selected fleece-lined directions.", group: "Seasonal Knit Slip-On Shoes", closure: "Slip-On", upper: "Knitted textile upper", sole: "Rubber-plastic sole", size: "EU 35-45", colors: ["Black White", "All Black", "Grey", "White", "White Blue", "Black Blue", "Black White Fleece", "All Black Fleece"], fitEvidence: "regular_fit", alibabaProductId: "10000047198577" }),
  buildProduct({ code: "BQ049", sourceModel: "BQ049", name: "Athletic Knit Lace-Up Casual Shoes", shortDescription: "Athletic-look knit lace-up style with five color directions.", group: "Athletic Knit Casual Shoes", closure: "Lace-Up", upper: "Knitted textile upper", sole: "Rubber-plastic sole", size: "EU 35-45", colors: ["Grey", "Black White", "White", "All Black", "Pink (EU 35-40)"], fitEvidence: "regular_fit", alibabaProductId: "10000047220568" }),
  buildProduct({ code: "BQ050", sourceModel: "BQ050", name: "Lightweight Knit Lace-Up Casual Shoes", shortDescription: "Lightweight knit lace-up direction with six reviewed color options.", group: "Lightweight Knit Casual Shoes", closure: "Lace-Up", upper: "Knitted textile upper", sole: "Rubber-plastic sole", size: "EU 35-45", colors: ["Black White", "All Black", "Grey", "Red", "Off White", "Pink (EU 35-40)"], fitEvidence: "regular_fit", alibabaProductId: "10000047196608" }),
  buildProduct({ code: "BQ051", sourceModel: "BQ051", name: "Segmented Rubber-Sole Knit Slip-On Shoes", shortDescription: "Knit slip-on style with a segmented rubber sole appearance.", group: "Knit Slip-On Casual Shoes", closure: "Slip-On", upper: "Knitted textile upper", sole: "Rubber sole", size: "EU 35-45", colors: ["Black White", "All Black", "Grey"], fitEvidence: "regular_fit", alibabaProductId: "10000047216427" }),
  buildProduct({ code: "BQ052", sourceModel: "BQ052", name: "Bubble-EVA Knit Lace-Up Casual Shoes", shortDescription: "Regular-fit knit lace-up style with an extended EU 38-47 size range.", group: "Large Size Knit Casual Shoes", closure: "Lace-Up", upper: "Knitted textile upper", sole: "EVA sole", size: "EU 38-47", colors: ["White", "Apricot", "Black Apricot", "All Black"], fitEvidence: "regular_fit", alibabaProductId: "10000047201716" }),
  buildProduct({ code: "BQ053", sourceModel: "BQ053", name: "High-Top Elastic-Knit Sock Casual Shoes", shortDescription: "Elastic-knit sock profile with regular and selected fleece-lined directions.", group: "Seasonal High Top Sock Shoes", closure: "Slip-On", upper: "Elastic knitted textile upper", sole: "PU sole", size: "EU 35-45", colors: ["Black White", "All Black", "Black White Fleece", "All Black Fleece"], fitEvidence: "regular_fit", alibabaProductId: "10000047307924" }),
  buildProduct({ code: "BQ059", sourceModel: "BQ059", name: "High-Top Knit Sock Casual Shoes", shortDescription: "High-top knit sock direction in two black-led colors.", group: "High Top Sock Casual Shoes", closure: "Slip-On", upper: "Knitted textile upper", sole: "Foamed cushion sole", size: "EU 35-45", colors: ["Black White", "All Black"], fitEvidence: "regular_fit", alibabaProductId: "10000047392343" }),
  buildProduct({ code: "BQ060", sourceModel: "BQ060", name: "Knit Lace-Up Casual Walking Shoes", shortDescription: "Knit lace-up walking direction with three neutral commercial colors.", group: "Knit Casual Walking Shoes", closure: "Lace-Up", upper: "Knitted textile upper", sole: "Rubber-plastic sole", size: "EU 35-45", colors: ["Black White", "All Black", "Off White"], fitEvidence: "regular_fit", alibabaProductId: "10000047396313" }),
  buildProduct({ code: "BQ061", sourceModel: "BQ061", name: "Lightweight Knit Lace-Up Walking Shoes", shortDescription: "Lightweight knit lace-up walking direction with four photographed colors.", group: "Lightweight Knit Walking Shoes", closure: "Lace-Up", upper: "Knitted textile upper", sole: "Foamed cushion sole", size: "EU 35-45", colors: ["Floating Gold", "Plant Grey", "Spring Green", "Cool White"], fitEvidence: "regular_fit", alibabaProductId: "10000047356491" }),
];
