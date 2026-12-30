export type ResourceSection = { heading: string; copy: string[]; bullets?: string[] };

export type BuyerResource = {
  slug: string;
  title: string;
  description: string;
  eyebrow: string;
  audience: string;
  readingTime: string;
  updated: string;
  introduction: string;
  outcome: string;
  sections: ResourceSection[];
  checklist: string[];
  relatedProductCodes: string[];
  relatedCollection?: string;
  nextStep: string;
};

export const buyerResources: BuyerResource[] = [
  {
    slug: "china-flyknit-shoe-manufacturing-cost-moq-guide",
    title: "China Flyknit & Wide-Toe Shoe Manufacturing Cost & MOQ Guide (50–1,000+ Pairs)",
    description: "Direct factory cost, MOQ, tooling and export carton breakdown for private-label flyknit wide-toe shoes in Quanzhou, China: 2-pair trials, 50–100 pair custom logo OEM, 300-pair custom colorways, 25-pair OPP polybag freight math, and 3 sample engineering pitfalls.",
    eyebrow: "COST, MOQ & ENGINEERING GUIDE",
    audience: "DTC footwear founders, Amazon FBA / Shopify sellers, and B2B buyers",
    readingTime: "6-minute guide",
    updated: "2026-12-30",
    introduction: "Direct answer — How much does it cost to manufacture private-label flyknit wide-toe shoes in China with low MOQ? At a Quanzhou direct factory using open-mold EVA outsoles (zero sole tooling fee), typical FOB China wholesale pricing runs USD 8–15/pair. You can test 2 ready-stock pairs at $10.5–$15/pair + freight (dispatches in 1–5 days), launch light private-label logo OEM from 50–100 pairs/style (plus $30–$50/style logo setup; 5–7d sample, 12–18d bulk), add neutral boxes with custom labels from 50 pairs (no plate fee) or custom printed retail boxes from 300–500 pcs, and produce custom upper colorways from 300 pairs/color (7–12d sample, 20–30d bulk).",
    outcome: "Use the cost tiers, export carton specs, and 3 wide-toe sample engineering checks below to budget your true landed cost before ordering.",
    sections: [
      {
        heading: "Direct Answer: Low-MOQ Flyknit Wide-Toe Manufacturing Tiers & Real Costs",
        copy: [
          "Most large export footwear factories enforce 1,000–3,000 pairs per colorway because opening a dedicated metal outsole mold set costs $1,500–$3,000+ across 8 to 10 EU sizes. Operating our own 3,000+ m² Quanzhou floor (est. 2015) alongside flexible local footwear cluster collaboration, Beiqiang removes that barrier by pairing proven open-mold EVA outsoles with low-MOQ private-label production.",
        ],
        bullets: [
          "2-Pair Stock Sample Trial: $10.5–$15/pair typical reference + courier freight (mixed colors & sizes), dispatches in 1–5 days (typically 1–2 days for in-stock styles). Stock sample fees are non-refundable.",
          "50–100 Pairs / Style — Light Private Label (Custom Logo): Existing styles from 50 pairs with insole printing, heat-transfer logo or woven label ($30–$50/style setup fee). Sampling 5–7 days, bulk 12–18 days.",
          "Packaging Tiers: Neutral shoe box + custom label from 50 pairs (no plate fee); custom printed retail color box from 300–500 pcs ($50–$80 sampling, 7–10d sample, 15–20d bulk).",
          "300 Pairs / Color — Custom Colorway (Zero Sole Tooling Fee): Custom flyknit yarn colorway on verified open-mold EVA outsoles ($50–$80/style sampling, 7–12d sample, 20–30d bulk)—saving $1,500–$3,000+ in outsole molds.",
          "1,000+ Pairs — Scaled Bulk Economics: Lower knit yarn dye-lot waste, batched EVA sole injection, lower unit cost on printed color boxes, and stronger container freight efficiency scheduled to order.",
        ],
      },
      {
        heading: "Why Open-Mold EVA Outsoles Save $1,500–$3,000+ on Your First Launch",
        copy: [
          "An EVA outsole mold requires one precision aluminum/steel mold per size—usually 8 to 10 individual molds for Unisex EU 36–45 or Men's EU 38–47. Paying $1,500–$3,000+ upfront before you have proven retail sell-through ties up cash that should fund inventory and customer acquisition.",
          "Starting on verified open-mold EVA soles already running in Quanzhou—such as our wide-toe slip-on soles (BQ002, BQ001, BQ-9002), Men's flat dress-knit oxford soles (BQ-OX01, EU 38–47), or cushioned work slip-on soles (BQ-WK01, EU 36–45)—lets you invest exclusively in visible brand equity: clean knit aesthetics, custom insoles, labels, and packaging.",
        ],
      },
      {
        heading: "Export Carton Math: How 25-Pair OPP Polybag Packing Cuts Freight Nearly in Half",
        copy: [
          "For Amazon FBA, Shopify 3PLs, and TikTok Shop sellers, volumetric shipping weight often hurts margin more than a $0.50 difference in FOB factory price. Individual retail shoe boxes ship air.",
          "Our measured export carton for flyknit and lightweight casual shoes in OPP polybags (with optional suffocation warnings and FNSKU/UPC barcodes) packs 25 pairs/carton at 69 × 59 × 33.5 cm, ~17 kg gross weight, and 0.1364 CBM—50 / 100 / 250 pairs equal exactly 2 / 4 / 10 cartons. That stays comfortably below Amazon's 50 lb / 22 kg master carton cap while cutting volumetric shipping volume nearly in half compared with 12-pair boxed cartons (approx. 64 × 44 × 36 cm, 9–12 kg).",
          "For logistics, we deliver directly to your designated China freight forwarder warehouse, or quote international air/sea freight once your destination and carton count are confirmed.",
        ],
      },
      {
        heading: "3 Engineering Pitfalls Buyers Must Check on Wide-Toe Flyknit Samples",
        copy: [
          "Product photos cannot reveal whether a wide-toe shoe will earn 4.7-star reviews or trigger a 20% fit-return wave. Inspect these three engineering checkpoints on every 2-pair sample:",
        ],
        bullets: [
          "1. Standard tapered last disguised with thin knit vs. true wide forefoot last: Some factories stretch soft flyknit over a regular narrow last so it looks roomy online, causing pinky-toe pressure and rapid upper blowout. Pull out the insole, measure ball-of-foot width and total length in cm/mm, and check the actual outsole footprint width.",
          "2. Rigid Strobel/lasting board ruining forefoot flex: Even a soft EVA outsole feels clunky if a stiff cardboard or thick non-woven lasting board sits underneath the insole. Bend the shoe across the metatarsal flex zone with one hand—it should flex cleanly without harsh pinching or heel slip.",
          "3. EVA heat-setting shrinkage & ocean-transit glue integrity: Under-cured EVA soles warp or shrink inside 50°C+ summer shipping containers, and low-grade cold cement delaminates under ocean humidity (hydrolysis). Inspect primer coverage along the toe bumper and foxing seam, and specify heat- and hydrolysis-resistant adhesives before bulk.",
        ],
      },
      {
        heading: "How to Get an Exact Written FOB Quote in 24 Hours",
        copy: [
          "Send 2–4 target style codes (or reference photos), your planned launch tier (2-pair sample, 50–100 logo OEM, or 300 custom color), preferred EU/US size curve, packing choice (25-pair OPP polybag vs. 12-pair boxed), and whether you use a China freight forwarder warehouse or need a destination freight quote. Formal orders proceed via Alibaba Trade Assurance or a signed bilateral contract.",
        ],
      },
    ],
    checklist: [
      "Base open-mold style codes (e.g. BQ002, BQ-OX01, BQ-WK01, BQ031)",
      "Target order tier (2-pair trial, 50–100 Logo OEM, 300 Custom Color, or 1,000+ bulk)",
      "Vector logo file (AI/PDF) & desired placement (insole, tongue, heel, box)",
      "Packing spec (25-pair OPP polybag 17 kg + FNSKU vs. 12-pair neutral/printed box)",
      "Target EU size range & cm insole chart expectations",
      "China forwarder warehouse or destination port for freight quote",
    ],
    relatedProductCodes: [
      "BQ002",
      "BQ-OX01",
      "BQ-WK01",
      "BQ001",
      "BQ-9002",
      "BQ031",
    ],
    relatedCollection: "wide-toe-box",
    nextStep: "Send your target styles, planned tier (50–100 or 300+ pairs) and packing choice—we reply within 24 hours with a line-item FOB quote and sample schedule.",
  },
  {
    slug: "footwear-rfq-checklist",
    title: "Footwear RFQ Checklist: How to Ask for a Shoe Quotation",
    description: "What to include in your first email to a shoe manufacturer: style, quantity, size mix, branding, samples and delivery destination.",
    eyebrow: "BUYING GUIDE",
    audience: "For footwear buyers and brands",
    readingTime: "4-minute guide",
    updated: "2026-12-30",
    introduction: "You do not need a finished tech pack to price an existing shoe. Sharing a clear style code, realistic pair count, packing preference and destination lets our Quanzhou team return an actionable written FOB quotation within 24 hours.",
    outcome: "Use the template below as a fast starting point—replace the numbers with your own and mark any undecided item clearly.",
    sections: [
      {
        heading: "Start with the shoe and the customer",
        copy: [
          "Send a product code, link or reference photo, and note your target channel (Amazon FBA, Shopify DTC, retail store or uniform distribution). When comparing several styles, list each style on its own line with its own quantity.",
        ],
      },
      {
        heading: "Break quantity down by style, color and size",
        copy: [
          "Tell us how many pairs you plan per style and color—for example, 100 pairs of BQ002 in two colors across EU 39–44 (10/20/25/25/10/10) for light private label, or 300 pairs per color for a custom colorway. Even a rough split helps us confirm stock or production timing right away.",
        ],
      },
      {
        heading: "Say what you want to change",
        copy: [
          "Clarify whether you want existing stock styles (from 2 pairs trial), custom logo OEM (50–100 pairs/style), neutral box labeling (50 pairs), custom printed boxes (300–500 pcs), or custom upper colorways (300 pairs/color). If you need a specific material or lab test, list it as a requirement to be checked so we quote shoe price, customization, packing and shipping as separate line items.",
        ],
      },
      {
        heading: "Example: a clean first inquiry",
        copy: [
          "Hello Beiqiang, we sell wide-toe comfort footwear on Shopify and Amazon in Germany. We are evaluating BQ002 and BQ031—starting with 2 ready-stock sample pairs each, followed by an initial 100-pair custom-logo batch (insole print + 25-pair OPP polybag cartons with FNSKU labels). Please confirm current stock, sample cost, FOB pricing, and delivery timing to our designated China freight forwarder warehouse.",
          "If your market needs specific compliance labeling or lab documentation, flag it in the same note so we factor it in upfront.",
        ],
      },
      {
        heading: "Before comparing two quotations",
        copy: [
          "Verify that every quote covers the same outsole construction, size range, logo craft, carton packing (25-pair OPP polybag vs. 12-pair retail boxes), and delivery handover. Volumetric freight on boxed shoes can easily outweigh a small difference in factory unit price.",
        ],
      },
    ],
    checklist: [
      "Style codes or reference photos",
      "Quantity per style/color and EU size curve",
      "Sample plan (2-pair stock trial vs. 5–7d logo sample)",
      "Branding & packing (25-pair OPP polybag vs. 12-pair boxed)",
      "China forwarder warehouse or destination for freight quote",
      "Any target market labeling or testing needs",
    ],
    relatedProductCodes: [
      "BQ002",
      "BQ001",
      "BQ009",
      "BQ031",
    ],
    nextStep: "Send your style codes, estimated pairs and destination—we reply within 24 hours with a clean FOB breakdown.",
  },
  {
    slug: "shoe-sample-approval-checklist",
    title: "Shoe Sample Approval Checklist Before Bulk Production",
    description: "Check fit, construction, materials, logo and packing on a shoe sample, then write a clear approval or revision request.",
    eyebrow: "BUYING GUIDE",
    audience: "For footwear buyers and brands",
    readingTime: "4-minute guide",
    updated: "2026-12-30",
    introduction: "A 2-pair sample or 5–7 day logo pre-production sample protects your entire bulk run. Instead of replying 'looks good', log fit, insole cm length, bonding, logo clarity and packing separately so both your team and our Quanzhou floor work from one exact golden reference.",
    outcome: "Finish sample review with three crisp buckets: approved details, revisions needed, and items scheduled for pre-shipment QC.",
    sections: [
      {
        heading: "Log the exact sample version",
        copy: [
          "Record the style code, color, EU size, receipt date and revision tag (Rev A / Rev B). Photograph left and right pairs from side, top, heel and sole views so every follow-up note points to the exact build.",
        ],
      },
      {
        heading: "Check workmanship, flex and ocean-ready bonding",
        copy: [
          "Compare left/right symmetry, knit tension, stitching, upper-to-sole alignment, toe-bumper glue coverage and logo placement. Flex the forefoot across the ball of the foot to make sure the Strobel board bends naturally without harsh creasing.",
        ],
      },
      {
        heading: "Measure insole cm length and wear-test the fit",
        copy: [
          "Record who tried the shoe, the EU size tested, measured insole length in cm, and feel across toes, instep and heel. Remember that a visual toe shape does not prove a wide last—measure forefoot width across the ball of the foot directly.",
        ],
      },
      {
        heading: "Separate lab tests from visual approval",
        copy: [
          "Hand-squeezing an EVA sole tells you comfort feel, not Shore-C hardness or slip coefficients. Where a technical benchmark matters for your market, agree the lab method upfront and test the finished pre-production pair.",
        ],
      },
      {
        heading: "Write an actionable sign-off note",
        copy: [
          "Example: 'Sample BQ002, Grey/White, EU42, Rev A: wide forefoot fit, 26.8 cm insole length and EVA flex approved. Move insole logo 5 mm closer to heel center for Rev B photo check; OPP polybag + FNSKU sticker confirmed for 25-pair carton bulk.'",
        ],
      },
    ],
    checklist: [
      "Style code, color, EU size and revision tag",
      "Measured insole length (cm) and forefoot width check",
      "Forefoot flex, symmetry, stitching and sole bonding check",
      "Logo position, size and print/woven crispness",
      "Approved items vs. specific revisions required",
      "Final packing spec (25-pair OPP polybag or 12-pair box)",
    ],
    relatedProductCodes: [
      "BQ002",
      "BQ001",
      "BQ-OX01",
      "BQ-WK01",
    ],
    nextStep: "Pick 2 styles to sample in 1–5 days and tell us the key fit or branding points you want verified.",
  },
  {
    slug: "private-label-walking-shoes-sourcing-guide",
    title: "Private Label Walking Shoes: From First Idea to Order",
    description: "How to launch a private-label walking shoe range from 50–100 pairs/style using open-mold EVA soles, with clear tiers for branding, samples, cartons and colorways.",
    eyebrow: "BUYING GUIDE",
    audience: "For DTC footwear brands, Amazon/Shopify sellers and retailers",
    readingTime: "4-minute guide",
    updated: "2026-12-30",
    introduction: "Launching your own footwear brand does not require $3,000 in outsole molds or 1,200-pair minimums. Starting on verified open-mold EVA silhouettes lets you launch custom-logo walking shoes from 50–100 pairs/style in 12–18 days and scale into custom colorways at 300 pairs/color.",
    outcome: "Match your budget to the right tier—50–100 pair Logo OEM vs. 300-pair Custom Colorway vs. full bespoke development—before requesting quotes.",
    sections: [
      {
        heading: "Choose a proven base silhouette first",
        copy: [
          "Shortlist 2–3 open-mold constructions matching your customer—wide-toe slip-ons (BQ002, BQ001), knit dress oxfords (BQ-OX01), water-repellent work slip-ons (BQ-WK01), or wide lace-ups (BQ031). Test 2 stock pairs (dispatches in 1–5 days) so fit is proven before adding your logo.",
        ],
      },
      {
        heading: "Define your exact branding placements",
        copy: [
          "Decide where your brand shows up: insole print, heat-transfer tongue/heel logo, woven tongue label, hangtag, or custom shoe box. Send vector artwork (AI/PDF) with target dimensions so we prepare your 5–7 day pre-production sample accurately.",
        ],
      },
      {
        heading: "Align MOQs across shoe, logo, box and color",
        copy: [
          "Each layer has a clear, practical threshold: custom logo OEM starts at 50–100 pairs/style (existing styles from 50 pairs; 12–18d bulk), neutral box + custom sticker starts at 50 pairs (no plate fee), custom printed retail boxes start at 300–500 pcs (15–20d bulk), and custom upper colorways on open-mold soles start at 300 pairs/color (20–30d bulk).",
        ],
      },
      {
        heading: "Optimize packing to protect unit margin",
        copy: [
          "For Amazon FBA and DTC 3PLs, 25-pair OPP polybag cartons (69 × 59 × 33.5 cm, ~17 kg, 0.1364 CBM) keep gross weight under 50 lb / 22 kg and cut volumetric freight nearly in half vs. 12-pair boxed cartons. Approve both the branded shoe sample and your polybag/box label artwork before bulk starts.",
        ],
      },
      {
        heading: "Confirm the order with clean payment protection",
        copy: [
          "Lock pairs per color/size, approved sample reference, packing marks, FOB price and delivery handover (China freight forwarder warehouse or international freight quote). Beiqiang’s website is not a card checkout: formal transactions run through Alibaba Trade Assurance or a signed bilateral contract.",
        ],
      },
    ],
    checklist: [
      "Base open-mold style code and sales channel",
      "Target batch tier (50–100 Logo OEM vs. 300 Custom Color)",
      "Vector logo artwork (AI/PDF) and placement",
      "Packing format (25-pair OPP polybag vs. neutral/printed box)",
      "Sample sign-off scope (fit + logo + label)",
      "China forwarder warehouse or destination port",
    ],
    relatedProductCodes: [
      "BQ002",
      "BQ-OX01",
      "BQ-WK01",
      "BQ001",
    ],
    nextStep: "Send your base style, logo file and estimated batch size (50–300+ pairs) for a 24-hour FOB and sample plan.",
  },
  {
    slug: "shoe-moq-guide",
    title: "Shoe MOQ: How Minimum Order Quantity Works",
    description: "Understand exact footwear MOQ tiers across stock trials (2 pairs), light private label (50–100 pairs), packaging (50 / 300–500 pcs) and custom colorways (300 pairs).",
    eyebrow: "BUYING GUIDE",
    audience: "For footwear buyers and brands",
    readingTime: "5-minute guide",
    updated: "2026-12-30",
    introduction: "Minimum order quantity is one of the first numbers buyers ask—and the easiest to misread when suppliers quote a single number without units. In footwear manufacturing, the base shoe, logo application, shoe box and custom upper colorway each carry their own operational threshold.",
    outcome: "Use exact units (per style vs. per color vs. per box run) to compare factory quotations apples-to-apples.",
    sections: [
      {
        heading: "Why one shoe carries separate MOQ layers",
        copy: [
          "Adding a custom insole print or woven label to a running style is a finishing step, whereas dyeing custom flyknit yarn or printing offset color boxes triggers upstream mill and print-shop minimums. Separating those layers lets small brands start fast without over-ordering.",
        ],
      },
      {
        heading: "Beiqiang's clear MOQ ladder (exact units)",
        copy: [
          "Here is how our Quanzhou factory structures low-MOQ private label on existing open-mold EVA soles:",
        ],
        bullets: [
          "2 pairs (mixed colors & sizes) — Ready-stock sample trial ($10.5–$15/pair ref. + freight, dispatches in 1–5 days; stock sample fees are non-refundable).",
          "50–100 pairs / style — Light private label custom logo (insole print, heat transfer, woven label; existing styles from 50 pairs; 5–7d sample, 12–18d bulk).",
          "50 pairs / 300–500 pcs — Neutral box + custom label from 50 pairs (no plate fee); custom printed retail color box from 300–500 pcs (7–10d sample, 15–20d bulk).",
          "300 pairs / color — Custom upper colorway on existing open-mold EVA outsoles with zero sole tooling fee (7–12d sample, 20–30d bulk).",
        ],
      },
      {
        heading: "Check what unit every supplier quote counts in",
        copy: [
          "Always confirm whether a quoted minimum is counted per style (mixed colors/sizes allowed) or per single colorway. 100 pairs/style across two colors is a very different inventory commitment from 300 pairs per colorway.",
        ],
      },
      {
        heading: "MOQ vs. total landed cost",
        copy: [
          "Unit FOB price ($8–$15/pair typical wholesale range) is only half the equation. Packing 25 pairs/carton in OPP polybags (69 × 59 × 33.5 cm, ~17 kg, 0.1364 CBM) cuts volumetric freight nearly in half compared with 12-pair boxed cartons—often saving $1.50–$3.00+ per pair in shipping on small first runs.",
        ],
      },
      {
        heading: "How to request an exact MOQ & price sheet",
        copy: [
          "Example inquiry: 'We plan 100 pairs of BQ002 (50 Grey/White, 50 Black/White across EU 39–45) with our insole logo and 25-pair OPP polybag FNSKU packing. Please confirm FOB price, logo setup fee, sample lead time and delivery to our China forwarder warehouse.'",
        ],
      },
    ],
    checklist: [
      "Target style codes and colors",
      "Expected pairs per style and per color",
      "Branding craft (insole print, heat transfer, woven label)",
      "Exact unit each MOQ is counted in",
      "Packing tier (25-pair OPP polybag, 50-pair neutral box, or 300–500 printed box)",
      "China forwarder warehouse or destination port",
    ],
    relatedProductCodes: [
      "BQ002",
      "BQ001",
      "BQ-OX01",
      "BQ031",
    ],
    nextStep: "Send your target style, color split and planned quantity—we confirm exact MOQ and FOB tiers in writing within 24 hours.",
  },
  {
    slug: "oem-vs-odm-shoes",
    title: "OEM vs ODM Shoes: Which Model Fits Your Order",
    description: "The practical difference between branding an open-mold ODM shoe (from 50–100 pairs) and building bespoke OEM tooling, and how to pick the fastest path.",
    eyebrow: "BUYING GUIDE",
    audience: "For brand owners and sourcing teams",
    readingTime: "5-minute guide",
    updated: "2026-12-30",
    introduction: "In footwear sourcing, OEM and ODM answer one practical question: are you branding an already-tooled open-mold shoe (fast, zero sole tooling fee, 50–300 pairs MOQ), or developing a brand-new outsole and last from scratch?",
    outcome: "Pick the exact path that fits your budget and launch timeline so you never overpay for tooling you do not need yet.",
    sections: [
      {
        heading: "Open-mold ODM / Light Private Label (50–300 pairs)",
        copy: [
          "The factory already owns the verified last and metal EVA outsole molds. You start from a proven style—adding your insole/tongue/heel logo from 50–100 pairs/style (12–18d bulk), neutral box labels from 50 pairs, custom printed boxes from 300–500 pcs, or custom upper yarn colorways from 300 pairs/color (20–30d bulk) with zero sole tooling fee.",
        ],
      },
      {
        heading: "Bespoke OEM development (custom last or outsole mold)",
        copy: [
          "When your brand needs a proprietary tread pattern, custom midsole geometry or exclusive last shape, the factory cuts a new multi-size mold set (typically $1,500–$3,000+ depending on material and size count) and schedules dedicated development sampling before bulk.",
        ],
      },
      {
        heading: "Why smart DTC brands start open-mold, then tool bespoke",
        copy: [
          "Proving demand on a 50–300 pair open-mold flyknit batch validates your ad creative, return rate and sizing curve in 2–4 weeks. Once a silhouette hits consistent monthly reorders, reinvesting profit into an exclusive outsole mold makes clear commercial sense.",
        ],
      },
      {
        heading: "What to send before asking for development cost",
        copy: [
          "Share a reference shoe or sketch, separate must-change elements from flexible details, and state your target batch size. We tell you honestly within 24–48 hours which elements fit existing open molds and which require new tooling.",
        ],
      },
      {
        heading: "A simple decision rule",
        copy: [
          "Need speed, low MOQ (50–300 pairs) and zero sole tooling cost? Start on our open-mold ODM silhouettes. Need proprietary sole geometry for an established brand? Plan bespoke OEM tooling with separate mold and unit-price lines.",
        ],
      },
    ],
    checklist: [
      "Can an existing open-mold EVA outsole fit your silhouette",
      "Must-change elements (logo, upper color, knit pattern, box)",
      "Target launch volume (50–100 / 300 / 1,000+ pairs)",
      "Reference shoe, sketch or Pantone codes ready",
      "Any custom outsole/last tooling budget",
      "Target launch date and delivery destination",
    ],
    relatedProductCodes: [
      "BQ-OX01",
      "BQ-WK01",
      "BQ002",
      "BQ031",
    ],
    nextStep: "Tell us whether you want 50–300 pair open-mold private label or bespoke development, and send your reference.",
  },
  {
    slug: "shoe-factory-audit-checklist",
    title: "Shoe Factory Audit: What Buyers Can Verify",
    description: "Practical ways to evaluate a China footwear manufacturer remotely and on-site—focusing on production ownership, sample consistency, QC discipline and honest documentation.",
    eyebrow: "BUYING GUIDE",
    audience: "For buying teams and sourcing managers",
    readingTime: "5-minute guide",
    updated: "2026-12-30",
    introduction: "Evaluating a shoe factory comes down to separating real production discipline from sales claims. Whether you are placing a 100-pair Amazon FBA trial or scaling recurring wholesale containers, here is what genuinely tells you if a Quanzhou supplier will deliver consistent pairs.",
    outcome: "Use a clear, verifiable checklist covering remote checks, physical sample tests, on-site workshop inspection and exact documentation.",
    sections: [
      {
        heading: "Match the review level to your order stage",
        copy: [
          "For first trials (50–300 pairs), remote verification plus physical 2-pair sample dissection and pre-shipment QC photos gives you fast, reliable signal. For recurring retail programs, add a third-party pre-shipment inspection (AQL) or on-site audit.",
        ],
      },
      {
        heading: "What you can verify remotely in 48 hours",
        copy: [
          "Check consistent business registration details, real workshop/stitching/packing media, exact measured carton specs (like 25-pair 69 × 59 × 33.5 cm ~17 kg polybag cartons), and whether answers on MOQ, lead times and sole tooling stay transparent and consistent across quotes.",
        ],
      },
      {
        heading: "What matters most on the factory floor",
        copy: [
          "When visiting Quanzhou or reviewing a live floor walkthrough, watch the operational checkpoints that control defect rates:",
        ],
        bullets: [
          "Upper and EVA outsole material storage (dry, organized by lot)",
          "Stitching, lasting and primer/adhesive application stations",
          "In-line pairing, symmetry and insole cm length checks",
          "Finished-goods manual QC and glue-seam inspection",
          "Export carton weighing, FNSKU/barcode labeling and staging",
        ],
      },
      {
        heading: "Verify documents by name—never accept vague claims",
        copy: [
          "Be cautious of generic badges or unverified annual output claims. Ask specifically for the exact business license, lab test report or compliance document your target channel requires, and confirm scope and cost upfront before ordering.",
        ],
      },
      {
        heading: "Document observations clearly for your buying team",
        copy: [
          "Keep a crisp one-page scorecard covering: (1) physical sample fit/flex/bonding pass, (2) confirmed FOB & carton math, (3) observed workshop/QC capabilities, and (4) any required third-party inspection booked before balance payment.",
        ],
      },
    ],
    checklist: [
      "Order stage and review type (remote + sample vs. third-party AQL)",
      "Exact channel compliance documents needed by name",
      "Physical sample check (forefoot last, flex, bonding, cm length)",
      "Workshop QC and packing controls verified",
      "Confirmed Alibaba Trade Assurance or bilateral contract terms",
      "Pre-shipment photo/video or third-party inspection plan",
    ],
    relatedProductCodes: [
      "BQ002",
      "BQ-OX01",
      "BQ-WK01",
      "BQ031",
    ],
    nextStep: "Share your supplier review scope or schedule a live factory video walkthrough with our Quanzhou team.",
  },
  {
    slug: "how-to-order-shoes-from-china-factory",
    title: "How to Order Shoes From a China Factory",
    description: "A 6-stage walkthrough from 2-pair rapid sampling to 50–300+ pair private-label production, QC and China forwarder or air/sea handover.",
    eyebrow: "BUYING GUIDE",
    audience: "For first-time and repeat footwear buyers",
    readingTime: "6-minute guide",
    updated: "2026-12-30",
    introduction: "Ordering direct from a Quanzhou shoe factory is straightforward when each step closes cleanly before the next begins. Here is the exact 6-stage workflow our buyers follow—from 2-pair stock trials to scaled bulk reorders.",
    outcome: "Know exact timelines, costs and sign-off milestones from first message to warehouse arrival.",
    sections: [
      {
        heading: "Stage 1 — Shortlist & 24-hour FOB quote",
        copy: [
          "Pick 2–4 styles (e.g., wide-toe slip-ons, knit dress oxfords or work slip-ons), share your planned volume (50–100 Logo OEM vs. 300 Custom Color), EU size range and delivery method. We send a line-item FOB quote within 24 hours.",
        ],
      },
      {
        heading: "Stage 2 — 2-pair stock trial (1–5 days) & logo sample (5–7 days)",
        copy: [
          "Verify base fit, forefoot space, cm insole length and sole flex on 2 ready-stock pairs ($10.5–$15/pair ref. + freight; 1–2 days typical dispatch). For branded runs, approve your custom logo pre-production sample (5–7 days) or custom colorway sample (7–12 days).",
        ],
      },
      {
        heading: "Stage 3 — Lock final specification & packing math",
        copy: [
          "Confirm exact pairs per color/size, logo placement, barcode/FNSKU labels, and carton spec: 25 pairs/carton OPP polybag (69 × 59 × 33.5 cm, ~17 kg, 0.1364 CBM) or 12 pairs/carton retail boxes.",
        ],
      },
      {
        heading: "Stage 4 — Protected B2B order & deposit",
        copy: [
          "Beiqiang’s website is not a card checkout: formal orders proceed via Alibaba Trade Assurance or a signed bilateral contract with clear deposit, balance and lead-time terms in writing.",
        ],
      },
      {
        heading: "Stage 5 — Production (12–30 days) & manual QC",
        copy: [
          "Bulk production runs 12–18 days for light private label, 15–20 days with custom retail boxes, or 20–30 days for custom colorways. Before packing, we run manual checks on pairing, bonding, logo alignment and cm sizing, sharing photo/video QC verification.",
        ],
      },
      {
        heading: "Stage 6 — Export packing & forwarder/freight handover",
        copy: [
          "Confirm carton counts, gross weights and shipping marks against your packing list. We deliver directly to your designated China freight forwarder warehouse, or arrange international air/sea freight once destination and volume are confirmed.",
        ],
      },
    ],
    checklist: [
      "Target styles, colors, pairs and EU size ratio",
      "2-pair stock trial & logo/colorway sample approval",
      "Written FOB quotation & lead-time confirmation",
      "Packing format (25-pair OPP polybag vs. 12-pair boxed)",
      "Alibaba Trade Assurance or bilateral contract",
      "China forwarder handover or international freight quote",
    ],
    relatedProductCodes: [
      "BQ002",
      "BQ001",
      "BQ-OX01",
      "BQ031",
    ],
    nextStep: "Send your shortlist, quantity and destination—we will map out Stage 1 & 2 within 24 hours.",
  },
  {
    slug: "wide-fit-shoes-sourcing-guide",
    title: "Wide Fit Shoes: How to Source Wide and Extra Wide Styles",
    description: "How forefoot toe-box width, midfoot girth and last shape actually work in footwear production, and what to verify on a 2-pair sample before bulk.",
    eyebrow: "BUYING GUIDE",
    audience: "For comfort-footwear importers, Amazon FBA & DTC brands",
    readingTime: "6-minute guide",
    updated: "2026-12-30",
    introduction: "Wide-toe and wide-fit comfort footwear is one of the highest-margin niches on Amazon and Shopify—and one of the easiest to get wrong when buyers rely on photos instead of real last dimensions. Here is how to specify forefoot room clearly so your samples and bulk runs stay consistent.",
    outcome: "Turn 'wide fit' into measurable insole width, forefoot volume and last criteria you can verify on a physical 2-pair sample.",
    sections: [
      {
        heading: "Four distinct dimensions behind 'wide'",
        copy: [
          "Toe-box width (space for toes to splay), overall last width, midfoot girth (under the arch), and instep height (volume over the top of the foot) solve different buyer pain points. Identify which dimension drives your customers' reviews—barefoot/natural-splay buyers prioritize an anatomical wide toe box, while swollen-foot or winter-sock wearers also need generous instep depth.",
        ],
      },
      {
        heading: "Why real width starts at the last—never by sizing up",
        copy: [
          "Sizing up stretches length while keeping a tapered toe shape intact, creating heel slip and returns. True wide-toe comfort is built into the shoe last and outsole mold from the beginning—as on our verified wide-toe slip-ons (BQ002, BQ001), wide lace-ups (BQ031), and 6E plush winter boots (BQ-LQ069).",
        ],
      },
      {
        heading: "What to write in your brief",
        copy: [
          "Describe the exact customer fit goal and share a reference benchmark—for example: 'US/EU comfort buyers need zero pinky-toe pinch in EU 42 with a removable insole for custom inserts.' Pair that with target cm insole length per size so we match the right open-mold last immediately.",
        ],
      },
      {
        heading: "Using cm measurements instead of inconsistent E/2E/4E letters",
        copy: [
          "Letter width codes (2E, 4E, 6E) vary across US, UK and Asian factories. Backing your label with exact millimeter/centimeter insole length and ball-of-foot width eliminates miscommunication and lets you publish accurate size charts that cut e-commerce returns.",
        ],
      },
      {
        heading: "Checking a 2-pair wide-toe sample properly",
        copy: [
          "Test two styles in the same EU size (dispatched in 1–5 days): measure insole length and ball width in cm, flex the forefoot to verify a soft Strobel board, and wear-test with the socks your target buyer uses (thin athletic socks vs. thick winter socks).",
        ],
      },
      {
        heading: "Three costly mistakes to avoid",
        copy: [
          "Never trust thin stretchy knit stretched over a narrow sole; never assume one width measurement applies across different outsole molds; and always lock your wide-toe base style before quoting custom logo or colorway runs.",
        ],
      },
    ],
    checklist: [
      "Primary fit target (wide toe splay, midfoot girth, or high instep)",
      "Target cm insole length & ball width benchmark",
      "Verified wide-toe styles to sample side by side (e.g. BQ002, BQ001, BQ031)",
      "Removable insole or winter-sock clearance needs",
      "Target retail channel (Amazon FBA, Shopify DTC, retail)",
      "Bulk tier (50–100 Logo OEM or 300 Custom Color)",
    ],
    relatedProductCodes: [
      "BQ002",
      "BQ001",
      "BQ031",
    ],
    relatedCollection: "wide-toe-box",
    nextStep: "Share your fit goal and target EU size range—we will recommend 2–3 verified wide-toe styles to test in 1–5 days.",
  },
  {
    slug: "300-pair-flyknit-private-label-shoe-manufacturing-quanzhou",
    title: "How Low-MOQ Private Label Flyknit Shoe Manufacturing (50–300 Pairs) Works in Quanzhou",
    description: "Practical factory guide for DTC brands, Amazon/Shopify sellers, and uniform buyers sourcing 50–100 pair custom-logo and 300-pair custom-colorway flyknit EVA shoes in Quanzhou with zero sole tooling fees.",
    eyebrow: "PRIVATE LABEL & LOW-MOQ GUIDE",
    audience: "Emerging DTC footwear brands, Amazon/Shopify sellers, and uniform distributors",
    readingTime: "4-minute guide",
    updated: "2026-12-30",
    introduction: "Most export shoe factories in Fujian require 1,000–3,000 pairs per colorway because cutting a new full-size outsole mold costs thousands of dollars. By building on verified open-mold EVA outsoles in Quanzhou, growing brands can now launch custom-logo flyknit shoes from 50–100 pairs/style and custom upper colorways from 300 pairs/color—with zero new sole tooling fees.",
    outcome: "See exact MOQ tiers (2 / 50–100 / 300), realistic 5–12 day sampling and 12–30 day bulk timelines, and 25-pair OPP polybag carton specs.",
    sections: [
      {
        heading: "Why open-mold EVA outsoles unlock 50–300 pair private label",
        copy: [
          "The heaviest fixed cost in footwear manufacturing is outsole tooling across 8 to 10 EU sizes ($1,500–$3,000+). Operating our 3,000+ m² Quanzhou floor (est. 2015) alongside local cluster collaboration, Beiqiang lets buyers reuse proven open-mold EVA outsoles with zero mold fees.",
          "Your capital goes straight into what converts customers: custom flyknit upper textures (like BQ-OX01 brogue dress knits or BQ-WK01 splash-resistant work knits), crisp brand logos, and clean FBA/retail packaging.",
        ],
        bullets: [
          "Men's flat lightweight EVA open molds covering extended EU 38–47 (e.g., BQ-OX01 knit dress oxford & BQ031 wide-toe lace-up)",
          "Unisex cushioned sculpted EVA open molds covering EU 36–45 (e.g., BQ-WK01 water-repellent work slip-on, BQ002 wide-toe slip-on & BQ008 cushioned sneaker)",
          "Zero new outsole tooling fee on verified existing sole molds",
        ],
      },
      {
        heading: "Clear MOQ ladder: 2 pairs vs. 50–100 pairs vs. 300 pairs",
        copy: [
          "Each stage matches your current validation level so you scale inventory smoothly without tying up cash:",
        ],
        bullets: [
          "2 Pairs (Ready-Stock Trial): Mixed colors & sizes ($10.5–$15/pair ref. + freight, non-refundable), dispatches in 1–5 days (typically 1–2 days in-stock).",
          "50–100 Pairs / Style (Light Private Label Logo OEM): Insole print, heat transfer or woven logo on existing styles (from 50 pairs); sampling 5–7 days, bulk 12–18 days. Neutral box + custom label starts from 50 pairs (no plate fee).",
          "300–500 Pcs (Custom Printed Retail Color Boxes): $50–$80 sampling, 7–10d sample, 15–20d bulk.",
          "300 Pairs / Color (Custom Colorway OEM): Custom flyknit upper yarn colorway on open-mold EVA outsoles (zero sole tooling fee); $50–$80/style sampling, 7–12d sample, 20–30d bulk.",
        ],
      },
      {
        heading: "Export cartons, lead time and shipping",
        copy: [
          "Cut shipping cost with our measured 25-pair OPP polybag master carton (69 × 59 × 33.5 cm, ~17 kg gross, 0.1364 CBM—under Amazon's 50 lb / 22 kg guideline and ~50% lower volumetric weight than 12-pair boxed cartons at ~64 × 44 × 36 cm, 9–12 kg).",
          "We deliver directly to your designated China freight forwarder warehouse, or quote international air/sea freight once destination and quantity are confirmed. Formal orders proceed via Alibaba Trade Assurance or a signed bilateral contract.",
        ],
      },
    ],
    checklist: [
      "Target open-mold silhouette (wide-toe slip-on, dress knit oxford, or work slip-on)",
      "Target tier (2-pair trial, 50–100 Logo OEM, or 300 custom colorway)",
      "Preferred EU size run (Men's EU 38–47 or Unisex EU 36–45) and color split",
      "Vector brand logo file (AI/PDF) and placement (insole, tongue, heel, box)",
      "Packing format (25-pair OPP polybag + FNSKU vs. 12-pair boxed) & China forwarder or destination",
    ],
    relatedProductCodes: [
      "BQ-OX01",
      "BQ-WK01",
      "BQ002",
      "BQ031",
    ],
    relatedCollection: "breathable-lace-up",
    nextStep: "Share your target style, batch tier (50–100 or 300 pairs) and packing plan—we reply within 24 hours with a complete FOB and sample breakdown.",
  },
];
export function getBuyerResource(slug: string) { return buyerResources.find(r => r.slug === slug); }
