import reviewedCatalog from "./reviewed-catalog.json" with { type: "json" };
import colourMedia from "./product-colour-media.json" with { type: "json" };
import catalogImages from "./catalog-images.json" with { type: "json" };
import productLinkOverrides from "./product-link-overrides.json" with { type: "json" };
import { supplementaryProducts } from "./catalog-extension.ts";
import { verifiedProducts } from "./verified-products.ts";
import { requiresSampleCheck } from "./sample-availability.ts";
import { publicProductFact } from "../lib/public-product-facts.ts";
import {
  type CatalogDirection,
  productMatchesCatalogDirection,
} from "../lib/catalog-filtering.ts";

export type CollectionSlug =
  | "wide-toe-box"
  | "knit-slip-on"
  | "breathable-lace-up"
  | "high-top-shoes"
  | "kids-shoes"
  | "extended-size-shoes"
  | "fleece-lined-shoes"
  | "clogs-and-vented-shoes"
  | "mule-shoes" | "casual-sneakers" | "loafers-and-derbies" | "ankle-boots" | "slide-sandals" | "mary-jane-shoes";

export type Product = {
  code: string;
  slug: string;
  sourceModel: string;
  name: string;
  localizedNames?: Partial<Record<"de" | "fr" | "es", string>>;
  shortDescription: string;
  group: string;
  closure: "Slip-On" | "Lace-Up" | "Zip-Up" | "Dial" | "Hook & Loop" | "Toggle";
  upper: string;
  sole: string;
  size: string;
  sizeNote?: string;
  colors: string[];
  collections: CollectionSlug[];
  fitEvidence?: "wide_toe_verified" | "regular_fit" | "unconfirmed";
  tier: "A" | "B" | "C" | "D" | "E" | "New";
  buyerFit: string;
  highlights: string[];
  confirmBeforeQuote: string[];
  images: string[];
  alibabaProductId?: string;
};

function images(slug: string) {
  const files = (catalogImages as Record<string, string[]>)[slug];
  if (!files)
    throw new Error(
      `Missing generated image manifest entry for ${slug}. Run npm run catalog:sync.`,
    );
  return files.map((name) => `/catalog/${slug}/${name}.jpg`);
}

const commonConfirm = [
  "Order quantity and size ratio",
  "Current color availability",
  "Packing and target timing",
];
const unconfirmedSole = "";

const originalProducts: Product[] = [
  {
    code: "BQ001",
    slug: "bq001",
    sourceModel: "BQ001",
    name: "Wide Toe Box Knit Slip-On Walking Shoes",
    shortDescription:
      "Roomy-toe knit slip-on direction for comfort-footwear sourcing.",
    group: "Wide Toe Box Walking Shoes",
    closure: "Slip-On",
    upper: "Knitted textile upper",
    sole: "EVA",
    size: "EU 36-45",
    colors: ["Black White", "All Black", "White"],
    collections: ["wide-toe-box", "knit-slip-on"],
    fitEvidence: "wide_toe_verified",
    tier: "B",
    buyerFit: "Comfort-footwear importers and wholesalers",
    highlights: [
      "Verified wide toe box shape",
      "Easy slip-on construction",
      "Three neutral color directions",
    ],
    confirmBeforeQuote: commonConfirm,
    images: images("bq001"),
    alibabaProductId: "10000042821848",
  },
  {
    code: "BQ002",
    slug: "bq002",
    sourceModel: "BQ002",
    name: "Extra Wide Toe Box Knit Slip-On Walking Shoes",
    shortDescription:
      "Extra-roomy grey knit range for wide-fit comfort assortments.",
    group: "Wide Toe Box Walking Shoes",
    closure: "Slip-On",
    upper: "Knitted textile upper",
    sole: "EVA",
    size: "EU 36-45",
    colors: ["Grey White", "Grey Black", "Grey Khaki"],
    collections: ["wide-toe-box", "knit-slip-on"],
    fitEvidence: "wide_toe_verified",
    tier: "B",
    buyerFit: "Wide-fit footwear and online-channel buyers",
    highlights: [
      "Verified wide toe box shape",
      "Grey-led color assortment",
      "Easy slip-on construction",
    ],
    confirmBeforeQuote: commonConfirm,
    images: images("bq002"),
    alibabaProductId: "10000042896165",
  },
  {
    code: "BQ003",
    slug: "bq003",
    sourceModel: "BQ003",
    name: "Summer Stretch-Fabric Lace-Up Casual Shoes",
    shortDescription:
      "Light, open-knit lace-up style for summer casual assortments.",
    group: "Breathable Knit Casual Shoes",
    closure: "Lace-Up",
    upper: "Stretch fabric upper",
    sole: "EVA sole",
    size: "EU 35-45",
    colors: ["White", "Grey", "Pink", "Black White", "All Black"],
    collections: ["breathable-lace-up"],
    tier: "D",
    buyerFit: "Summer footwear wholesalers and online sellers",
    highlights: [
      "Confirmed stretch-fabric upper",
      "Mesh lining recorded in the product package",
      "Five color directions",
    ],
    confirmBeforeQuote: ["Exact material execution for the selected order", ...commonConfirm],
    images: images("bq003"),
    alibabaProductId: "10000043200726",
  },
  {
    code: "BQ004",
    slug: "bq004",
    sourceModel: "BQ004",
    name: "Lightweight Knit Slip-On Casual Shoes",
    shortDescription:
      "Flexible easy-on knit style for marketplace assortment testing.",
    group: "Breathable Knit Casual Shoes",
    closure: "Slip-On",
    upper: "Knitted stretch-fabric upper",
    sole: "EVA sole",
    size: "EU 35-45",
    colors: [
      "Grey Black",
      "Light Blue",
      "Orange Black",
      "Black White",
      "All Black",
    ],
    collections: ["knit-slip-on"],
    tier: "B",
    buyerFit: "Marketplace sellers and lightweight-casual buyers",
    highlights: [
      "Source image shows about 177g per shoe",
      "Mesh lining recorded in Alibaba trunk",
      "Five color directions",
    ],
    confirmBeforeQuote: ["Exact material execution for the selected order", ...commonConfirm],
    images: images("bq004"),
    alibabaProductId: "10000043201799",
  },
  {
    code: "BQ005",
    slug: "bq005",
    sourceModel: "BQ005",
    name: "Summer Hollow-Knit Lace-Up Walking Shoes",
    shortDescription:
      "Breathable lace-up direction for men and women casual ranges.",
    group: "Breathable Knit Casual Shoes",
    closure: "Lace-Up",
    upper: "Hollow-knit stretch-fabric upper",
    sole: "EVA sole",
    size: "EU 35-45",
    colors: ["Black", "Grey", "Pink", "White"],
    collections: ["breathable-lace-up"],
    tier: "C",
    buyerFit: "Summer casual importers and online sellers",
    highlights: [
      "Open-knit upper appearance",
      "Mesh lining recorded in Alibaba trunk",
      "Four color directions",
    ],
    confirmBeforeQuote: ["Exact material execution for the selected order", ...commonConfirm],
    images: images("bq005"),
    alibabaProductId: "1601815020244",
  },
  {
    code: "BQ006",
    slug: "bq006",
    sourceModel: "BQ006",
    name: "Autumn Winter Chunky Knit Lace-Up Shoes",
    shortDescription:
      "Chunky lace-up style with regular and selected fleece-lined options.",
    group: "Winter Casual Walking Shoes",
    closure: "Lace-Up",
    upper: "Knitted textile upper",
    sole: "EVA sole",
    size: "EU 35-45",
    colors: [
      "Black White",
      "White Grey",
      "All Black",
      "All White",
      "White Green",
      "White Purple",
      "White Pink",
    ],
    collections: ["breathable-lace-up"],
    tier: "D",
    buyerFit: "Autumn and winter casual-footwear buyers",
    highlights: [
      "Chunky sole profile",
      "EVA sole recorded in the source package",
      "Seven color directions",
    ],
    confirmBeforeQuote: [
      "Fleece option by selected color",
      "Lining material and exact upper composition",
      "Exact material execution for the selected order",
      ...commonConfirm,
    ],
    images: images("bq006"),
    alibabaProductId: "10000043734620",
  },
  {
    code: "BQ007",
    slug: "bq007",
    sourceModel: "BQ007",
    name: "Breathable Textile Slip-On Walking Shoes",
    shortDescription:
      "Easy-on walking style with elastic-lace appearance and five colors.",
    group: "Slip-On Walking Shoes",
    closure: "Slip-On",
    upper: "Knitted textile upper",
    sole: "EVA + PEBA foamed sole structure",
    size: "EU 35-45",
    colors: ["White", "All Black", "Black White", "White Khaki", "Orange"],
    collections: ["knit-slip-on"],
    tier: "C",
    buyerFit: "Casual-walking importers and wholesalers",
    highlights: [
      "EVA + PEBA foamed structure recorded in the source package",
      "Elastic-lace appearance",
      "Five color directions",
    ],
    confirmBeforeQuote: ["Exact foam execution for the selected order", ...commonConfirm],
    images: images("bq007"),
    alibabaProductId: "1601825070472",
  },
  {
    code: "BQ008",
    slug: "bq008",
    sourceModel: "BQ008",
    name: "Mesh Thick-Sole Athletic Sneakers",
    shortDescription:
      "Lace-up mesh athletic style supporting a broader sport-casual range.",
    group: "Athletic Walking Shoes",
    closure: "Lace-Up",
    upper: "Mesh textile upper",
    sole: unconfirmedSole,
    size: "EU 36-45",
    colors: ["Black White", "Grey Green", "White Black", "All Black"],
    collections: ["breathable-lace-up"],
    tier: "E",
    buyerFit: "Athletic-casual wholesalers and online sellers",
    highlights: [
      "Thick sole silhouette",
      "Four color directions",
      "Athletic lace-up profile",
    ],
    confirmBeforeQuote: ["Outsole and lining materials", ...commonConfirm],
    images: images("bq008"),
    alibabaProductId: "1601825021825",
  },
  {
    code: "BQ009",
    slug: "bq009",
    sourceModel: "BQ009",
    name: "Breathable Knit Lace-Up Sneakers",
    shortDescription:
      "Knitted stretch-fabric lace-up with four color options for everyday casual ranges.",
    group: "Athletic Walking Shoes",
    closure: "Lace-Up",
    upper: "Knitted stretch-fabric upper",
    sole: unconfirmedSole,
    size: "EU 35-45",
    colors: ["Black White", "Orange", "Mint Green", "All Black"],
    collections: ["breathable-lace-up"],
    tier: "A",
    buyerFit: "Casual-footwear importers and online channels",
    highlights: [
      "Mesh lining recorded in Alibaba trunk",
      "Lace-up construction",
      "Four distinct color directions",
    ],
    confirmBeforeQuote: ["Outsole and midsole materials", "Exact material execution for the selected order", ...commonConfirm],
    images: images("bq009"),
    alibabaProductId: "1601825074604",
  },
  {
    code: "BQ010",
    slug: "bq010",
    sourceModel: "BQ010",
    name: "Stretch Fabric Toe-Cap Lace-Up Walking Shoes",
    shortDescription:
      "Low-top stretch-fabric style with a distinct toe-cap construction.",
    group: "Lace-Up Casual Walking Shoes",
    closure: "Lace-Up",
    upper: "Stretch fabric upper",
    sole: "EVA sole",
    size: "EU 35-45",
    colors: ["White Sole Black", "All Black"],
    collections: ["breathable-lace-up"],
    tier: "C",
    buyerFit: "Casual and skate-style footwear buyers",
    highlights: [
      "Confirmed stretch-fabric upper",
      "Mesh lining recorded in the product package",
      "Toe-cap visual difference",
    ],
    confirmBeforeQuote: ["Exact material execution for the selected order", ...commonConfirm],
    images: images("bq010"),
    alibabaProductId: "1601825160204",
  },
  {
    code: "BQ011",
    slug: "bq011",
    sourceModel: "BQ011",
    name: "Men's Textile Slip-On Walking Shoes",
    shortDescription:
      "Straightforward men's easy-on walking style for daily assortments.",
    group: "Men Slip-On Walking Shoes",
    closure: "Slip-On",
    upper: "Textile upper",
    sole: unconfirmedSole,
    size: "EU 39-45",
    colors: ["Grey Black", "Grey White", "Grey Green"],
    collections: ["knit-slip-on"],
    tier: "C",
    buyerFit: "Men's casual-footwear importers",
    highlights: [
      "Men's size direction",
      "Three source-recorded color directions",
      "Daily easy-on profile",
    ],
    confirmBeforeQuote: ["Outsole and lining materials", ...commonConfirm],
    images: images("bq011"),
    alibabaProductId: "10000043725883",
  },
  {
    code: "BQ012",
    slug: "bq012",
    sourceModel: "BQ012",
    name: "Breathable Knit Chunky Lace-Up Walking Shoes",
    shortDescription:
      "Chunky lace-up knit style for daily walking and travel ranges.",
    group: "Breathable Knit Sneakers",
    closure: "Lace-Up",
    upper: "Knitted stretch-fabric upper",
    sole: "EVA sole",
    size: "EU 39-44",
    colors: ["Black White", "Black Black", "Red White"],
    collections: ["breathable-lace-up"],
    tier: "B",
    buyerFit: "Walking-sneaker importers and marketplace sellers",
    highlights: [
      "Source image shows about 246g per shoe",
      "Mesh lining recorded in Alibaba trunk",
      "Three color directions",
    ],
    confirmBeforeQuote: ["Exact material execution for the selected order", ...commonConfirm],
    images: images("bq012"),
    alibabaProductId: "10000043744505",
  },
  {
    code: "BQ013",
    slug: "bq013",
    sourceModel: "BQ013",
    name: "Knit Textile Slip-On Walking Shoes",
    shortDescription:
      "Knit-textile easy-on style with three source-recorded colors for casual ranges.",
    group: "Knit Slip-On Walking Shoes",
    closure: "Slip-On",
    upper: "Knit textile upper",
    sole: unconfirmedSole,
    size: "EU 35-45",
    colors: ["Wine Red", "Black", "Grey"],
    collections: ["knit-slip-on"],
    tier: "D",
    buyerFit: "Value-focused wholesalers and casual buyers",
    highlights: [
      "Knit textile upper recorded in the product package",
      "Three solid colors",
      "Minimal easy-on profile",
    ],
    confirmBeforeQuote: [
      "Outsole and lining materials",
      ...commonConfirm,
    ],
    images: images("bq013"),
    alibabaProductId: "10000043763325",
  },
  {
    code: "BQ014",
    slug: "bq014",
    sourceModel: "BQ014",
    name: "Stretch Textile Slip-On Walking Shoes",
    shortDescription:
      "Stretch-textile easy-on style with three neutral color directions for daily casual ranges.",
    group: "Knit Slip-On Walking Shoes",
    closure: "Slip-On",
    upper: "Stretch textile upper",
    sole: unconfirmedSole,
    size: "EU 35-45",
    colors: ["Beige White", "Black White", "All Black"],
    collections: ["knit-slip-on"],
    tier: "New",
    buyerFit: "Casual-footwear importers and online sellers",
    highlights: [
      "Stretch textile upper",
      "Easy-wear slip-on profile",
      "Three neutral colors",
    ],
    confirmBeforeQuote: [
      "Outsole and lining materials",
      ...commonConfirm,
    ],
    images: images("bq014"),
  },
  {
    code: "BQ015",
    slug: "bq015",
    sourceModel: "BQ015",
    name: "Autumn Winter Textile Lace-Up Walking Shoes",
    shortDescription:
      "Stretch-fabric lace-up style with regular and optional fleece-lined variants.",
    group: "Winter Casual Walking Shoes",
    closure: "Lace-Up",
    upper: "Stretch fabric upper",
    sole: "EVA sole",
    size: "EU 35-45",
    colors: ["Grey White", "Black", "Black White"],
    collections: ["breathable-lace-up"],
    tier: "C",
    buyerFit: "Seasonal casual footwear buyers",
    highlights: [
      "Lace-up construction",
      "No-tie elastic-lace detail",
      "Regular or fleece-lined direction",
    ],
    confirmBeforeQuote: [
      "Fleece availability by color",
      "Lining material for the selected configuration",
      "Exact material execution for the selected order",
      ...commonConfirm,
    ],
    images: images("bq015"),
    alibabaProductId: "1601839073314",
  },
  {
    code: "BQ016",
    slug: "bq016",
    sourceModel: "BQ016",
    name: "Kids Knit Slip-On Walking Shoes",
    shortDescription:
      "Kids easy-on knit style for school and daily casual assortments.",
    group: "Kids Slip-On Walking Shoes",
    closure: "Slip-On",
    upper: "Knitted textile upper",
    sole: unconfirmedSole,
    size: "EU 31-40",
    colors: ["Black", "Pink", "Zebra Stripe"],
    collections: ["knit-slip-on"],
    tier: "E",
    buyerFit: "Kids-footwear importers and wholesalers",
    highlights: [
      "Kids size direction",
      "Three visual variants",
      "Easy-on profile",
    ],
    confirmBeforeQuote: [
      "Kids compliance and age positioning",
      "Outsole and lining materials",
      ...commonConfirm,
    ],
    images: images("bq016"),
    alibabaProductId: "1601939608691",
  },
  {
    code: "BQ017",
    slug: "bq017",
    sourceModel: "BQ017",
    name: "Quilted Textile Lace-Up Walking Shoes",
    shortDescription:
      "Diamond-texture lace-up style for visual assortment differentiation.",
    group: "Quilted Casual Walking Shoes",
    closure: "Lace-Up",
    upper: "Quilted textile upper",
    sole: unconfirmedSole,
    size: "EU 35-45",
    colors: ["Grey", "White", "Black White", "All Black"],
    collections: ["breathable-lace-up"],
    tier: "D",
    buyerFit: "Visual assortment and casual-footwear buyers",
    highlights: [
      "Quilted diamond texture",
      "Four color directions",
      "Lace-up construction",
    ],
    confirmBeforeQuote: ["Outsole and lining materials", ...commonConfirm],
    images: images("bq017"),
    alibabaProductId: "10000044034049",
  },
  {
    code: "BQ018",
    slug: "bq018",
    sourceModel: "BQ018",
    name: "Knit Textile Lace-Up Walking Shoes",
    shortDescription:
      "Lavender-led knit lace-up style for color-driven assortment testing.",
    group: "Knit Lace-Up Walking Shoes",
    closure: "Lace-Up",
    upper: "Knitted textile upper",
    sole: unconfirmedSole,
    size: "EU 35-45",
    colors: ["Lavender", "Cream", "All Black", "Black White"],
    collections: ["breathable-lace-up"],
    tier: "E",
    buyerFit: "Online sellers testing color-led products",
    highlights: [
      "Lavender hero direction",
      "Four illustrated color options",
      "Light casual silhouette",
    ],
    confirmBeforeQuote: [
      "Blue option and color image before adding it to the assortment",
      "Outsole and lining materials",
      ...commonConfirm,
    ],
    images: images("bq018"),
    alibabaProductId: "10000044007878",
  },
  {
    code: "BQ019",
    slug: "bq019",
    sourceModel: "BQ019",
    name: "Honeycomb-Knit Lace-Up Casual Walking Shoes",
    shortDescription:
      "Honeycomb-texture upper and cloud-like sole silhouette for visual distinction.",
    group: "Breathable Knit Casual Shoes",
    closure: "Lace-Up",
    upper: "Breathable knitted upper",
    sole: unconfirmedSole,
    size: "EU 35-45",
    colors: ["Black", "Cream", "Light Grey", "White"],
    collections: ["breathable-lace-up"],
    tier: "D",
    buyerFit: "Casual-sneaker wholesalers and marketplaces",
    highlights: [
      "Honeycomb upper texture",
      "Cloud-like sole profile",
      "Four neutral colors",
    ],
    confirmBeforeQuote: ["Outsole and lining materials", ...commonConfirm],
    images: images("bq019"),
    alibabaProductId: "10000044041008",
  },
  {
    code: "BQ020",
    slug: "bq020",
    sourceModel: "BQ020",
    name: "Summer Hollow-Knit Lace-Up Walking Shoes",
    shortDescription:
      "Open-knit summer lace-up style with four neutral color directions.",
    group: "Summer Breathable Walking Shoes",
    closure: "Lace-Up",
    upper: "Hollow knitted textile upper",
    sole: unconfirmedSole,
    size: "EU 35-45",
    colors: ["Black White", "All Black", "Grey", "White"],
    collections: ["breathable-lace-up"],
    tier: "New",
    buyerFit: "Summer casual-footwear importers",
    highlights: ["Open-knit texture", "Four neutral colors", "Lace-up profile"],
    confirmBeforeQuote: ["Outsole and lining materials", ...commonConfirm],
    images: images("bq020"),
  },
  {
    code: "BQ021",
    slug: "bq021",
    sourceModel: "BQ021",
    name: "Knit Textile Slip-On Walking Shoes",
    shortDescription:
      "Easy-on knit textile style with five reviewed color directions.",
    group: "Knit Slip-On Walking Shoes",
    closure: "Slip-On",
    upper: "Knit textile upper",
    sole: unconfirmedSole,
    size: "EU 35-45",
    colors: ["Black White", "All Black", "White", "Blue", "Grey"],
    collections: ["knit-slip-on"],
    tier: "C",
    buyerFit: "Casual-footwear importers, wholesalers and online sellers",
    highlights: [
      "All-black hero direction",
      "Wave-sole appearance",
      "Five color directions",
    ],
    confirmBeforeQuote: [
      "Outsole and lining materials",
      ...commonConfirm,
    ],
    images: images("bq021"),
    alibabaProductId: "1601838963947",
  },
  {
    code: "BQ022",
    slug: "bq022",
    sourceModel: "BQ022",
    name: "Striped Knit Slip-On Walking Shoes",
    shortDescription:
      "Ribbed stripe upper for a clearly differentiated easy-on assortment.",
    group: "Striped Knit Slip-On Shoes",
    closure: "Slip-On",
    upper: "Striped knitted upper",
    sole: unconfirmedSole,
    size: "EU 35-45",
    colors: ["Black", "Black White Stripe", "Light Grey"],
    collections: ["knit-slip-on"],
    tier: "C",
    buyerFit: "Visual assortment and casual-footwear buyers",
    highlights: [
      "Striped ribbed upper",
      "Three color directions",
      "Easy-on construction",
    ],
    confirmBeforeQuote: ["Outsole and lining materials", ...commonConfirm],
    images: images("bq022"),
    alibabaProductId: "10000043991998",
  },
  {
    code: "BQ023",
    slug: "bq023",
    sourceModel: "BQ023",
    name: "Knit Textile Low-Cut Slip-On Walking Shoes",
    shortDescription:
      "Low-cut knit textile easy-on style in three reviewed neutral colors.",
    group: "Low-Cut Knit Slip-On Walking Shoes",
    closure: "Slip-On",
    upper: "Knit textile upper",
    sole: unconfirmedSole,
    size: "",
    colors: ["Black", "Grey", "Brown"],
    collections: ["knit-slip-on"],
    tier: "D",
    buyerFit: "Casual footwear wholesalers",
    highlights: [
      "Brown collar detail",
      "Three neutral colors",
      "Easy-on profile",
    ],
    confirmBeforeQuote: ["Size range", "Outsole and lining materials", ...commonConfirm],
    images: images("bq023"),
    alibabaProductId: "10000044004948",
  },
  {
    code: "BQ024",
    slug: "bq024",
    sourceModel: "BQ024",
    name: "Knit Textile Slip-On Walking Shoes",
    shortDescription:
      "Knit textile easy-on style with four current commercial color options.",
    group: "Knit Slip-On Walking Shoes",
    closure: "Slip-On",
    upper: "Knitted stretch-fabric upper",
    sole: "EVA sole",
    size: "EU 37-45",
    colors: ["Black White", "All Black", "Black Yellow", "Beige Grey"],
    collections: ["knit-slip-on"],
    tier: "B",
    buyerFit: "Casual-footwear importers, wholesalers and online sellers",
    highlights: [
      "Easy-on assortment direction",
      "Mesh lining recorded in Alibaba trunk",
      "Four current source-recorded colors",
    ],
    confirmBeforeQuote: [
      "Current Alibaba SKU names and image binding",
      "Exact material execution for the selected order",
      ...commonConfirm,
    ],
    images: images("bq024"),
    alibabaProductId: "10000044041031",
  },
  {
    code: "BQ025",
    slug: "bq025",
    sourceModel: "BQ025",
    name: "Low-Cut Chevron Knit Slip-On Shoes",
    shortDescription:
      "Low-cut easy-on style with chevron texture and speckled-sole direction.",
    group: "Low Cut Slip-On Walking Shoes",
    closure: "Slip-On",
    upper: "Low-cut knitted upper",
    sole: unconfirmedSole,
    size: "EU 35-45",
    colors: ["Light Grey", "Black White", "All Black"],
    collections: ["knit-slip-on"],
    tier: "D",
    buyerFit: "Casual footwear and marketplace buyers",
    highlights: [
      "Chevron knit texture",
      "Speckled-sole direction",
      "Three neutral colors",
    ],
    confirmBeforeQuote: ["Outsole and lining materials", ...commonConfirm],
    images: images("bq025"),
    alibabaProductId: "10000044024484",
  },
  {
    code: "BQ026",
    slug: "bq026",
    sourceModel: "BQ026",
    name: "Breathable Eyelet Knit Lace-Up Walking Shoes",
    shortDescription:
      "Light lace-up profile with a visible eyelet construction.",
    group: "Lightweight Knit Walking Shoes",
    closure: "Lace-Up",
    upper: "Breathable knitted upper",
    sole: unconfirmedSole,
    size: "EU 35-45",
    colors: ["Black", "White", "Grey", "Red", "Pink"],
    collections: ["breathable-lace-up"],
    tier: "D",
    buyerFit: "Broad color-assortment wholesalers",
    highlights: [
      "Visible eyelet construction",
      "Five color directions",
      "Low-cut lace-up profile",
    ],
    confirmBeforeQuote: [
      "Eyelet and upper material composition",
      "Outsole and lining materials",
      ...commonConfirm,
    ],
    images: images("bq026"),
    alibabaProductId: "10000044011929",
  },
  {
    code: "BQ027",
    slug: "bq027",
    sourceModel: "BQ027",
    name: "Cream Knit Wave-Sole Lace-Up Walking Shoes",
    shortDescription:
      "Cream-led lace-up knit style with diagonal texture and wave-sole appearance.",
    group: "Knit Casual Walking Shoes",
    closure: "Lace-Up",
    upper: "Knitted textile upper",
    sole: unconfirmedSole,
    size: "EU 35-45",
    colors: ["Cream", "Black", "Black White", "Grey"],
    collections: ["breathable-lace-up"],
    tier: "D",
    buyerFit: "Neutral-tone casual footwear buyers",
    highlights: [
      "Cream hero direction",
      "Diagonal knit texture",
      "Wave-sole appearance",
    ],
    confirmBeforeQuote: ["Outsole and lining materials", ...commonConfirm],
    images: images("bq027"),
    alibabaProductId: "10000044028277",
  },
  {
    code: "BQ028",
    slug: "bq028",
    sourceModel: "BQ028",
    name: "Shell-Toe Knit Slip-On Walking Shoes",
    shortDescription:
      "Shell-toe easy-on style with a visible chevron outsole pattern.",
    group: "Winter Slip-On Walking Shoes",
    closure: "Slip-On",
    upper: "Knitted textile upper",
    sole: unconfirmedSole,
    size: "EU 35-45",
    colors: ["Black White", "Grey", "Apricot", "White", "Blue"],
    collections: ["knit-slip-on"],
    tier: "C",
    buyerFit: "Casual-footwear importers seeking shape differentiation",
    highlights: [
      "Shell-toe construction",
      "Chevron outsole pattern",
      "Five color directions",
    ],
    confirmBeforeQuote: [
      "Season/lining option",
      "Outsole material",
      ...commonConfirm,
    ],
    images: images("bq028"),
    alibabaProductId: "1601839105416",
  },
  {
    code: "BQ029",
    slug: "bq029",
    sourceModel: "BQ029",
    name: "High-Top Sock Knit Walking Shoes",
    shortDescription:
      "High-top sock silhouette for seasonal and fashion-casual assortments.",
    group: "High Top Sock Walking Shoes",
    closure: "Slip-On",
    upper: "High-top knit textile upper",
    sole: unconfirmedSole,
    size: "EU 35-45",
    colors: ["Black White", "All Black"],
    collections: ["knit-slip-on"],
    tier: "C",
    buyerFit: "Seasonal casual-footwear and online buyers",
    highlights: [
      "High-top sock silhouette",
      "Two black-led colors",
      "Easy-on construction",
    ],
    confirmBeforeQuote: [
      "Season and lining",
      "Outsole material",
      ...commonConfirm,
    ],
    images: images("bq029"),
    alibabaProductId: "1601839062659",
  },
  {
    code: "BQ030",
    slug: "bq030",
    sourceModel: "BQ030",
    name: "Kids Mesh Lace-Up Walking Shoes",
    shortDescription:
      "Kids lace-up mesh style with bright color directions for school and casual use.",
    group: "Kids Walking Shoes",
    closure: "Lace-Up",
    upper: "Breathable mesh upper",
    sole: unconfirmedSole,
    size: "EU 31-40",
    colors: ["Pink", "Purple", "Grey", "Green"],
    collections: ["breathable-lace-up"],
    tier: "E",
    buyerFit: "Kids-footwear importers and wholesalers",
    highlights: [
      "Kids size direction",
      "Four color directions",
      "Lace-up mesh profile",
    ],
    confirmBeforeQuote: [
      "Kids compliance and age positioning",
      "Outsole and lining materials",
      ...commonConfirm,
    ],
    images: images("bq030"),
    alibabaProductId: "1601839050756",
  },
  {
    code: "BQ031",
    slug: "bq031",
    sourceModel: "BQ031",
    name: "Wide Toe Box Knit Lace-Up Walking Shoes",
    shortDescription:
      "Verified wide-toe knit lace-up direction with an extended EU 38-47 size range.",
    group: "Wide Toe Box and Large Size Walking Shoes",
    closure: "Lace-Up",
    upper: "Stretch knitted textile upper",
    sole: "EVA",
    size: "EU 38-47",
    colors: [
      "All Black",
      "Black White",
      "Grey White",
      "Off White",
      "Green White",
    ],
    collections: ["wide-toe-box", "breathable-lace-up"],
    fitEvidence: "wide_toe_verified",
    tier: "New",
    buyerFit:
      "Wide-fit and large-size footwear importers, wholesalers and brand buyers",
    highlights: [
      "Verified product-level wide toe box direction",
      "Extended EU 38-47 size range",
      "Five reviewed color directions",
    ],
    confirmBeforeQuote: [
      "Lining material and exact upper composition",
      "Physical sample fit and size ratio",
      ...commonConfirm,
    ],
    images: images("bq031"),
    alibabaProductId: "10000046439033",
  },
];

// Keep held records for internal reconciliation; they are not public supply offers.
export const heldSourceProducts: Product[] = verifiedProducts;
const reviewedProducts = reviewedCatalog.map(record => ({ ...record, images: images(record.slug) })) as Product[];
export const products: Product[] = [...originalProducts, ...supplementaryProducts, ...reviewedProducts].map(product => ({
  ...product,
  sourceModel: product.code,
  // A reviewed projection can replace or remove an obsolete channel link.
  alibabaProductId: Object.prototype.hasOwnProperty.call(productLinkOverrides, product.code)
    ? (productLinkOverrides as Record<string, string | null>)[product.code] ?? undefined
    : product.alibabaProductId,
  upper: publicProductFact(product.upper),
  sole: publicProductFact(product.sole),
  size: publicProductFact(product.size),
  // Internal source colour lists are preserved; public choices require real photographs.
  colors: product.colors.filter(colour => Number.isInteger((colourMedia as Record<string, { images: Record<string, number> }>)[product.code]?.images[colour])),
}));

export type CollectionFaq = { question: string; answer: string };

export type ProductCollection = {
  slug: CollectionSlug;
  direction: CatalogDirection;
  name: string;
  title: string;
  description: string;
  buyerIntent: string;
  selectionBasis: string;
  proofBoundary: string;
  faq?: CollectionFaq[];
  guideSlug?: string;
  guideAnchor?: string;
};

export const collections: ProductCollection[] = [
{"slug": "mary-jane-shoes", "direction": "mary-jane-shoes", "name": "Mary Jane shoes", "title": "Mary Jane shoes for wholesale sourcing", "description": "Compare Mary Jane silhouettes, straps and photographed colours before selecting samples.", "buyerIntent": "Footwear retailers, importers and assortment buyers", "selectionBasis": "Styles are grouped by the recorded Mary Jane silhouette; fastening may vary by style.", "proofBoundary": "Materials, size availability, sample fit and commercial terms are confirmed per style and order."},
{"slug": "slide-sandals", "direction": "slide-sandals", "name": "Sandals & Slides", "title": "Sandals and slides for wholesale sourcing", "description": "Compare photographed styles, colour options and construction details before selecting samples.", "buyerIntent": "Footwear retailers, importers and assortment buyers", "selectionBasis": "Photographed styles and product details.", "proofBoundary": "Materials, size availability, sample fit and commercial terms are confirmed per style and order."},
{"slug": "ankle-boots", "direction": "ankle-boots", "name": "Ankle boots", "title": "Ankle boots for wholesale sourcing", "description": "Compare photographed styles, colour options and construction details before selecting samples.", "buyerIntent": "Footwear retailers, importers and assortment buyers", "selectionBasis": "Photographed styles and product details.", "proofBoundary": "Materials, size availability, sample fit and commercial terms are confirmed per style and order."},
{"slug": "loafers-and-derbies", "direction": "loafers-and-derbies", "name": "Loafers & derbies", "title": "Loafers & derbies for wholesale sourcing", "description": "Compare photographed styles, colour options and construction details before selecting samples.", "buyerIntent": "Footwear retailers, importers and assortment buyers", "selectionBasis": "Photographed styles and product details.", "proofBoundary": "Materials, size availability, sample fit and commercial terms are confirmed per style and order."},
{"slug": "casual-sneakers", "direction": "casual-sneakers", "name": "Casual sneakers", "title": "Casual sneakers for wholesale sourcing", "description": "Compare photographed styles, colour options and construction details before selecting samples.", "buyerIntent": "Footwear retailers, importers and assortment buyers", "selectionBasis": "Photographed styles and product details.", "proofBoundary": "Materials, size availability, sample fit and commercial terms are confirmed per style and order."},
{
  "slug": "clogs-and-vented-shoes",
  "direction": "clogs-and-vented-shoes",
  "name": "Clogs & Vented Shoes",
  "title": "Clogs and vented casual shoes for wholesale sourcing",
  "description": "Compare pivot-strap clogs and closed-heel vented shoes, with distinct constructions, colors and paired size labels.",
  "buyerIntent": "Retailers and wholesalers adding moulded casual footwear to an existing range.",
  "selectionBasis": "The listed products have photographed ventilation openings and source-recorded EVA uppers. Heel construction differs by style.",
  "proofBoundary": "EVA describes the recorded upper only. Separate outsole materials, slip resistance and water-use suitability are not established. Confirm size labels against sample measurements.",
  "faq": [
    {
      "question": "Are paired size labels separate sizes?",
      "answer": "No. A paired label such as 35\u201336 is one size option. Confirm the sample insole length and your market size chart before ordering."
    }
  ]
},
{
  "slug": "mule-shoes",
  "direction": "mule-shoes",
  "name": "Mule Shoes",
  "title": "Closed-toe mule shoes for wholesale sourcing",
  "description": "Compare closed-toe, open-heel mules by each style’s fastening, details and photographed colours.",
  "buyerIntent": "Retailers and wholesalers reviewing open-heel casual footwear for their assortment.",
  "selectionBasis": "The collection contains closed-toe, open-heel styles; strap and decorative details vary by product.",
  "proofBoundary": "Materials, fit, availability and order terms require confirmation for each style. Suede-effect surfaces do not establish genuine suede composition.",
  "faq": [
    {
      "question": "Is the suede-effect upper on BQ-M858 genuine suede?",
      "answer": "The source describes a suede-like surface, but does not establish its material composition. Confirm the upper composition on the specification and sample before ordering."
    }
  ]
},
  {
    slug: "wide-toe-box",
    direction: "wide-toe-box",
    name: "Wide Toe Box",
    title: "Wide fit and wide toe box walking shoes",
    description:
      "Wide fit and wide toe box walking shoes for importers, wholesalers and online sellers. Styles listed here carry reviewed wide-toe evidence; width is confirmed per style.",
    buyerIntent: "Buyers building a differentiated wide-fit or extra-wide comfort range, where width is a purchase decision rather than a size afterthought.",
    selectionBasis: "Only styles whose product record documents a wide toe box are included. The grouping follows documented toe-box structure rather than a shared width grade, so ask for the width direction of the specific style you shortlist.",
    proofBoundary: "This grouping is limited to the listed styles. It does not make every Beiqiang product wide-toe, and it does not imply a medical or orthopedic benefit. Wide fit here describes the toe-box direction of the listed styles only.",
    guideSlug: "wide-fit-shoes-sourcing-guide",
    guideAnchor: "How to source wide fit and extra wide shoes",
    faq: [
      {
        question: "What is the difference between wide fit and a wide toe box?",
        answer: "A wide toe box describes the front of the shoe, where the toes sit. Wide fit is a broader shopping term that can also mean the overall last width, the midfoot or the volume over the instep. The styles in this collection are grouped on documented toe-box structure; the other width dimensions are confirmed per style.",
      },
      {
        question: "Do you supply extra wide or wide width shoes?",
        answer: "Some listed styles are recorded as extra wide at the toe box, and each product page states its own direction. There is no single width grade that covers the whole range, so tell us the width you need and we will confirm which styles can be reviewed against it.",
      },
      {
        question: "Can I check the width before placing an order?",
        answer: "Yes. That is what samples are for. Name the style, describe the width problem you are solving and the market you sell to, then review the physical sample against that requirement. The sample review is the point where width stops being a description and becomes something you can check.",
      },
      {
        question: "Does a wide toe box mean the shoe fits wide feet?",
        answer: "Not automatically. Toe-box width is one dimension. Overall fit also depends on the last, the midfoot width, the instep volume and the size you order. Treat the toe-box direction as a starting filter and confirm the rest on the sample.",
      },
      {
        question: "Can I combine wide and regular styles in one order?",
        answer: "You can put both directions in one request. Quantities, size ratios and minimums are reviewed per style, so state the split you want and we will confirm what is workable before quotation.",
      },
    ],
  },
  {
    slug: "knit-slip-on",
    direction: "knit-slip-on",
    name: "Easy-On Knit",
    title: "Knit slip-on walking shoes",
    description:
      "Easy-on textile and knit options for daily walking, travel and casual assortments.",
    buyerIntent:
      "Buyers prioritizing convenience, range breadth and sample testing.",
    selectionBasis: "Current products assigned to the easy-on knit and textile direction are shown together.",
    proofBoundary: "Closure and visible product direction come from reviewed product records. Exact materials, current colors, sizes and commercial terms remain style-specific confirmations.",
  },
  {
    slug: "breathable-lace-up",
    direction: "breathable-lace-up",
    name: "Breathable Lace-Up",
    title: "Breathable lace-up walking shoes",
    description:
      "Knit, mesh and textile lace-up styles with distinct silhouettes and color directions.",
    buyerIntent: "Buyers sourcing summer, athletic and casual lace-up ranges.",
    selectionBasis: "Current lace-up styles assigned to the knit, mesh or textile sourcing direction are included.",
    proofBoundary: "Breathable is a sourcing direction based on the relevant upper structure and product record; it is not a waterproof, medical or laboratory-performance claim.",
  },
  {
    slug: "high-top-shoes",
    direction: "high_top",
    name: "High-Top / Sock",
    title: "High-top and sock-style casual shoes for B2B sourcing",
    description: "Compare current higher-cut and sock-style silhouettes for seasonal, casual and differentiated footwear assortments.",
    buyerIntent: "Importers, wholesalers and online sellers reviewing higher-cut silhouettes before selecting samples.",
    selectionBasis: "Products are included when their reviewed name or group identifies a high-top or sock-style construction.",
    proofBoundary: "The grouping describes the recorded silhouette. Lining, warmth, exact upper materials, available colors, sizes and order terms require style-by-style confirmation.",
  },
  {
    slug: "kids-shoes",
    direction: "kids",
    name: "Kids Footwear",
    title: "Kids casual and walking shoe styles for wholesale review",
    description: "Review the current children’s footwear candidates in one place before discussing target age range, size ratio, colors and samples.",
    buyerIntent: "Children’s footwear importers, wholesalers and online sellers preparing a focused sourcing brief.",
    selectionBasis: "Only products whose reviewed product group identifies a kids direction are included.",
    proofBoundary: "A kids product grouping does not confirm age grading, compliance, current size availability or market suitability. Those requirements must be named and reviewed for the project.",
  },
  {
    slug: "extended-size-shoes",
    direction: "large_size",
    name: "Extended Size",
    title: "Walking shoe styles with documented extended EU size directions",
    description: "Compare current styles whose product records reach larger EU size directions, then confirm the exact size run and order ratio before quotation.",
    buyerIntent: "Buyers looking for walking and casual shoe candidates with a broader documented EU size direction.",
    selectionBasis: "The recorded size range reaches EU 46 or above, or explicitly identifies a large-size direction.",
    proofBoundary: "A documented size direction is not current stock or a confirmed production size run. Exact sizes, molds, fit, size ratio and availability remain project confirmations.",
  },
  {
    slug: "fleece-lined-shoes",
    direction: "fleece",
    name: "Fleece-Lined Options",
    title: "Walking shoe styles with documented fleece-lined color options",
    description: "Ask about fleece-lined versions of these styles for your cold-season range. Confirm the lining and available colors before choosing samples.",
    buyerIntent: "Importers, wholesalers and online sellers reviewing cold-season options before sample and material confirmation.",
    selectionBasis: "The original product description identifies a fleece-lined version; the option is checked for the selected color and order.",
    proofBoundary: "The fleece-lined direction may apply only to selected colors. Exact lining material, warmth, current availability, sizes and commercial terms must be confirmed before quotation.",
  },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getCollection(slug: string) {
  return collections.find((collection) => collection.slug === slug);
}

// Merchandising selections within each footwear category. Links and catalogue membership stay stable.
const collectionFeatures: Partial<Record<CollectionSlug, string[]>> = {
  "knit-slip-on": ["BQ037", "BQ053"],
  "casual-sneakers": ["BQ037"],
  "high-top-shoes": ["BQ053"],
  "breathable-lace-up": ["BQ009", "BQ008"],
  "ankle-boots": ["BQ-LQ016"],
};

export function productsInCollection(slug: CollectionSlug, inventory: Product[] = products) {
  const collection = getCollection(slug);
  if (!collection) return [];
  const items = inventory.filter((product) =>
    productMatchesCatalogDirection(product, collection.direction),
  );
  const featured = collectionFeatures[slug] ?? [];
  const position = (product: Product) => {
    if (requiresSampleCheck(product.code)) return featured.length + 1;
    const index = featured.indexOf(product.code);
    return index < 0 ? featured.length : index;
  };
  return items.sort((left, right) => position(left) - position(right));
}
