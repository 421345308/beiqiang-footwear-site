export type SourcingProgram = {
  slug:
    | "wholesale-walking-shoes"
    | "private-label-walking-shoes"
    | "oem-knit-shoes";
  eyebrow: string;
  title: string;
  description: string;
  buyerIntent: string;
  pathLabel: string;
  projectPath: "base_style_adaptation" | "technical_development";
  productCodes: string[];
  benefits: { title: string; copy: string }[];
  briefItems: string[];
  workflow: { title: string; copy: string }[];
  faq: { question: string; answer: string }[];
  evidenceBoundary: string;
};

export const sourcingPrograms: SourcingProgram[] = [
  {
    slug: "wholesale-walking-shoes",
    eyebrow: "WHOLESALE SHOES · 2-PAIR TRIAL TO BULK",
    title: "Wholesale walking shoes for your next collection",
    description: "Source direct from our Quanzhou flyknit & EVA shoe factory (est. 2015). Start with 2 ready-stock pairs in 1–5 days, scale with mixed-size wholesale batches, and cut freight almost in half with 25-pair OPP polybag cartons.",
    buyerIntent: "For wholesalers, importers, Amazon FBA & Shopify sellers sourcing ready-to-brand comfort footwear.",
    pathLabel: "Wholesale & stock trial",
    projectPath: "base_style_adaptation",
    productCodes: [
      "BQ002",
      "BQ001",
      "BQ-9002",
      "BQ031",
      "BQ009",
      "BQ037",
    ],
    benefits: [
      {
        title: "Test real pairs in 1–5 days",
        copy: "Order 2 ready-stock pairs (mixed colors & sizes, $10.5–$15/pair ref. + freight) to verify forefoot room, insole cm length, knit stretch and sole flex before placing bulk.",
      },
      {
        title: "Practical mixed-size wholesale",
        copy: "Most wholesale styles sit in the $8–$15/pair FOB China range. Share your size mix and color split—we support flexible mixed-size cartons across EU 35–47 (and up to EU 48 on select models).",
      },
      {
        title: "Freight-smart export packing",
        copy: "Choose 25 pairs/carton OPP polybag packing (69 × 59 × 33.5 cm, ~17 kg, 0.1364 CBM—under Amazon's 50 lb / 22 kg guideline and ~50% less volumetric weight) or 12 pairs/carton boxed.",
      },
    ],
    briefItems: [
      "Style codes or product links",
      "Target market and sales channel",
      "Estimated pairs per style (trial vs. bulk)",
      "Preferred colors and EU size ratio",
      "Packing format (25-pair OPP polybag vs. 12-pair boxed)",
      "China forwarder warehouse or destination for freight quote",
    ],
    workflow: [
      {
        title: "Shortlist & sample in 1–5 days",
        copy: "Pick 2+ styles from our catalogue or send a reference. Ready-stock pairs normally dispatch in 1–2 days (5 days max).",
      },
      {
        title: "Receive a written FOB quote within 24 hours",
        copy: "We break out shoe price, packing/labeling options, and freight to your China forwarder warehouse or international destination cleanly so landed math is crystal clear.",
      },
      {
        title: "Confirm & ship smoothly",
        copy: "Lock size ratios, approve QC photos and shipping marks, and place your order via Alibaba Trade Assurance or a signed bilateral contract.",
      },
    ],
    faq: [
      {
        question: "Can I mix styles, colors and sizes?",
        answer: "Yes. Ready-stock trials start from 2 pairs with mixed colors and sizes, and wholesale orders support mixed EU sizes per style. Share your planned split and we confirm exact availability and lead time within 24 hours.",
      },
      {
        question: "What is the MOQ and typical FOB wholesale price?",
        answer: "Stock trials start at 2 pairs ($10.5–$15/pair ref. + freight; stock sample fees are non-refundable). Most wholesale styles range from USD 8–15/pair FOB depending on style and volume. Adding your own logo starts from 50–100 pairs/style.",
      },
      {
        question: "How are wholesale shoes packed and shipped?",
        answer: "We pack either 25 pairs/carton in OPP polybags (69 × 59 × 33.5 cm, ~17 kg, 0.1364 CBM) or 12 pairs/carton in individual boxes (approx. 64 × 44 × 36 cm, 9–12 kg). We deliver directly to your designated China freight forwarder warehouse, or quote air/sea freight once destination and quantity are confirmed.",
      },
      {
        question: "What if I do not know my exact EU size ratio yet?",
        answer: "Tell us your target country and gender focus—we can share typical EU/US size curves and measured cm insole lengths for each style so you lock your ratio with confidence.",
      },
    ],
    evidenceBoundary: "Start with our core factory styles below. Current colors, sizes, quantities and delivery timing are confirmed in your 24-hour written quotation.",
  },
  {
    slug: "private-label-walking-shoes",
    eyebrow: "PRIVATE-LABEL SHOES · 50–100 PAIRS LOGO OEM",
    title: "Private-label walking shoes for your brand",
    description: "Launch your footwear brand from 50–100 pairs/style on verified open-mold EVA outsoles—zero new sole tooling fees, 5–7 day logo samples, and 12–18 day bulk turnaround direct from Quanzhou.",
    buyerIntent: "For DTC brands, Amazon FBA / Shopify sellers and retailers launching branded comfort footwear at low MOQ.",
    pathLabel: "Brand an existing style (50–100 pairs)",
    projectPath: "base_style_adaptation",
    productCodes: [
      "BQ002",
      "BQ-OX01",
      "BQ-WK01",
      "BQ001",
      "BQ-9002",
      "BQ031",
    ],
    benefits: [
      {
        title: "50–100 pair custom logo OEM",
        copy: "Add insole printing, heat-transfer logos or woven labels to existing styles from 50–100 pairs/style (existing styles from 50 pairs). Logo sampling takes 5–7 days and bulk finishes in 12–18 days.",
      },
      {
        title: "Flexible box & FBA prep options",
        copy: "Start with neutral boxes + custom labels from 50 pairs (no plate fee) or 25-pair FNSKU OPP polybag cartons (69 × 59 × 33.5 cm, ~17 kg). Upgrade to custom printed retail color boxes from 300–500 pcs (15–20d bulk).",
      },
      {
        title: "Zero sole tooling fee on custom colorways",
        copy: "Ready for signature brand colors? Run custom upper colorways on our open-mold EVA outsoles from 300 pairs/color (7–12d sample, 20–30d bulk)—saving $1,500–$3,000+ in outsole molds.",
      },
    ],
    briefItems: [
      "Base style code (e.g. BQ002, BQ-OX01, BQ-WK01, BQ031)",
      "Target market and retail channel (Amazon, Shopify, wholesale)",
      "Expected quantity (50–100 Logo OEM vs. 300 Custom Color)",
      "Vector logo file (AI/PDF) and placement (insole, tongue, heel, box)",
      "Packing format (25-pair OPP polybag + FNSKU vs. neutral/printed box)",
      "China forwarder warehouse or destination for freight quote",
    ],
    workflow: [
      {
        title: "Pick your base style & confirm fit",
        copy: "Select from our blank open-mold comfort silhouettes and optionally test 2 stock pairs (dispatches in 1–5 days) first.",
      },
      {
        title: "Approve 5–7 day custom logo sample",
        copy: "Share your vector artwork and placement. We produce your branded pre-production sample in 5–7 days (7–12 days for custom colorways) so you verify logo sharpness, fit and finish firsthand.",
      },
      {
        title: "12–18 day bulk production & dispatch",
        copy: "Approve the golden sample, finalize size mix and packing, and confirm via Alibaba Trade Assurance or bilateral contract. We inspect every pair before shipping to your China forwarder warehouse or quoting international freight.",
      },
    ],
    faq: [
      {
        question: "What is the MOQ and setup cost for adding my logo?",
        answer: "Custom insole printing, heat transfer, or woven labels start from 50–100 pairs/style (existing styles from 50 pairs), with 5–7 days sampling and 12–18 days bulk. Custom logo plate/setup fees run $30–$50/style and may be credited on subsequent 300+ pair bulk orders (stock 2-pair sample fees are non-refundable).",
      },
      {
        question: "Do I need to pay for a new outsole mold?",
        answer: "No. Building on our proven open-mold EVA outsoles (Unisex EU 35–45 and Men's EU 38–47) eliminates $1,500–$3,000+ in sole tooling. Custom upper colorways on those soles start from 300 pairs/color.",
      },
      {
        question: "What are the packaging minimums for boxes vs. OPP polybags?",
        answer: "Neutral boxes with your custom sticker start from 50 pairs with no plate fee, and OPP polybags (with optional FNSKU/UPC barcodes & suffocation warnings, 25 pairs/ctn, ~17 kg) work from 50 pairs. Custom printed retail color boxes start from 300–500 pcs ($50–$80 sampling, 15–20d bulk).",
      },
      {
        question: "What should I send first to get a quote?",
        answer: "Just share your base style code (or reference photo), estimated pairs, logo placement idea and destination—we will reply within 24 hours with exact FOB unit cost, setup fees and timelines.",
      },
    ],
    evidenceBoundary: "Logo, colorway and packaging options depend on the shoe and order quantity—we confirm exact FOB cost, setup fees and schedule in writing within 24 hours.",
  },
  {
    slug: "oem-knit-shoes",
    eyebrow: "CUSTOM FOOTWEAR DEVELOPMENT · OPEN-MOLD & FULL OEM",
    title: "Custom knit shoes: discuss your design with our factory",
    description: "Develop custom flyknit patterns, Pantone colorways (from 300 pairs/color on open-mold EVA), or bespoke lasts and outsoles directly with our Quanzhou production floor (est. 2015).",
    buyerIntent: "For footwear brands with a custom colorway, knit pattern, tech pack or physical reference sample.",
    pathLabel: "Custom shoe development",
    projectPath: "technical_development",
    productCodes: [
      "BQ-OX01",
      "BQ-WK01",
      "BQ002",
      "BQ001",
      "BQ031",
      "BQ008",
      "BQ003",
    ],
    benefits: [
      {
        title: "Save $1,500–$3,000+ by pairing custom knits with open-mold soles",
        copy: "Before paying for new metal outsole molds, we compare your brief against our verified flat and cushioned EVA outsoles (e.g., BQ-OX01 Men's EU 38–47, BQ-WK01 Unisex EU 36–45, BQ003 stretch casual). Custom upper colorways start at 300 pairs/color (7–12d sample, 20–30d bulk).",
      },
      {
        title: "Line-item development clarity before spending",
        copy: "We separate yarn/knit development, custom tooling (if a new last or sole is genuinely required), sample costs ($50–$80/style on existing molds), and bulk FOB pricing upfront.",
      },
      {
        title: "Engineering checks that prevent ocean-freight & fit returns",
        copy: "We verify true forefoot width against your reference last, Strobel board flexibility, measured cm insole grading across sizes, and heat/hydrolysis-resistant bonding for container transit.",
      },
    ],
    briefItems: [
      "Tech pack, sketch, Pantone codes or physical reference shoe",
      "Target market, channel and target retail price",
      "Last shape, forefoot width and EU/US size grading",
      "Upper knit density, lining and outsole preference (open-mold vs. custom)",
      "Target physical checks or third-party lab testing requirements",
      "Estimated volume, target launch window, NDA needs and destination",
    ],
    workflow: [
      {
        title: "Share a brief outline (NDA available first)",
        copy: "Send your silhouette direction, target volume and must-have specs. Need confidentiality first? We sign a mutual NDA before reviewing proprietary tech packs.",
      },
      {
        title: "Review open-mold vs. new-tooling feasibility",
        copy: "Within 24–48 hours we map which components can reuse proven molds (300 pairs/color MOQ) vs. which require dedicated tooling, with transparent sample and bulk pricing.",
      },
      {
        title: "Approve the physical pre-production sample",
        copy: "Review fit, knit texture, sole flex, adhesive finish and any requested third-party test results on real pairs before locking bulk production.",
      },
    ],
    faq: [
      {
        question: "What is the fastest way to launch a custom flyknit colorway?",
        answer: "Pair your custom flyknit yarn color or weave pattern with one of our existing open-mold EVA soles—MOQ is 300 pairs/color, sampling takes 7–12 days ($50–$80/style), and bulk runs 20–30 days with zero sole tooling fee.",
      },
      {
        question: "Can you develop a brand-new outsole mold or custom wide last?",
        answer: "Yes—when a project genuinely needs bespoke outsole geometry or a custom last, we quote tooling, multi-size mold fees, and production MOQs transparently after reviewing your tech pack or physical reference.",
      },
      {
        question: "How are technical tests (slip resistance, bond strength, compliance) handled?",
        answer: "Tell us which lab standard or market compliance test you need before sampling. We align materials accordingly and arrange third-party lab testing on finished pre-production samples when required.",
      },
      {
        question: "Can I sign an NDA before sharing our tech pack?",
        answer: "Yes. Start with a high-level summary of your category and volume, request our NDA or send yours, and share detailed CAD/tech pack files once countersigned.",
      },
    ],
    evidenceBoundary: "The styles below showcase verified open-mold constructions you can customize immediately—or use as a technical baseline for custom development.",
  },
];

export function getSourcingProgram(slug: string) { return sourcingPrograms.find(p => p.slug === slug); }
