import type { PublicLocale, WholesaleSlug } from "../lib/public-locales.ts";

export type SolutionSpecTable = {
  eyebrow: string;
  heading: string;
  lead: string;
  columns: readonly string[];
  highlightColumnIndex?: number;
  rows: readonly (readonly string[])[];
  boundaryNote?: string;
};

type Programme = {
  title: string;
  intro: string;
  question: string;
  answer: string;
  extraFaqs?: readonly (readonly [string, string])[];
  specTable?: SolutionSpecTable;
};

type FactoryProof = {
  eyebrow: string;
  heading: string;
  body: string;
  cta: string;
  captions: [string, string, string];
};

type Copy = {
  sample: string;
  quote: string;
  catalogPdf: string;
  styles: string;
  questions: string;
  relatedHeading: string;
  factory: string;
  sampleQuestion: string;
  sampleAnswer: string;
  factoryProof: FactoryProof;
  pages: Record<WholesaleSlug, Programme>;
};

export const wholesaleCopy: Record<PublicLocale, Copy> = {
  en: {
    sample: "Order 2-Pair Sample",
    quote: "Request Wholesale Quote",
    catalogPdf: "Download 4-Page Factory Lookbook (PDF)",
    styles: "Compare the styles",
    questions: "Buyer questions",
    relatedHeading: "More direct-factory sourcing programs",
    factory: "Quanzhou Direct Factory · Est. 2015 · 3,000+ m² Floor · 50–100 Pair Logo OEM",
    sampleQuestion: "What should I specify for a 2-pair stock trial?",
    sampleAnswer: "Share the style code, colour and EU size for each pair. Stock trial samples run $10.5–$15/pair reference plus freight (non-refundable) and dispatch in 1–5 days (typically 1–2 days for in-stock styles).",
    factoryProof: {
      eyebrow: "INSIDE OUR QUANZHOU WORKSHOP",
      heading: "Built on dedicated wide-toe and extended-size lasts.",
      body: "Since 2015, our 3,000+ m² Quanzhou floor and local footwear cluster collaboration combine in-house stitching, lasting, manual QC and export packing—supporting both 2-pair rapid trials and scaled bulk runs scheduled to order.",
      cta: "Watch our Quanzhou factory tour",
      captions: ["Quanzhou factory entrance", "In-house stitching & lasting floor", "Finished orders staged for dispatch"],
    },
    pages: {
      "wide-toe-box-shoes-wholesale": {
        title: "Wholesale shoes with a wide toe box",
        intro: "Build a high-margin comfort range around true forefoot room. Compare zero-pinch flyknit slip-ons (BQ002, BQ001) and wide lace-ups (BQ031), test 2 ready-stock pairs in 1–5 days, then launch custom logo OEM from 50–100 pairs/style.",
        question: "How can I compare toe room between two wide-toe styles?",
        answer: "Order the same EU size in both styles and compare measured insole length (cm), ball-of-foot width and forefoot toe depth. Keep the style code tied to each measurement when locking your 50–100 pair or bulk size ratio.",
      },
      "big-size-eu-48-mens-shoes-factory": {
        title: "Men’s wholesale footwear up to EU 48",
        intro: "Capture underserved big-size demand with factory-direct comfort trainers, slip-ons and loafers extending up to EU 48. Every style below carries verified extended sizing—ready for 2-pair fit checks and 50–100 pair private-label runs.",
        question: "How should I specify extended sizes (EU 46–48) in a wholesale order?",
        answer: "List pairs per size and colour against each style code and share your target cm insole length for EU 48. We verify EU 48 insole length on physical samples before bulk production.",
      },
      "6e-wide-winter-boots-oem": {
        title: "6E wide winter boots for OEM orders",
        intro: "Lead with BQ-LQ069—a lace-up winter boot built on a 6E forefoot last with thick plush lining—and compare it alongside wide-toe plush-lined BQ-LQ062-1 and padded-collar BQ-LQ016 for cold-weather comfort assortments.",
        question: "Which model should I sample first for a 6E winter boot program?",
        answer: "Sample BQ-LQ069 with your target forefoot width and test it with thick winter socks. Compare BQ-LQ062-1 for a low-cut wide-toe winter slip-on option, and confirm BQ-LQ016 width and lining specs alongside your size run.",
      },
      "breathable-knit-walking-shoes-oem": {
        title: "Breathable knit walking shoes OEM factory",
        intro: "Source directly from our Quanzhou flyknit and EVA own-factory line across EU 35–47: wide-toe slip-ons (BQ002, BQ001, BQ-9002), dress knit oxfords (BQ-OX01), water-repellent work slip-ons (BQ-WK01), and everyday walkers (BQ031, BQ037, BQ053).",
        question: "How do open-mold EVA soles cut MOQ and tooling cost for private label?",
        answer: "Building on our verified open-mold EVA outsoles eliminates $1,500–$3,000+ in outsole mold tooling. Add custom insole, heat-transfer or woven logos from 50–100 pairs/style (5–7d sample, 12–18d bulk), neutral box + custom label from 50 pairs (no plate fee), custom printed boxes from 300–500 pcs (15–20d bulk), or custom upper colourways from 300 pairs/colour (20–30d bulk).",
      },
      "amazon-fba-shopify-shoe-supplier": {
        title: "Amazon FBA, Shopify DTC & TikTok Shop Wide-Toe Shoe Supplier",
        intro: "Built for Amazon FBA ($35+ comfort niche), Shopify DTC, and TikTok Shop footwear sellers launching barefoot-inspired wide-toe slip-ons, commuter knit walkers, and standing work shoes. Skip 1,200-pair factory gates: test 2 ready-stock pairs in 1–5 days, launch custom logo OEM from 50–100 pairs/style (12–18d bulk), and customize colourways from 300 pairs/colour on blank open-mold EVA outsoles with zero sole tooling fee. Every order supports FNSKU/UPC barcode labeling, suffocation-warning OPP polybags packed in either our 20-pair strict Amazon FBA carton (62 × 42 × 38 cm, ~12.5 kg / 27.6 lb, 0.099 CBM — passes BOTH <50 lb AND <25 in standard box limits) or 25-pair ocean/3PL OPP carton (69 × 59 × 33.5 cm, ~17 kg, 0.1364 CBM — under 50 lb while cutting volumetric freight nearly in half vs. boxed), measured cm insole charts to cut return rates, and heat/hydrolysis-resistant bonding engineered for ocean transit.",
        question: "How do you prep low-MOQ private-label shoes for Amazon FBA and Shopify fulfillment?",
        answer: "Start on our blank open-mold EVA soles (zero sole tooling fee) with custom insole, heat-transfer or woven logo from 50–100 pairs/style (5–7d sampling, 12–18d bulk), neutral box + custom label from 50 pairs (no plate fee), or custom printed retail boxes from 300–500 pcs. For FBA & 3PL shipping, we apply FNSKU/UPC barcodes and suffocation-warning OPP polybags packed either 20 pairs/carton (62 × 42 × 38 cm, ~12.5 kg / 27.6 lb, 0.099 CBM — strictly under both Amazon's <50 lb weight and <25 in single-side limits) or 25 pairs/carton (69 × 59 × 33.5 cm, ~17 kg, 0.1364 CBM — under 50 lb for 3PL/sea freight, ~50% lower volumetric weight than 12-pair boxed cartons). We verify measured cm insole length per size to lower fit returns, use heat- and hydrolysis-resistant adhesives for ocean containers, and deliver directly to your designated China freight forwarder warehouse or quote international air/sea freight once destination and quantity are confirmed.",
      },
      "mens-knit-dress-oxford-shoes-wholesale": {
        title: "Men’s Knit Dress Oxford Shoes Wholesale & 50-Pair Logo OEM",
        intro: "Capture the high-margin smart-casual commuter segment with our Quanzhou own-factory hero BQ-OX01 ($8.60–$9.90 FOB ref., Men’s EU 38–47): a breathable wingtip brogue flyknit upper paired with an open-mold pure-white flat EVA outsole and clean blank microfiber tongue, heel counter and removable insole logo zones. Start with 2-pair evaluation samples (1–5d dispatch), launch custom private-label branding from 50–100 pairs/style (5–7d sample, 12–18d bulk), or develop custom knit yarn colourways from 300 pairs/colour with $0 outsole tooling fee.",
        question: "Where can our brand logo be applied on BQ-OX01 knit dress oxfords at 50–100 pairs?",
        answer: "BQ-OX01 is built specifically for clean private-label execution without third-party clutter: unbranded microfiber patches on the tongue and heel counter plus a removable insole accept debossed/embossed patches, heat-transfer logos, woven labels, or printed insole marks from 50–100 pairs/style ($30–$50/style setup, 5–7d sampling, 12–18d bulk). Pair with neutral boxes + custom sticker labels from 50 pairs (no plate fee) or custom printed retail boxes from 300–500 pcs (15–20d bulk), and custom upper yarn colours from 300 pairs/colour ($0 outsole mold fee, 20–30d bulk).",
        extraFaqs: [
          [
            "What export carton options fit Amazon FBA and Shopify 3PL shipments for BQ-OX01?",
            "Choose between three transparent export cartons: 20-pair strict Amazon FBA OPP carton (62 × 42 × 38 cm / 24.4 × 16.5 × 15.0 in, ~12.5 kg / 27.6 lb, 0.099 CBM — passes BOTH Amazon’s <50 lb weight cap and <25 in single-side standard box rule), 25-pair ocean/3PL OPP carton (69 × 59 × 33.5 cm, ~17 kg, 0.1364 CBM — <50 lb friendly and cuts volumetric CBM nearly in half vs. boxed), or 12-pair neutral shoe box carton (64 × 44 × 36 cm, ~11 kg, 0.1014 CBM). We deliver directly to your designated China freight forwarder warehouse or quote international air/sea freight once destination and quantity are confirmed.",
          ],
        ],
        specTable: {
          eyebrow: "HERO SPECIFICATION · BQ-OX01 KNIT DRESS OXFORD",
          heading: "Blank private-label architecture engineered for $69–$89 DTC & FBA margins.",
          lead: "Review the verified Quanzhou factory construction, transparent FOB tiers, logo placement zones, and export packing specs before requesting your evaluation pair.",
          columns: ["Specification", "BQ-OX01 Hero Configuration", "Buyer Commercial Advantage"],
          highlightColumnIndex: 1,
          rows: [
            ["FOB Reference Ladder", "50+: $9.90 · 100+: $9.20 · 300+: $8.60 / pair", "Strong product margin headroom at $69–$89 smart-casual retail"],
            ["Size Run & Upper", "Men’s EU 38–47 · Wingtip brogue breathable flyknit", "Covers underserved EU 46–47 men’s commuter demand"],
            ["Outsole Tooling", "Open-mold pure-white flat lightweight EVA ($0 sole mold)", "Saves $1,500–$3,000+ in outsole mold tooling vs. custom-mold factories"],
            ["Clean Logo Zones", "Blank microfiber tongue patch, heel counter & removable insole", "50–100 pairs/style Logo OEM ($30–$50 setup, 5–7d sample, 12–18d bulk)"],
            ["Custom Colourways & Box", "300 pairs/colour yarn OEM (20–30d) · Neutral box + label from 50 prs", "Scale exclusive navy, grey, tan or all-black colourways without tooling lock-in"],
            ["Export Cartons (FBA / 3PL)", "20-pr FBA OPP (62×42×38 cm, ~12.5 kg, <25 in) · 25-pr OPP (17 kg) · 12-pr Box", "Strict Amazon <25 in & <50 lb compliance or maximum CBM savings for sea freight"],
          ],
          boundaryNote: "Indicative FOB China reference prices exclude international freight, duties, and custom packaging upgrades. Exact unit pricing, measured cm insole chart, and delivery schedule are confirmed in writing within 24 hours.",
        },
      },
      "water-repellent-standing-work-shoes-oem": {
        title: "Water-Repellent Standing Work Shoes OEM · 50-Pair Private Label",
        intro: "Source lightweight hands-free standing work slip-ons direct from our Quanzhou floor, led by hero BQ-WK01 ($9.20–$10.50 FOB ref., Unisex EU 36–45): a surface-treated water-repellent dense stretch-knit upper, matte hot-melt toe and heel scuff guards, and a thick cushioned all-black EVA outsole built for healthcare clinics, nursing stations, hospitality, and retail standing shifts. Start with 2-pair trials (1–5d dispatch), launch custom uniform or private-label logos from 50–100 pairs/style (12–18d bulk), and choose 20-pair <25 in FBA or 25-pair 17 kg OPP cartons.",
        question: "What is the exact protection boundary of BQ-WK01 water-repellent knit work shoes?",
        answer: "BQ-WK01 uses a surface-treated dense stretch-knit upper designed to bead everyday light liquid splashes (water, coffee, light beverage spills) while remaining breathable and lightweight (~420–520 g/pair est. at EU 41/42) for long standing shifts in clinics, hospitality front-of-house, and retail. It is NOT a submerged waterproof membrane boot and is NOT rated for ASTM F2413 / EN ISO 20345 steel-toe or industrial PPE safety standards. Stating this boundary clearly helps your brand earn buyer trust and avoid mismatched returns.",
        extraFaqs: [
          [
            "Can uniform distributors and Amazon sellers order 50–100 pair Logo OEM with strict <25 in FBA cartons?",
            "Yes. On our open-mold all-black EVA outsole ($0 sole tooling fee), we add custom insole prints, tongue/heel heat transfers or woven labels from 50–100 pairs/style ($30–$50/style setup, 5–7d sample, 12–18d bulk), neutral box + custom labels from 50 pairs (no plate fee), or custom upper yarn colours from 300 pairs/colour (20–30d bulk). Pack 20 pairs/carton in our strict FBA OPP box (62 × 42 × 38 cm, ~12.5 kg / 27.6 lb, 0.099 CBM — passes BOTH <50 lb and <25 in limits) or 25 pairs/carton OPP (69 × 59 × 33.5 cm, ~17 kg) for 3PL/sea freight, delivered to your designated China forwarder warehouse or quoted by destination.",
          ],
        ],
        specTable: {
          eyebrow: "HONEST TECHNICAL BOUNDARY · AVOID MISLABELED RETURNS",
          heading: "Splash-Resistant Water-Repellent Knit vs. Submerged Waterproof Membrane / ASTM Steel-Toe Boots",
          lead: "Buyers and shift workers lose money when breathable knit work shoes are oversold as submerged waterproof or industrial safety boots. Use this transparent engineering matrix to position BQ-WK01 accurately.",
          columns: [
            "Performance Factor",
            "BQ-WK01 Splash-Resistant Knit (Beiqiang OEM)",
            "Submerged Waterproof Membrane Boot",
            "ASTM / EN ISO Steel-Toe Safety Boot",
          ],
          highlightColumnIndex: 1,
          rows: [
            [
              "Liquid Protection Scope",
              "Beads light everyday water & beverage splashes; breathable dense knit",
              "Sealed internal membrane for standing water, puddles & wet wash-down",
              "Heavy leather/rubber upper built for wet industrial job sites",
            ],
            [
              "Toe & Upper Protection",
              "Matte hot-melt toe & heel scuff guards; soft flexible toe box (NO steel toe)",
              "Semi-rigid outdoor shell; generally stiffer break-in",
              "Hard steel or composite impact toe cap (ASTM F2413 / EN ISO 20345)",
            ],
            [
              "Shift Weight & Airflow",
              "Ultra-lightweight (~420–520 g/pr est. EU 41/42) & high-airflow knit",
              "Moderate weight; trapped heat over 8–12 hour indoor shifts",
              "Heavy build (typically 900–1,400 g/pr); high foot fatigue indoors",
            ],
            [
              "Best-Fit Work Environment",
              "Healthcare clinics, nursing stations, hospitality, salons & retail standing shifts",
              "Outdoor rain, wet kitchen wash-down & agricultural work",
              "Construction sites, heavy warehousing & regulated PPE zones",
            ],
            [
              "OEM MOQ & Compliance Boundary",
              "50–100 prs/style Logo OEM ($9.20–$10.50 FOB ref., $0 sole mold); everyday comfort footwear — NOT submerged waterproof & NOT ASTM/EN ISO safety-rated",
              "Typically 500–1,500+ pairs MOQ plus seam/membrane leak testing",
              "High MOQ plus mandatory third-party PPE impact & slip lab testing",
            ],
          ],
          boundaryNote: "Honest B2B scope statement: BQ-WK01 is manufactured for light everyday splash resistance and lightweight all-day standing comfort. It is NOT submerged waterproof, NOT ASTM F2413 / EN ISO 20345 steel-toe safety-rated, and NOT a regulated clinical or prescription foot-care device.",
        },
      },
    },
  },
  de: {
    sample: "2 Musterpaare bestellen",
    quote: "Großhandelsangebot anfordern",
    catalogPdf: "4-Seiten-Werkskatalog (PDF)",
    styles: "Modelle im Vergleich",
    questions: "Fragen zum Einkauf",
    relatedHeading: "Weitere OEM- & Großhandelsprogramme",
    factory: "Direkt ab Werk Quanzhou · Seit 2015 · 3.000+ m² Fläche · Logo-OEM ab 50–100 Paar",
    sampleQuestion: "Welche Angaben braucht das Werk für 2 Lagermuster?",
    sampleAnswer: "Nennen Sie Modellnummer, Farbe und EU-Größe je Paar. Lagermuster liegen bei ca. 10,5–15 USD/Paar zzgl. Fracht (nicht erstattungsfähig) und werden in 1–5 Tagen versandt (Lagerware meist 1–2 Tage).",
    factoryProof: {
      eyebrow: "EINBLICK IN UNSER WERK IN QUANZHOU",
      heading: "Gefertigt auf Leisten für breiten Vorfuß und große Größen.",
      body: "Seit 2015 verbinden unsere über 3.000 m² Fertigungsfläche in Quanzhou und die flexible Zusammenarbeit im lokalen Schuhcluster eigene Schaftnäherei, Zwickerei, Qualitätskontrolle und Exportverpackung – für 2-Paar-Tests ebenso wie für nach Auftrag getaktete Serien.",
      cta: "Werksrundgang in Quanzhou ansehen",
      captions: ["Werkseingang in Quanzhou", "Eigene Näh- und Fertigungslinie", "Versandfertige Aufträge im Lager"],
    },
    pages: {
      "wide-toe-box-shoes-wholesale": {
        title: "Schuhe mit breiter Zehenbox für den Großhandel",
        intro: "Bauen Sie Ihr Komfortsortiment auf echter Vorfußfreiheit auf. Vergleichen Sie Strickslipper (BQ002, BQ001) und Schnürmodelle (BQ031), prüfen Sie 2 Lagermuster in 1–5 Tagen und starten Sie Eigenmarken-OEM ab 50–100 Paar/Modell.",
        question: "Wie vergleiche ich den Platz im Vorfußbereich?",
        answer: "Prüfen Sie bei gleicher EU-Größe die gemessene Innensohlenlänge (cm), die Ballenbreite und die Höhe über den Zehen. Ordnen Sie jedes Maß der Modellnummer zu, bevor Sie den Größenschlüssel festlegen.",
      },
      "big-size-eu-48-mens-shoes-factory": {
        title: "Herrenschuhe bis EU 48 direkt ab Werk",
        intro: "Ergänzen Sie Ihr Herrensortiment um Slipper, Loafer und Unisex-Sneaker bis EU 48 direkt ab Werk. Alle gezeigten Modelle umfassen EU 48 – bereit für 2-Paar-Passformtests und Kleinserien ab 50–100 Paar.",
        question: "Welche Angaben sind für große Größen (EU 46–48) wichtig?",
        answer: "Schlüsseln Sie je Modell die Paarzahl nach Größe und Farbe auf und nennen Sie Ihre Ziel-Innensohlenlänge (cm) für EU 48. Wir prüfen das Maß am Muster vor Serienstart.",
      },
      "6e-wide-winter-boots-oem": {
        title: "Winterstiefel mit 6E-Vorfußweite für Ihre OEM-Kollektion",
        intro: "Der Schnürstiefel BQ-LQ069 kombiniert Vorfußweite 6E mit dickem Plüschfutter. Zum Vergleich stehen der plüschgefütterte Halbschuh BQ-LQ062-1 und die Stiefelette BQ-LQ016 mit gepolstertem Schaftrand.",
        question: "Welches Modell eignet sich als 6E-Muster?",
        answer: "Testen Sie BQ-LQ069 mit Ihren Vorfußmaßen und Wintersocken. BQ-LQ062-1 bietet eine niedrig geschnittene Alternative mit breiter Zehenbox; bei BQ-LQ016 klären wir Weite und Futter passend zu Ihrer Größenreihe.",
      },
      "breathable-knit-walking-shoes-oem": {
        title: "Atmungsaktive Strick-Walkingschuhe direkt vom OEM-Werk",
        intro: "Unsere hauseigene Flyknit- und EVA-Linie aus Quanzhou deckt EU 35–47 ab: Slip-on-Modelle mit breiter Zehenbox (BQ002, BQ001, BQ-9002), Strick-Oxfords (BQ-OX01), wasserabweisende Arbeitsschuhe (BQ-WK01) und Alltagskomfort-Modelle (BQ031, BQ037, BQ053).",
        question: "Wie senken offene EVA-Sohlenformen MOQ und Werkzeugkosten?",
        answer: "Auf unseren vorhandenen offenen EVA-Sohlen entfallen Sohlenwerkzeugkosten komplett: Logo-OEM (Einlegesohle, Thermotransfer oder Webetikett) startet ab 50–100 Paar/Modell (Muster 5–7 Tage, Serie 12–18 Tage), neutrale Kartons mit Etikett ab 50 Paar (ohne Druckplattenkosten), bedruckte Verkaufskartons ab 300–500 Stk. (Serie 15–20 Tage) und eigene Obermaterial-Farben ab 300 Paar/Farbe (Serie 20–30 Tage).",
      },
      "amazon-fba-shopify-shoe-supplier": {
        title: "Amazon-FBA-, Shopify-DTC- & TikTok-Shop-Lieferant für Schuhe mit breiter Zehenbox",
        intro: "Speziell für Amazon-FBA-Händler, Shopify-DTC-Marken und TikTok-Shop-Seller im Segment komfortabler Barfuß- und Breitzehenschuhe. Statt 1.200-Paar-Hürden: 2 Lagermuster in 1–5 Tagen, Logo-OEM ab 50–100 Paar/Modell (12–18 Tage Serie) und eigene Farbstellungen ab 300 Paar/Farbe auf neutralen offenen EVA-Sohlen ohne Werkzeugkosten. FNSKU/UPC-Etikettierung, OPP-Polybeutel mit Erstickungswarnung wahlweise im strengen 20-Paar-FBA-Standardkarton (62 × 42 × 38 cm, ca. 12,5 kg, 0,099 CBM – unter <50 lb UND <25 in) oder im 25-Paar-Umkarton (69 × 59 × 33,5 cm, ca. 17 kg, 0,1364 CBM – unter 22 kg und fast 50 % weniger Volumengewicht als im Schuhkarton), gemessene cm-Innensohlentabellen sowie hitze- und hydrolysebeständige Verklebung für den Seetransport.",
        question: "Wie bereitet Beiqiang Kleinserien für Amazon FBA und Shopify-3PL vor?",
        answer: "Auf unseren offenen EVA-Sohlen ohne Sohlenwerkzeugkosten realisieren wir Ihr Logo ab 50–100 Paar/Modell (Muster 5–7 Tage, Serie 12–18 Tage), neutrale Kartons + Etikett ab 50 Paar (ohne Druckplattenkosten) oder bedruckte Kartons ab 300–500 Stk. Für FBA/3PL kleben wir FNSKU/UPC-Barcodes und verpacken in OPP-Polybeuteln mit Warnhinweis wahlweise zu 20 Paar/Karton (62 × 42 × 38 cm, ca. 12,5 kg, 0,099 CBM – erfüllt sowohl <50 lb als auch <25 in) oder 25 Paar/Karton (69 × 59 × 33,5 cm, ca. 17 kg, 0,1364 CBM – sicher unter 22 kg und ca. halbes Volumen gegenüber 12-Paar-Schuhkartons). Wir prüfen cm-Innensohlenlängen gegen Retouren, verwenden hitze- und hydrolysebeständigen Klebstoff für Containerfahrten und liefern direkt an Ihr benanntes Speditionslager in China oder erstellen ein Luft-/Seefrachtangebot je Zielort und Menge.",
      },
      "mens-knit-dress-oxford-shoes-wholesale": {
        title: "Herren Strick-Oxford-Schuhe Großhandel & Logo-OEM ab 50 Paar",
        intro: "Erschließen Sie das margenstarke Smart-Casual-Segment direkt ab Werk Quanzhou mit unserem Leitmodell BQ-OX01 (8,60–9,90 USD FOB-Richtwert, Herren EU 38–47): atmungsaktiver Brogue-Flyknit-Schaft auf offener, reinweißer flacher EVA-Sohle mit neutralen Mikrofaser-Logoflächen an Zunge, Ferse und Einlegesohle. 2 Musterpaare in 1–5 Tagen, Eigenmarken-Logo ab 50–100 Paar/Modell (12–18 Tage Serie) und eigene Garnfarben ab 300 Paar/Farbe ohne Sohlenformkosten.",
        question: "Wo lässt sich unser Markenlogo beim Strick-Oxford BQ-OX01 ab 50–100 Paar anbringen?",
        answer: "BQ-OX01 bietet neutrale Mikrofaser-Patches an Zunge und Fersenkappe sowie eine herausnehmbare Einlegesohle – ideal für Prägung, Thermotransfer, Webetiketten oder Einlegesohlendruck ab 50–100 Paar/Modell (30–50 USD Setup, Muster 5–7 Tage, Serie 12–18 Tage). Neutrale Box + Etikett ab 50 Paar (ohne Druckplattenkosten), bedruckte Verkaufskartons ab 300–500 Stk. und eigene Garnfarben ab 300 Paar/Farbe (0 USD Sohlenform).",
        extraFaqs: [
          [
            "Welche Exportkartons passen für Amazon FBA und 3PL beim Modell BQ-OX01?",
            "Wählen Sie zwischen dem strengen 20-Paar-FBA-OPP-Karton (62 × 42 × 38 cm, ca. 12,5 kg, 0,099 CBM – unter <50 lb und <25 in), dem 25-Paar-OPP-Karton für See-/3PL-Fracht (69 × 59 × 33,5 cm, ca. 17 kg, 0,1364 CBM) oder dem 12-Paar-Schuhkarton-Umkarton (64 × 44 × 36 cm, ca. 11 kg). Lieferung an Ihr Speditionslager in China oder Frachtangebot je Zielort.",
          ],
        ],
        specTable: {
          eyebrow: "LEITMODELL-SPEZIFIKATION · BQ-OX01 STRICK-OXFORD",
          heading: "Neutrale Eigenmarken-Basis für Smart-Casual-DTC & Amazon FBA.",
          lead: "Alle bestätigten Quanzhou-Werksdaten, FOB-Richtstufen, Logoflächen und FBA-Kartonspezifikationen im Überblick.",
          columns: ["Merkmal", "BQ-OX01 Werksausführung", "Einkaufsvorteil"],
          highlightColumnIndex: 1,
          rows: [
            ["FOB-Richtpreis", "50+: $9,90 · 100+: $9,20 · 300+: $8,60 / Paar", "Hoher Kalkulationsspielraum im Segment $69–$89"],
            ["Größen & Schaft", "Herren EU 38–47 · Atmungsaktives Brogue-Flyknit", "Deckt auch nachgefragte Herren-Übergrößen EU 46–47 ab"],
            ["Sohlenform", "Offene reinweiße leichte EVA-Sohle ($0 Sohlenwerkzeug)", "Spart 1.500–3.000+ USD Werkzeugkosten"],
            ["Logoflächen", "Neutrale Mikrofaser-Zunge, Ferse & Einlegesohle", "Logo-OEM ab 50–100 Paar (5–7 T. Muster, 12–18 T. Serie)"],
            ["Exportkartons", "20-Paar-FBA (<25 in, ~12,5 kg) · 25-Paar-OPP (17 kg) · 12-Paar-Box", "Passend für strikte FBA-Kartonmaße oder Seefracht-CBM"],
          ],
          boundaryNote: "FOB-Richtwerte ab China ohne internationale Fracht und Zölle. Verbindliches Angebot, cm-Innensohlentabelle und Liefertermin schriftlich innerhalb von 24 Stunden.",
        },
      },
      "water-repellent-standing-work-shoes-oem": {
        title: "Wasserabweisende Arbeits-Slipper für Stehberufe OEM ab 50 Paar",
        intro: "Leichte, freihändig anziehbare Arbeitsschuhe direkt ab Werk Quanzhou mit Leitmodell BQ-WK01 (9,20–10,50 USD FOB-Richtwert, Unisex EU 36–45): oberflächenbehandelter, wasserabweisender dichter Stretch-Strick, matter Hot-Melt-Abriebschutz an Spitze/Ferse und dicke gedämpfte schwarze EVA-Sohle für Praxen, Pflege, Gastronomie und Einzelhandel. 2 Musterpaare in 1–5 Tagen, Logo-OEM ab 50–100 Paar/Modell (12–18 Tage Serie) und 20-Paar-FBA-Kartons (<25 in).",
        question: "Wo liegt die klare Einsatzgrenze des wasserabweisenden Strick-Arbeitsschuhs BQ-WK01?",
        answer: "BQ-WK01 nutzt dichtes, oberflächenbehandeltes Strickmaterial, das alltägliche Flüssigkeitsspritzer (Wasser, Kaffee, leichte Getränkespritzer) abperlen lässt und dabei mit ca. 420–520 g/Paar (EU 41/42) leicht und atmungsaktiv bleibt. Es ist KEIN wasserdichter Membran-Tauchstiefel und erfüllt KEINE ASTM-F2413- oder EN-ISO-20345-Stahlkappen-/PSA-Sicherheitsnormen.",
        extraFaqs: [
          [
            "Sind 50–100 Paar Uniform-Logo-OEM und strikte <25-in-FBA-Kartons möglich?",
            "Ja. Auf unserer offenen schwarzen EVA-Sohle (0 USD Werkzeugkosten) fertigen wir Einlegesohlen-Logos, Thermotransfer oder Webetiketten ab 50–100 Paar/Modell (30–50 USD Setup, 12–18 Tage Serie) und eigene Garnfarben ab 300 Paar/Farbe. Versand im 20-Paar-FBA-OPP-Karton (62 × 42 × 38 cm, ca. 12,5 kg – unter <50 lb und <25 in) oder 25-Paar-OPP-Karton (17 kg) an Ihr Speditionslager in China oder nach Frachtangebot.",
          ],
        ],
        specTable: {
          eyebrow: "KLARE TECHNISCHE ABGRENZUNG · KEINE FEHLDEKLARATION",
          heading: "Spritzwasserabweisender Strick vs. wasserdichte Membran- & ASTM-/EN-ISO-Stahlkappenstiefel",
          lead: "Transparente Abgrenzung verhindert Fehlkäufe und Retouren im B2B-Handel und bei Schichtarbeitern.",
          columns: [
            "Kriterium",
            "BQ-WK01 Spritzwasserabweisender Strick",
            "Wasserdichter Membranstiefel",
            "ASTM / EN ISO Stahlkappenstiefel",
          ],
          highlightColumnIndex: 1,
          rows: [
            ["Flüssigkeitsschutz", "Perlt leichte Alltagsspritzer ab; atmungsaktives Strickgewebe", "Geschlossene Membran für stehendes Wasser & Nässe", "Schweres Leder/Gummi für nasse Industrieumgebungen"],
            ["Zehen- & Schaftschutz", "Matter Hot-Melt-Abriebschutz; weiche Zehenkappe (KEINE Stahlkappe)", "Verstärkte Outdoor-Schale", "Stahl- oder Verbund-Sicherheitskappe (ASTM F2413 / EN ISO 20345)"],
            ["Gewicht & Klima", "Sehr leicht (~420–520 g/Paar EU 41/42), hohe Luftzirkulation", "Wärmestau bei langen Innenschichten", "Schwer (oft 900–1.400 g/Paar)"],
            ["Idealbereich", "Praxen, Pflegestationen, Gastronomie-Service, Hotellerie & Einzelhandel", "Außenbereich im Regen & Nassreinigung", "Baustelle, Schwerlager & PSA-Pflichtbereiche"],
            ["OEM-MOQ & Rahmen", "50–100 Paar Logo-OEM ($9,20–$10,50 FOB) – KEIN Tauch-Wasserschutz & KEINE PSA-Sicherheitsnorm", "Meist 500–1.500+ Paar inkl. Membrantests", "Hohe MOQ & verpflichtende PSA-Laborprüfungen"],
          ],
          boundaryNote: "Klare Abgrenzung: BQ-WK01 ist als leichter Alltagskomfort-Arbeitsschuh gegen leichte Spritzer konzipiert – weder für Unterwasser-/Tauchbelastung noch als ASTM-/EN-ISO-Stahlkappen-Sicherheitsschuh.",
        },
      },
    },
  },
  es: {
    sample: "Pedir 2 pares de muestra",
    quote: "Solicitar presupuesto mayorista",
    catalogPdf: "Descargar catálogo de fábrica (PDF)",
    styles: "Comparar modelos",
    questions: "Preguntas de compra",
    relatedHeading: "Más programas OEM y mayoristas",
    factory: "Directo de fábrica en Quanzhou · Desde 2015 · 3.000+ m² · OEM con logo desde 50–100 pares",
    sampleQuestion: "¿Qué datos necesito para pedir 2 pares de muestra en stock?",
    sampleAnswer: "Indique la referencia, el color y la talla EU de cada par. Las muestras en stock tienen un precio orientativo de 10,5–15 USD/par más flete (no reembolsable) y se expiden en 1–5 días (normalmente 1–2 días en stock).",
    factoryProof: {
      eyebrow: "DENTRO DE NUESTRA FÁBRICA EN QUANZHOU",
      heading: "Fabricación con hormas dedicadas para puntera amplia y tallas grandes.",
      body: "Desde 2015, nuestra planta de más de 3.000 m² en Quanzhou y nuestra red local de colaboración integran aparado, montado, control manual y embalaje de exportación, atendiendo desde pruebas de 2 pares hasta producción en volumen por pedido.",
      cta: "Ver el recorrido por la fábrica",
      captions: ["Entrada de la fábrica en Quanzhou", "Línea de aparado y montaje", "Pedidos listos para expedición"],
    },
    pages: {
      "wide-toe-box-shoes-wholesale": {
        title: "Calzado de puntera amplia al por mayor",
        intro: "Desarrolle una colección cómoda centrada en el espacio real para los dedos. Compare modelos flyknit sin cordones (BQ002, BQ001) y con cordones (BQ031), pruebe 2 pares en 1–5 días y lance marca propia desde 50–100 pares/modelo.",
        question: "¿Cómo comparo el espacio en el antepié entre dos modelos?",
        answer: "Mida en la misma talla EU la longitud real de plantilla (cm), la anchura metatarsal y la altura sobre los dedos, asociando cada medida a su referencia antes de cerrar la curva de tallas.",
      },
      "big-size-eu-48-mens-shoes-factory": {
        title: "Calzado de hombre hasta la talla EU 48, directo de fábrica",
        intro: "Cubra la demanda de tallas grandes con zapatillas cómodas, mocasines y modelos unisex hasta EU 48 directo de fábrica. Todos incluyen EU 48 y permiten pruebas de 2 pares o tiradas OEM desde 50–100 pares.",
        question: "¿Cómo especifico tallas grandes (EU 46–48) en mi pedido?",
        answer: "Indique pares por talla y color para cada referencia junto con la longitud de plantilla (cm) requerida en EU 48; validamos esa medida en la muestra antes de producir.",
      },
      "6e-wide-winter-boots-oem": {
        title: "Botas de invierno con antepié 6E para fabricación OEM",
        intro: "La bota BQ-LQ069 combina horma de antepié 6E con forro grueso de felpa. Compárela con el zapato bajo BQ-LQ062-1 y el botín BQ-LQ016 de cuello acolchado para líneas de invierno de confort.",
        question: "¿Qué modelo debo probar primero para una línea de botas 6E?",
        answer: "Solicite la BQ-LQ069 con sus medidas objetivo de antepié y pruébela con calcetines de invierno. BQ-LQ062-1 aporta una opción baja de puntera amplia; en BQ-LQ016 confirmamos ancho y forro junto con su curva de tallas.",
      },
      "breathable-knit-walking-shoes-oem": {
        title: "Fábrica OEM de zapatillas de punto transpirables",
        intro: "Producción directa en nuestra planta de Quanzhou en EU 35–47: modelos sin cordones de puntera amplia (BQ002, BQ001, BQ-9002), oxford de punto (BQ-OX01), calzado laboral repelente al agua (BQ-WK01) y confort diario (BQ031, BQ037, BQ053).",
        question: "¿Cómo reducen el MOQ y los costes de molde nuestras suelas EVA abiertas?",
        answer: "Al fabricar sobre suelas EVA abiertas existentes elimina 1.500–3.000+ USD en moldes de suela: logotipo OEM (plantilla, termotransferencia o etiqueta tejida) desde 50–100 pares/modelo (muestra 5–7 días, producción 12–18 días), caja neutra + etiqueta desde 50 pares (sin cliché), cajas impresas desde 300–500 uds. (15–20 días) y colores personalizados desde 300 pares/color (20–30 días).",
      },
      "amazon-fba-shopify-shoe-supplier": {
        title: "Proveedor de calzado de puntera amplia para Amazon FBA, Shopify DTC y TikTok Shop",
        intro: "Diseñado para vendedores de Amazon FBA, marcas Shopify DTC y TikTok Shop que lanzan zapatillas cómodas de puntera amplia, estilo barefoot y calzado laboral. Evite mínimos de 1.200 pares: pruebe 2 pares en stock en 1–5 días, incorpore su logotipo desde 50–100 pares/modelo (producción 12–18 días) y personalice colores desde 300 pares/color sobre suelas EVA abiertas sin coste de molde. Preparamos códigos FNSKU/UPC y bolsas OPP con aviso de asfixia en caja estricta FBA de 20 pares (62 × 42 × 38 cm, ~12,5 kg, 0,099 CBM — cumple tanto <50 lb como <25 in) o caja máster de 25 pares (69 × 59 × 33,5 cm, ~17 kg, 0,1364 CBM — por debajo de 22 kg y casi la mitad de volumen que en caja), tablas de plantilla en cm para reducir devoluciones y adhesivos resistentes al calor e hidrólisis para transporte marítimo.",
        question: "¿Cómo preparan pedidos de marca propia de bajo MOQ para Amazon FBA y Shopify?",
        answer: "Partimos de suelas EVA abiertas sin coste de molde: logotipo OEM desde 50–100 pares/modelo (muestra 5–7 días, producción 12–18 días), caja neutra + etiqueta desde 50 pares (sin cliché) o cajas impresas desde 300–500 uds. Para FBA/3PL colocamos etiquetas FNSKU/UPC y bolsas OPP con advertencia en cajas de 20 pares (62 × 42 × 38 cm, ~12,5 kg, 0,099 CBM — cumple <50 lb y <25 in) o 25 pares/caja (69 × 59 × 33,5 cm, ~17 kg, 0,1364 CBM, bajo el límite de 50 lb / 22 kg y ~50 % menos volumen frente a 12 pares en caja). Verificamos la longitud de plantilla en cm por talla, empleamos adhesivos resistentes al calor e hidrólisis y entregamos en el almacén de su transitario en China o cotizamos flete aéreo/marítimo según destino y volumen.",
      },
      "mens-knit-dress-oxford-shoes-wholesale": {
        title: "Zapatillas Oxford de punto para hombre al por mayor y OEM desde 50 pares",
        intro: "Capte el segmento smart-casual de alto margen con nuestro modelo propio BQ-OX01 (8,60–9,90 USD FOB ref., Hombre EU 38–47): corte flyknit brogue transpirable sobre suela EVA plana blanca de molde abierto con zonas limpias de microfibra en lengüeta, talón y plantilla para su logotipo. Muestras de 2 pares en 1–5 días, logotipo OEM desde 50–100 pares/modelo (producción 12–18 días) y colores de hilo desde 300 pares/color sin coste de molde.",
        question: "¿Dónde podemos aplicar nuestro logotipo en el Oxford de punto BQ-OX01 desde 50–100 pares?",
        answer: "BQ-OX01 incorpora parches lisos de microfibra en lengüeta y contrafuerte más plantilla extraíble para grabado, termotransferencia, etiqueta tejida o impresión desde 50–100 pares/modelo (30–50 USD preparación, muestra 5–7 días, serie 12–18 días). Caja neutra + etiqueta desde 50 pares (sin cliché), cajas impresas desde 300–500 uds. y colores personalizados desde 300 pares/color ($0 molde suela).",
        extraFaqs: [
          [
            "¿Qué cajas de exportación cumplen con Amazon FBA y 3PL para BQ-OX01?",
            "Ofrecemos caja estricta FBA OPP de 20 pares (62 × 42 × 38 cm, ~12,5 kg, 0,099 CBM — cumple <50 lb y <25 in), caja OPP de 25 pares para carga marítima/3PL (69 × 59 × 33,5 cm, ~17 kg, 0,1364 CBM) o caja de 12 pares en caja individual (64 × 44 × 36 cm, ~11 kg). Entrega en su transitario en China o cotización de flete según destino.",
          ],
        ],
        specTable: {
          eyebrow: "ESPECIFICACIÓN PRINCIPAL · BQ-OX01 OXFORD DE PUNTO",
          heading: "Base limpia de marca propia para colecciones smart-casual y FBA.",
          lead: "Especificaciones de fábrica en Quanzhou, escala FOB orientativa, zonas de logotipo y opciones de embalaje.",
          columns: ["Especificación", "Configuración BQ-OX01", "Ventaja comercial"],
          highlightColumnIndex: 1,
          rows: [
            ["Escala FOB orientativa", "50+: $9,90 · 100+: $9,20 · 300+: $8,60 / par", "Amplio margen objetivo en venta minorista $69–$89"],
            ["Tallas y corte", "Hombre EU 38–47 · Flyknit brogue transpirable", "Cubre tallas grandes masculinas EU 46–47"],
            ["Molde de suela", "Suela EVA plana blanca abierta ($0 molde)", "Ahorra $1.500–$3.000+ en moldes frente a fábricas tradicionales"],
            ["Zonas de marca", "Microfibra lisa en lengüeta, talón y plantilla", "OEM con logo desde 50–100 pares (12–18 días producción)"],
            ["Cajas exportación", "20 pares FBA (<25 in, ~12,5 kg) · 25 pares OPP (17 kg) · 12 pares caja", "Cumple límites estándar de Amazon FBA o maximiza CBM marítimo"],
          ],
          boundaryNote: "Precios FOB China orientativos sin flete internacional ni aranceles. Cotización escrita, tabla de plantilla en cm y plazo confirmados en 24 horas.",
        },
      },
      "water-repellent-standing-work-shoes-oem": {
        title: "Calzado laboral repelente al agua sin cordones OEM desde 50 pares",
        intro: "Suministro directo de fábrica en Quanzhou de calzado ligero para turnos de pie con nuestro modelo BQ-WK01 (9,20–10,50 USD FOB ref., Unisex EU 36–45): punto elástico denso con tratamiento repelente a salpicaduras, refuerzos hot-melt mate en puntera y talón y suela EVA negra amortiguada para clínicas, enfermería, hostelería y comercio. Muestras de 2 pares en 1–5 días, logotipo OEM desde 50–100 pares/modelo (12–18 días) y caja FBA de 20 pares (<25 in).",
        question: "¿Cuál es el límite real de protección del modelo laboral repelente al agua BQ-WK01?",
        answer: "BQ-WK01 emplea punto denso con tratamiento superficial que repele salpicaduras cotidianas ligeras (agua, café, bebidas) manteniendo ligereza (~420–520 g/par est. EU 41/42) y transpirabilidad durante jornadas de pie en clínicas, hostelería y retail. NO es una bota impermeable sumergible con membrana sellada y NO cuenta con puntera de acero ni normativa de seguridad ASTM F2413 / EN ISO 20345.",
        extraFaqs: [
          [
            "¿Se pueden personalizar uniformes desde 50–100 pares con caja FBA <25 in?",
            "Sí. Sobre nuestra suela EVA negra abierta ($0 molde) aplicamos logotipo en plantilla, termotransferencia o etiqueta tejida desde 50–100 pares/modelo (30–50 USD preparación, 12–18 días producción) y colores propios desde 300 pares/color. Embalaje en caja FBA OPP de 20 pares (62 × 42 × 38 cm, ~12,5 kg — cumple <50 lb y <25 in) o 25 pares OPP (17 kg), entregado en su transitario en China o cotizado por destino.",
          ],
        ],
        specTable: {
          eyebrow: "LÍMITE TÉCNICO TRANSPARENTE · EVITE DEVOLUCIONES",
          heading: "Punto repelente a salpicaduras vs. membrana impermeable sumergible y bota con puntera de acero ASTM / EN ISO",
          lead: "Posicionar correctamente cada nivel de protección genera confianza B2B y evita devoluciones por uso inadecuado.",
          columns: [
            "Factor",
            "BQ-WK01 Punto repelente (OEM Beiqiang)",
            "Bota con membrana impermeable",
            "Bota de seguridad ASTM / EN ISO",
          ],
          highlightColumnIndex: 1,
          rows: [
            ["Protección frente a líquidos", "Repele salpicaduras ligeras diarias; punto transpirable", "Membrana sellada para charcos e inmersión", "Cuero/goma gruesa para entornos industriales húmedos"],
            ["Protección de puntera", "Refuerzo mate hot-melt anti-roce; puntera blanda (SIN acero)", "Carcasa exterior semirrígida", "Puntera de acero o composite (ASTM F2413 / EN ISO 20345)"],
            ["Peso y ventilación", "Ultraligero (~420–520 g/par EU 41/42) y alta ventilación", "Menor transpiración en turnos interiores", "Pesado (900–1.400 g/par); mayor fatiga en interior"],
            ["Entorno ideal", "Clínicas sanitarias, enfermería, hostelería, salones y comercio", "Lluvia exterior y zonas de lavado continuo", "Construcción, almacén pesado y zonas EPI reguladas"],
            ["MOQ y límite", "50–100 pares OEM ($9,20–$10,50 FOB) — NO sumergible y NO normativa de seguridad ASTM/EN ISO", "Habitualmente 500–1.500+ pares", "Alto MOQ y ensayos de laboratorio EPI obligatorios"],
          ],
          boundaryNote: "Declaración honesta B2B: BQ-WK01 está diseñado para resistencia a salpicaduras ligeras y confort prolongado de pie. NO es impermeable sumergible ni calzado de seguridad con puntera de acero ASTM / EN ISO.",
        },
      },
    },
  },
  fr: {
    sample: "Commander 2 paires d’échantillons",
    quote: "Demander un devis de gros",
    catalogPdf: "Télécharger le catalogue d’usine (PDF)",
    styles: "Comparer les modèles",
    questions: "Questions des acheteurs",
    relatedHeading: "Autres programmes OEM & vente en gros",
    factory: "En direct de notre usine de Quanzhou · Depuis 2015 · 3 000+ m² · Logo OEM dès 50–100 paires",
    sampleQuestion: "Que préciser pour commander 2 paires d’essai sur stock ?",
    sampleAnswer: "Indiquez la référence, le coloris et la pointure EU de chaque paire. Les échantillons sur stock coûtent à titre indicatif 10,5–15 USD/paire + fret (non remboursables) et partent sous 1 à 5 jours (1 à 2 jours sur stock courant).",
    factoryProof: {
      eyebrow: "AU CŒUR DE NOTRE USINE DE QUANZHOU",
      heading: "Monté sur des formes dédiées à l’avant-pied large et aux grandes pointures.",
      body: "Depuis 2015, notre atelier de plus de 3 000 m² à Quanzhou et notre réseau local de partenaires combinent piqûre, montage, contrôle qualité manuel et colisage export — pour des essais de 2 paires comme pour des séries planifiées à la commande.",
      cta: "Voir la visite de notre usine",
      captions: ["Entrée de l’usine à Quanzhou", "Atelier de piqûre et montage", "Commandes prêtes pour expédition"],
    },
    pages: {
      "wide-toe-box-shoes-wholesale": {
        title: "Chaussures à avant-pied large pour la vente en gros",
        intro: "Bâtissez une gamme confort autour d’un vrai volume aux orteils. Comparez nos slip-on flyknit (BQ002, BQ001) et modèles à lacets (BQ031), testez 2 paires en 1–5 jours, puis lancez votre marque privée dès 50–100 paires/modèle.",
        question: "Comment comparer le volume à l’avant du pied entre deux modèles ?",
        answer: "À pointure EU identique, mesurez la longueur de semelle intérieure (cm), la largeur aux métatarses et la hauteur aux orteils, en rattachant chaque relevé à la référence avant de fixer votre assortiment.",
      },
      "big-size-eu-48-mens-shoes-factory": {
        title: "Chaussures homme en gros jusqu’au 48 EU",
        intro: "Couvrez la demande en grandes pointures avec des baskets confort, mocassins et modèles mixtes jusqu’au 48 EU en direct d’usine — disponibles dès 2 paires d’essai et 50–100 paires en marque privée.",
        question: "Comment préparer une commande en grandes pointures (46–48 EU) ?",
        answer: "Détaillez les quantités par pointure et coloris pour chaque référence et précisez la longueur de semelle intérieure (cm) visée pour le 48 EU ; nous la validons sur échantillon avant la série.",
      },
      "6e-wide-winter-boots-oem": {
        title: "Bottines d’hiver à avant-pied 6E pour fabrication OEM",
        intro: "La bottine BQ-LQ069 associe une forme avant-pied 6E à une doublure peluche épaisse. Comparez-la au modèle bas BQ-LQ062-1 et à la bottine BQ-LQ016 au col matelassé pour vos collections confort d’hiver.",
        question: "Quelle référence tester en priorité pour une bottine 6E ?",
        answer: "Demandez la BQ-LQ069 avec vos cotes cibles à l’avant-pied et essayez-la avec des chaussettes d’hiver. La BQ-LQ062-1 offre une alternative basse à bout large ; pour la BQ-LQ016, nous validons largeur et doublure selon votre grille.",
      },
      "breathable-knit-walking-shoes-oem": {
        title: "Usine OEM de chaussures de marche en maille respirante",
        intro: "Fabrication directe dans notre usine de Quanzhou du 35 au 47 EU : slip-on à avant-pied large (BQ002, BQ001, BQ-9002), derbies en maille (BQ-OX01), chaussures de travail déperlantes (BQ-WK01) et marche quotidienne (BQ031, BQ037, BQ053).",
        question: "Comment nos semelles EVA ouvertes réduisent-elles les MOQ et frais de moule ?",
        answer: "En utilisant nos semelles EVA ouvertes existantes, vous évitez 1 500–3 000+ USD de moules : logo OEM (semelle intérieure, transfert thermique ou étiquette tissée) dès 50–100 paires/modèle (échantillon 5–7 j, série 12–18 j), boîte neutre + étiquette dès 50 paires (sans frais de cliché), boîtes imprimées dès 300–500 ex. (15–20 j) et coloris sur mesure dès 300 paires/coloris (20–30 j).",
      },
      "amazon-fba-shopify-shoe-supplier": {
        title: "Fournisseur de chaussures à bout large pour Amazon FBA, Shopify DTC et TikTok Shop",
        intro: "Conçu pour les vendeurs Amazon FBA, marques Shopify DTC et TikTok Shop qui lancent des slip-on confort à bout large, chaussures de marche en maille et modèles de travail debout. Sans seuil de 1 200 paires : testez 2 paires en stock sous 1–5 jours, lancez votre logo OEM dès 50–100 paires/modèle (série 12–18 jours) et vos coloris dès 300 paires/coloris sur nos semelles EVA ouvertes sans frais de moule. Étiquetage FNSKU/UPC et sachets OPP réglementaires au choix en carton strict FBA 20 paires (62 × 42 × 38 cm, ~12,5 kg, 0,099 CBM — conforme <50 lb ET <25 in) ou carton 25 paires (69 × 59 × 33,5 cm, ~17 kg, 0,1364 CBM — sous 22 kg tout en réduisant le poids volumétrique de près de moitié), grilles de semelle intérieure mesurées en cm et collage résistant à la chaleur et à l’hydrolyse pour le fret maritime.",
        question: "Comment préparez-vous des séries à faible MOQ pour Amazon FBA et Shopify ?",
        answer: "Sur nos semelles EVA ouvertes sans frais de moule, nous appliquons votre logo dès 50–100 paires/modèle (échantillon 5–7 jours, série 12–18 jours), boîte neutre + étiquette dès 50 paires (sans cliché) ou boîte imprimée dès 300–500 ex. Pour FBA/3PL, nous posons les codes FNSKU/UPC et sachets OPP en cartons de 20 paires (62 × 42 × 38 cm, ~12,5 kg, 0,099 CBM — respecte <50 lb et <25 in) ou 25 paires/carton (69 × 59 × 33,5 cm, ~17 kg, 0,1364 CBM — sous 50 lb / 22 kg et ~50 % de volume en moins face aux cartons de 12 boîtes). Nous contrôlons la longueur de semelle intérieure en cm par pointure, utilisons des colles résistantes à la chaleur et à l’hydrolyse, et livrons à l’entrepôt de votre transitaire en Chine ou établissons un devis de fret aérien/maritime selon destination et volume.",
      },
      "mens-knit-dress-oxford-shoes-wholesale": {
        title: "Derbies Oxford en maille homme en gros & Logo OEM dès 50 paires",
        intro: "Positionnez votre marque sur le segment smart-casual à forte marge avec notre modèle phare BQ-OX01 (8,60–9,90 USD FOB réf., Homme EU 38–47) : tige flyknit richelieu respirante sur semelle EVA plate blanche à moule ouvert et zones microfibres vierges (languette, contrefort, semelle intérieure) prêtes pour votre logo. Essai 2 paires en 1–5 jours, logo OEM dès 50–100 paires/modèle (série 12–18 jours) et coloris sur mesure dès 300 paires/coloris sans frais de moule.",
        question: "Où appliquer notre logo sur les derbies en maille BQ-OX01 dès 50–100 paires ?",
        answer: "BQ-OX01 dispose d’empiècements vierges en microfibre sur la languette et le talon ainsi que d’une semelle intérieure amovible, prêts pour gaufrage, transfert thermique, étiquette tissée ou impression dès 50–100 paires/modèle (30–50 USD frais techniques, échantillon 5–7 j, série 12–18 j). Boîte neutre + étiquette dès 50 paires (sans cliché), boîtes imprimées dès 300–500 ex. et coloris sur mesure dès 300 paires/coloris (0 USD moule semelle).",
        extraFaqs: [
          [
            "Quels cartons export conviennent pour Amazon FBA et 3PL sur BQ-OX01 ?",
            "Choisissez entre le carton strict FBA OPP 20 paires (62 × 42 × 38 cm, ~12,5 kg, 0,099 CBM — conforme <50 lb et <25 in), le carton OPP 25 paires pour le fret maritime/3PL (69 × 59 × 33,5 cm, ~17 kg, 0,1364 CBM) ou le carton de 12 boîtes neutres (64 × 44 × 36 cm, ~11 kg). Livraison chez votre transitaire en Chine ou devis fret selon destination.",
          ],
        ],
        specTable: {
          eyebrow: "FICHE MODÈLE PHARE · BQ-OX01 DERBY EN MAILLE",
          heading: "Base marque privée épurée pour collections smart-casual & FBA.",
          lead: "Construction d’usine à Quanzhou, paliers FOB indicatifs, zones de marquage et colisage export.",
          columns: ["Spécification", "Configuration BQ-OX01", "Avantage acheteur"],
          highlightColumnIndex: 1,
          rows: [
            ["Tarif FOB indicatif", "50+ : 9,90 $ · 100+ : 9,20 $ · 300+ : 8,60 $ / paire", "Marge solide sur un segment détail 69–89 $"],
            ["Pointures & tige", "Homme EU 38–47 · Maille flyknit brogue respirante", "Couvre les grandes pointures homme EU 46–47"],
            ["Moule semelle", "Semelle EVA plate blanche ouverte (0 $ moule)", "Évite 1 500–3 000+ $ de frais d’outillage"],
            ["Zones logo vierges", "Languette microfibre, talon et semelle intérieure", "Logo OEM dès 50–100 paires (série 12–18 jours)"],
            ["Colisage export", "20 paires FBA (<25 in, ~12,5 kg) · 25 paires OPP (17 kg) · 12 boîtes", "Conforme aux gabarits FBA stricts ou optimisé CBM maritime"],
          ],
          boundaryNote: "Prix FOB Chine indicatifs hors fret international et douanes. Devis écrit, grille de semelle en cm et planning confirmés sous 24 heures.",
        },
      },
      "water-repellent-standing-work-shoes-oem": {
        title: "Chaussures de travail déperlantes station debout OEM dès 50 paires",
        intro: "Approvisionnez-vous en direct d’usine à Quanzhou pour les métiers en station debout avec notre modèle phare BQ-WK01 (9,20–10,50 USD FOB réf., Unisexe EU 36–45) : maille extensible dense traitée déperlante, renforts thermocollés mats pointe/talon et semelle EVA noire épaisse amortissante pour cliniques, soins infirmiers, hôtellerie-restauration et commerce. Essai 2 paires en 1–5 jours, logo OEM dès 50–100 paires/modèle (série 12–18 jours) et carton FBA 20 paires (<25 in).",
        question: "Quelle est la limite exacte de protection du modèle déperlant BQ-WK01 ?",
        answer: "BQ-WK01 possède une tige en maille dense traitée en surface qui fait perler les éclaboussures légères du quotidien (eau, café, boissons) tout en restant légère (~420–520 g/paire est. EU 41/42) et respirante sur de longues journées debout en clinique, hôtellerie ou boutique. Il NE s’agit PAS d’une botte étanche à membrane immergeable et il NE répond PAS aux normes coque acier/EPI ASTM F2413 / EN ISO 20345.",
        extraFaqs: [
          [
            "Peut-on lancer une gamme uniforme dès 50–100 paires avec cartons FBA <25 in ?",
            "Oui. Sur notre semelle EVA noire ouverte (0 USD moule), nous appliquons votre logo sur semelle intérieure, transfert thermique ou étiquette tissée dès 50–100 paires/modèle (30–50 USD frais techniques, série 12–18 jours) et vos coloris dès 300 paires/coloris. Colisage en carton FBA OPP 20 paires (62 × 42 × 38 cm, ~12,5 kg — conforme <50 lb et <25 in) ou 25 paires OPP (17 kg), livré chez votre transitaire en Chine ou sur devis fret.",
          ],
        ],
        specTable: {
          eyebrow: "CADRE TECHNIQUE TRANSPARENT · ZÉRO SURPROMESSE",
          heading: "Maille déperlante anti-éclaboussures vs botte membrane immergeable & chaussure de sécurité ASTM / EN ISO",
          lead: "Une délimitation claire protège votre marque contre les retours liés à un usage non prévu.",
          columns: [
            "Critère",
            "BQ-WK01 Maille déperlante (OEM Beiqiang)",
            "Botte à membrane étanche",
            "Botte sécurité acier ASTM / EN ISO",
          ],
          highlightColumnIndex: 1,
          rows: [
            ["Protection liquides", "Fait perler les éclaboussures légères ; maille respirante", "Membrane scellée pour flaques et immersion", "Cuir/caoutchouc épais pour chantiers humides"],
            ["Protection orteils", "Renfort thermocollé anti-frottement ; bout souple (SANS coque acier)", "Coque extérieure semi-rigide", "Embout acier ou composite (ASTM F2413 / EN ISO 20345)"],
            ["Poids & respirabilité", "Très léger (~420–520 g/paire EU 41/42), forte aération", "Chaleur retenue en poste intérieur prolongé", "Lourd (souvent 900–1 400 g/paire)"],
            ["Environnement adapté", "Cliniques, soins, hôtellerie-restauration, salons & commerce", "Pluie extérieure et lavage grande eau", "Chantiers, entrepôts lourds & zones EPI réglementées"],
            ["MOQ & limite", "50–100 paires OEM (9,20–10,50 $ FOB) — NON immergeable et NON normé sécurité ASTM/EN ISO", "Souvent 500–1 500+ paires", "MOQ élevé et essais laboratoire EPI obligatoires"],
          ],
          boundaryNote: "Engagement d’honnêteté B2B : BQ-WK01 est conçu pour résister aux éclaboussures légères et assurer un confort léger en station debout. Il n’est ni étanche à l’immersion ni chaussure de sécurité à coque acier ASTM / EN ISO.",
        },
      },
    },
  },
  zh: {
    sample: "订购 2 双试样",
    quote: "获取 24h 工厂报价",
    catalogPdf: "下载 4 页工厂实拍画册 (PDF)",
    styles: "对比主力鞋款与尺码",
    questions: "采购常见问题",
    relatedHeading: "更多源头工厂采购方案",
    factory: "泉州源头鞋厂直供 · 2015 年成立 · 3,000+ m² 自有产线 · 50–100 双贴牌快反",
    sampleQuestion: "订购 2 双现货试样，需要提供哪些信息？",
    sampleAnswer: "告知款号、颜色与 EU 尺码即可。现货试样参考价 $10.5–$15/双 + 运费（现款样费不退不抵），常备款通常 1–2 天、保守 5 天内从泉州发出。",
    factoryProof: {
      eyebrow: "泉州实景生产车间",
      heading: "泉州 3,000+ m² 自有产线 + 产业带弹性协作，2 双试单与大货按单排产兼顾。",
      body: "自 2015 年起扎根福建泉州，专注飞织与宽头轻质 EVA 步行鞋十余年，覆盖针车、成型、人工全检与出口装箱全链路，既承接 50–100 双跨境快反贴牌，也按单扩产保障稳步放量。",
      cta: "查看泉州工厂实拍视频",
      captions: ["泉州工厂外景", "车间针车与成型工序", "成品检验与出口外箱备货区"],
    },
    pages: {
      "wide-toe-box-shoes-wholesale": {
        title: "宽鞋头步行鞋源头批发",
        intro: "围绕欧美宽脚舒适鞋痛点组货：直接对比主力宽鞋头飞织套脚款（BQ002、BQ001）与系带款（BQ031），1–5 天发 2 双试样实测前掌空间，50–100 双/款即可加 Logo 贴牌切入市场。",
        question: "怎样科学对比两款宽鞋头鞋的前掌空间？",
        answer: "建议用同一 EU 尺码实测鞋垫内长（cm）、前掌最宽处宽度与脚趾上方余量，把实测数据与款号一一对应，再定 50–100 双起订或大货码比。",
      },
      "big-size-eu-48-mens-shoes-factory": {
        title: "大码男鞋工厂直供（尺码覆盖至 EU 48）",
        intro: "切入欧美大码男鞋蓝海段：下列鞋款均含 EU 48 尺码，支持 2 双试样核验大码内长、50–100 双轻定制贴牌，帮品牌与跨境卖家稳步补齐 EU 46–48 高毛利尺码段。",
        question: "大码男鞋（EU 46–48）询价时，怎样把码比和内长写清？",
        answer: "按款号列出各色各码双数，并注明 EU 48 目标鞋垫内长（cm）。大货前可先以 EU 48 实鞋复核长度与前掌空间。",
      },
      "6e-wide-winter-boots-oem": {
        title: "6E 加宽冬靴源头 OEM 定制",
        intro: "主打前掌 6E 加宽厚绒系带冬靴 BQ-LQ069，可与低帮加绒宽鞋头 BQ-LQ062-1、填充鞋领短靴 BQ-LQ016 同批试样对比，覆盖欧美冬季宽脚保暖细分市场。",
        question: "做 6E 加宽冬靴系列，首轮建议先试哪款？",
        answer: "首选 BQ-LQ069 并按目标市场冬季厚袜实测前掌空间；低帮日常穿脱场景可同步试 BQ-LQ062-1，BQ-LQ016 则按需核对楦宽与内里配置。",
      },
      "breathable-knit-walking-shoes-oem": {
        title: "透气飞织步行鞋泉州源头 OEM 工厂",
        intro: "泉州自有产线核心飞织与轻质 EVA 步行鞋矩阵，覆盖 EU 35–47：宽头飞织套脚款（BQ002、BQ001、BQ-9002）、男款商务飞织牛津（BQ-OX01）、防泼水工作一脚蹬（BQ-WK01）及高性价比缓震款（BQ031、BQ037、BQ053）。",
        question: "复用工厂现有公模 EVA 大底，起订量与开模成本省在哪里？",
        answer: "直接沿用本厂成熟公模 EVA 大底，免去数千美元全套金属底模费用：50–100 双/款可加鞋垫/热转印/织唛 Logo（现款可放宽至 50 双，打样 5–7 天、大货 12–18 天）；中性盒+贴标 50 双起免版费；专版彩盒 300–500 个起（大货 15–20 天）；现款换色 300 双/色起（打样 7–12 天、大货 20–30 天）。",
      },
      "amazon-fba-shopify-shoe-supplier": {
        title: "亚马逊 FBA / Shopify 独立站 / TikTok 宽脚鞋国内跨境快反源头工厂",
        intro: "专为国内跨境鞋类卖家打造：直供欧美宽脚舒适鞋 DTC 独立站、亚马逊 $35+ 精品卖家与 TikTok Shop 商家。泉州 3,000+ m² 自有产线 + 产业带弹性协作，摆脱大厂 1,200 双高门槛——现货 2 双起试样（1–5 天发货），50–100 双/款轻定制加 Logo（鞋垫印字/热转印/织唛，打样 5–7 天、大货 12–18 天），300 双/色复用空白公模 EVA 大底零开底模费换色。全流程配合贴 FNSKU/UPC 条码、窒息警示 OPP 胶袋，并支持两套省泡外箱：20 双严卡 FBA 标准箱（62×42×38 cm，毛重约 12.5 kg / 27.6 lb，0.099 CBM，同时严过亚马逊 <50 lb 与单边 <25 英寸红线）及 25 双海运/3PL 省泡外箱（69×59×33.5 cm，毛重约 17 kg，0.1364 CBM，低于 50 lb 限重且体积仅为盒装约一半）；配套每码实测 cm 内长表压低退货率，采用耐高温耐水解胶水稳过海运货柜。",
        question: "国内跨境卖家做欧美宽脚鞋独立站或亚马逊 $35+ 精品，起订量、贴标装箱与交货怎么配合？",
        answer: "复用本厂成熟空白公模 EVA 大底（免数千美元开底模费），50–100 双/款起做鞋垫/鞋舌/后跟 Logo（现款可放宽至 50 双，打样 5–7 天、大货 12–18 天），中性盒贴标 50 双起免版费，专版彩盒 300–500 个起，换色 300 双/色起。FBA 与海外仓发货全程支持贴 FNSKU/UPC 码与带窒息警示 OPP 胶袋，可选 20 双严格 FBA 标准箱（62×42×38 cm，约 12.5 kg / 27.6 lb，0.099 CBM，同时满足 <50 lb 与 <25 英寸标准箱上限）或 25 双/箱海运省泡外箱（69×59×33.5 cm，约 17 kg，0.1364 CBM，低于亚马逊 50 lb / 22 kg 限重，比 12 双盒装省近一半头程泡重运费）；每批核对实测 cm 内长表严控尺码退货，采用耐高温耐水解胶水应对长途海运高温高湿，直发中国境内任意指定货代仓，或按目的港与箱数核实国际空海运方案。",
      },
      "mens-knit-dress-oxford-shoes-wholesale": {
        title: "男士商务飞织牛津鞋源头批发与 50 双 Logo OEM 贴牌",
        intro: "切入欧美 $69–$89 高毛利轻商务通勤蓝海赛道：由泉州本厂旗舰款 BQ-OX01 领衔（FOB 参考 $8.60–$9.90，男码 EU 38–47），采用透气翼纹布洛克飞织鞋面搭配公模纯白轻质平底 EVA，并预留干净无杂标的超纤鞋舌、后跟贴片与可拆鞋垫贴牌位。支持 2 双试样（1–5 天发出）、50–100 双/款加 Logo 贴牌（打样 5–7 天、大货 12–18 天）以及 300 双/色零底模费定制飞织纱线配色。",
        question: "BQ-OX01 商务飞织牛津鞋 50–100 双贴牌可以在哪些位置加自有 Logo？",
        answer: "BQ-OX01 专为干净贴牌设计，无任何第三方杂标：空白超纤鞋舌标位、后跟贴片与可拆鞋垫均可做压印、热转印、织唛或鞋垫印字，50–100 双/款即可起订（现款放宽至 50 双，版费 $30–$50/款，打样 5–7 天、大货 12–18 天）；同步支持 50 双起中性盒+定制贴标（免版费）、300–500 个起专版彩盒（大货 15–20 天）以及 300 双/色换色定制（免底模费，大货 20–30 天）。",
        extraFaqs: [
          [
            "BQ-OX01 发亚马逊 FBA 或 Shopify 海外仓，支持哪些外箱箱规？",
            "提供 3 套透明箱规任选：20 双严卡 FBA 标准箱（62×42×38 cm / 24.4×16.5×15.0 英寸，约 12.5 kg / 27.6 lb，0.099 CBM，同时严过 <50 lb 限重与单边 <25 英寸红线）、25 双海运/3PL 省泡 OPP 外箱（69×59×33.5 cm，约 17 kg，0.1364 CBM，泡重较盒装省近一半），以及 12 双中性鞋盒装（64×44×36 cm，约 11 kg）。支持送中国境内任意指定货代仓，或按目的地核实国际空海运方案。",
          ],
        ],
        specTable: {
          eyebrow: "旗舰参数速览 · BQ-OX01 商务飞织牛津鞋",
          heading: "无杂标公模快反结构，直切欧美轻商务高毛利零售带。",
          lead: "一表看清泉州本厂 BQ-OX01 的参考 FOB 阶梯、大码覆盖、贴牌位置与 FBA 装箱规格。",
          columns: ["核心维度", "BQ-OX01 泉州本厂配置", "买手商业收益"],
          highlightColumnIndex: 1,
          rows: [
            ["参考 FOB 阶梯", "50+：$9.90 · 100+：$9.20 · 300+：$8.60 / 双", "切入 $69–$89 欧美轻商务售价带，毛利缓冲充足"],
            ["尺码与鞋面", "男码 EU 38–47 · 翼纹布洛克透气飞织", "覆盖欧美缺货的 EU 46–47 大码通勤需求"],
            ["大底模具成本", "成熟公模纯白轻质平底 EVA（$0 底模费）", "省去 $1,500–$3,000+ 开模费，小单即可上新"],
            ["干净贴牌区域", "空白超纤鞋舌标位、后跟贴片、可拆鞋垫", "50–100 双/款加 Logo（5–7 天打样，12–18 天大货）"],
            ["换色与包装", "300 双/色定制纱线（20–30 天）· 50 双起中性盒贴标", "无底模绑定即可扩展深蓝、麻灰、卡其、全黑等配色"],
            ["FBA / 3PL 外箱", "20 双严卡 FBA（62×42×38 cm，<25 英寸）· 25 双 OPP（17 kg）· 12 双盒装", "兼顾亚马逊严苛单边尺寸红线与海运极致省泡"],
          ],
          boundaryNote: "以上为不含国际运费与关税的 FOB 中国参考价区间；正式单价、实测 cm 鞋垫内长表与大货排期在 24 小时内书面确认。",
        },
      },
      "water-repellent-standing-work-shoes-oem": {
        title: "防泼水久站工作飞织一脚蹬 OEM 工厂（50 双贴牌）",
        intro: "专为医护诊所、护理站、酒店餐饮前厅与零售久站客群打造的轻量化免系带工作鞋方案，由泉州本厂旗舰款 BQ-WK01 领衔（FOB 参考 $9.20–$10.50，男女同款 EU 36–45）：表面防泼水处理密织弹力鞋面、哑光热熔防踢鞋头与后跟保护、全黑厚弹轻质 EVA 大底。支持 2 双试样（1–5 天发出）、50–100 双/款自有品牌/制服加 Logo 贴牌（12–18 天大货），配套 20 双严卡 <25 英寸 FBA 箱规。",
        question: "BQ-WK01 防泼水密织工作鞋的真实防护边界是什么？",
        answer: "BQ-WK01 采用表面防泼水处理密织飞织鞋面，应对诊所、餐饮前厅与零售班次中的日常清水、咖啡、轻度饮料泼溅可迅速滚落，同时保持约 420–520g/双（EU 41/42 估）轻盈透气脚感。我们明确告知买家：它不是浸水防水膜工作靴，也不属于 ASTM F2413 / EN ISO 20345 钢头砸击防护或工业劳保鞋范畴。用透明边界替代夸大宣传，能显著帮品牌建立复购信任并降低错买退货率。",
        extraFaqs: [
          [
            "制服渠道或亚马逊卖家能否 50–100 双起贴牌并采用 <25 英寸标准 FBA 箱规？",
            "完全可以。复用本厂全黑公模 EVA 大底（$0 底模费），50–100 双/款即可加鞋垫印字、热转印或织唛 Logo（版费 $30–$50/款，打样 5–7 天、大货 12–18 天），50 双起中性盒贴标（免版费），300 双/色可定制制服专属纱线配色（大货 20–30 天）。外箱可选 20 双严卡 FBA 标准箱（62×42×38 cm，约 12.5 kg / 27.6 lb，0.099 CBM，同时满足 <50 lb 与 <25 英寸标准箱规则）或 25 双 17 kg 省泡箱，直发中国境内任意指定货代仓或按目的港核实运费。",
          ],
        ],
        specTable: {
          eyebrow: "透明技术边界 · 拒绝夸大宣传引发退货",
          heading: "日常防泼水密织工作鞋（BQ-WK01）vs 浸水防水膜靴 vs ASTM / EN ISO 钢头劳保靴",
          lead: "把防泼水轻便舒适与浸水防水、工业钢头劳保清楚区分，既符合欧美平台合规，也能帮品牌精准匹配久站客群。",
          columns: [
            "核心对比项",
            "BQ-WK01 防泼水密织一脚蹬（贝强 OEM）",
            "浸水防水膜工作靴",
            "ASTM / EN ISO 钢头劳保安全靴",
          ],
          highlightColumnIndex: 1,
          rows: [
            [
              "防液防护范围",
              "表面防泼水处理，应对日常轻度水渍与饮料溅洒，兼顾透气",
              "全封闭防水膜，适用于积水、深水浸湿及冲洗作业",
              "厚皮/橡胶鞋面，面向潮湿重工业环境",
            ],
            [
              "鞋头与防撞结构",
              "哑光热熔防踢鞋头与后跟耐磨区；软质舒适鞋头（无钢头）",
              "半硬质户外防护壳，磨合期较长",
              "硬质钢头或复合材料防砸头（ASTM F2413 / EN ISO 20345）",
            ],
            [
              "久站重量与透气",
              "超轻（EU 41/42 估约 420–520g/双），高透气缓解 8–12 小时闷脚",
              "中重克重，室内长班次易闷热出汗",
              "偏重（常达 900–1,400g/双），室内久站易疲劳",
            ],
            [
              "最佳适配场景",
              "医护诊所、护理站、酒店餐饮前厅、美容沙龙与零售久站班次",
              "户外雨天作业、后厨强水流冲洗与农林作业",
              "建筑工地、重型仓储与强制劳保 PPE 作业区",
            ],
            [
              "起订量与合规边界",
              "50–100 双/款加 Logo（FOB $9.20–$10.50 参考，$0 底模费）；日常舒适工作鞋，非浸水防水、非 ASTM/EN ISO 劳保认证",
              "通常 500–1,500+ 双起订并需水压/贴条测漏",
              "高起订量且须第三方 PPE 防砸/防刺穿实验室检测",
            ],
          ],
          boundaryNote: "诚实 B2B 边界声明：BQ-WK01 定位为轻量化日常防泼水与全天久站舒适工作鞋，不适用于浸水环境，不属于 ASTM F2413 / EN ISO 20345 钢头劳保安全鞋，亦非临床处方护具。",
        },
      },
    },
  },
};
