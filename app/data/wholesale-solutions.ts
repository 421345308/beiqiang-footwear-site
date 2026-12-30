import type { PublicLocale, WholesaleSlug } from "../lib/public-locales.ts";

type Programme = { title: string; intro: string; question: string; answer: string };
type FactoryProof = {
  eyebrow: string;
  heading: string;
  body: string;
  cta: string;
  captions: [string, string, string];
};
type Copy = {
  sample: string; quote: string; catalogPdf: string; styles: string; questions: string;
  factory: string; sampleQuestion: string; sampleAnswer: string;
  factoryProof: FactoryProof;
  pages: Record<WholesaleSlug, Programme>;
};

export const wholesaleCopy: Record<PublicLocale, Copy> = {
  en: {
    sample: "Order 2-Pair Sample", quote: "Request Wholesale Quote", catalogPdf: "Download 4-Page Factory Lookbook (PDF)", styles: "Compare the styles", questions: "Buyer questions",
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
        intro: "Built for Amazon FBA ($35+ comfort niche), Shopify DTC, and TikTok Shop footwear sellers launching barefoot-inspired wide-toe slip-ons, commuter knit walkers, and standing work shoes. Skip 1,200-pair factory gates: test 2 ready-stock pairs in 1–5 days, launch custom logo OEM from 50–100 pairs/style (12–18d bulk), and customize colourways from 300 pairs/colour on blank open-mold EVA outsoles with zero sole tooling fee. Every order supports FNSKU/UPC barcode labeling, suffocation-warning OPP polybags packed 25 pairs/carton (69 × 59 × 33.5 cm, ~17 kg, 0.1364 CBM—under Amazon's 50 lb / 22 kg cap while cutting volumetric freight nearly in half vs. boxed), measured cm insole charts to cut return rates, and heat/hydrolysis-resistant bonding engineered for ocean transit.",
        question: "How do you prep low-MOQ private-label shoes for Amazon FBA and Shopify fulfillment?",
        answer: "Start on our blank open-mold EVA soles (zero sole tooling fee) with custom insole, heat-transfer or woven logo from 50–100 pairs/style (5–7d sampling, 12–18d bulk), neutral box + custom label from 50 pairs (no plate fee), or custom printed retail boxes from 300–500 pcs. For FBA & 3PL shipping, we apply FNSKU/UPC barcodes and suffocation-warning OPP polybags packed 25 pairs/carton (69 × 59 × 33.5 cm, ~17 kg, 0.1364 CBM—safely under Amazon's 50 lb / 22 kg guideline and ~50% lower volumetric weight than 12-pair boxed cartons). We verify measured cm insole length per size to lower fit returns, use heat- and hydrolysis-resistant adhesives for ocean containers, and deliver directly to your designated China freight forwarder warehouse or quote international air/sea freight once destination and quantity are confirmed.",
      },
    },
  },
  de: {
    sample: "2 Musterpaare bestellen", quote: "Großhandelsangebot anfordern", catalogPdf: "4-Seiten-Werkskatalog (PDF)", styles: "Modelle im Vergleich", questions: "Fragen zum Einkauf",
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
        intro: "Speziell für Amazon-FBA-Händler, Shopify-DTC-Marken und TikTok-Shop-Seller im Segment komfortabler Barfuß- und Breitzehenschuhe. Statt 1.200-Paar-Hürden: 2 Lagermuster in 1–5 Tagen, Logo-OEM ab 50–100 Paar/Modell (12–18 Tage Serie) und eigene Farbstellungen ab 300 Paar/Farbe auf neutralen offenen EVA-Sohlen ohne Werkzeugkosten. FNSKU/UPC-Etikettierung, OPP-Polybeutel mit Erstickungswarnung im 25-Paar-Umkarton (69 × 59 × 33,5 cm, ca. 17 kg, 0,1364 CBM – unter dem 22-kg-Amazon-Limit und fast 50 % weniger Volumengewicht als im Schuhkarton), gemessene cm-Innensohlentabellen sowie hitze- und hydrolysebeständige Verklebung für den Seetransport.",
        question: "Wie bereitet Beiqiang Kleinserien für Amazon FBA und Shopify-3PL vor?",
        answer: "Auf unseren offenen EVA-Sohlen ohne Sohlenwerkzeugkosten realisieren wir Ihr Logo ab 50–100 Paar/Modell (Muster 5–7 Tage, Serie 12–18 Tage), neutrale Kartons + Etikett ab 50 Paar (ohne Druckplattenkosten) oder bedruckte Kartons ab 300–500 Stk. Für FBA/3PL kleben wir FNSKU/UPC-Barcodes, verpacken in OPP-Polybeuteln mit Warnhinweis zu 25 Paar/Karton (69 × 59 × 33,5 cm, ca. 17 kg, 0,1364 CBM – sicher unter 22 kg und ca. halbes Volumen gegenüber 12-Paar-Schuhkartons), prüfen cm-Innensohlenlängen gegen Retouren, verwenden hitze- und hydrolysebeständigen Klebstoff für Containerfahrten und liefern direkt an Ihr benanntes Speditionslager in China oder erstellen ein Luft-/Seefrachtangebot je Zielort und Menge.",
      },
    },
  },
  es: {
    sample: "Pedir 2 pares de muestra", quote: "Solicitar presupuesto mayorista", catalogPdf: "Descargar catálogo de fábrica (PDF)", styles: "Comparar modelos", questions: "Preguntas de compra",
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
        intro: "Diseñado para vendedores de Amazon FBA, marcas Shopify DTC y TikTok Shop que lanzan zapatillas cómodas de puntera amplia, estilo barefoot y calzado laboral. Evite mínimos de 1.200 pares: pruebe 2 pares en stock en 1–5 días, incorpore su logotipo desde 50–100 pares/modelo (producción 12–18 días) y personalice colores desde 300 pares/color sobre suelas EVA abiertas sin coste de molde. Preparamos códigos FNSKU/UPC, bolsas OPP con aviso de asfixia en cajas de 25 pares (69 × 59 × 33,5 cm, ~17 kg, 0,1364 CBM — por debajo del límite de 22 kg de Amazon y casi la mitad de volumen que en caja), tablas de plantilla en cm para reducir devoluciones y adhesivos resistentes al calor e hidrólisis para transporte marítimo.",
        question: "¿Cómo preparan pedidos de marca propia de bajo MOQ para Amazon FBA y Shopify?",
        answer: "Partimos de suelas EVA abiertas sin coste de molde: logotipo OEM desde 50–100 pares/modelo (muestra 5–7 días, producción 12–18 días), caja neutra + etiqueta desde 50 pares (sin cliché) o cajas impresas desde 300–500 uds. Para FBA/3PL colocamos etiquetas FNSKU/UPC y bolsas OPP con advertencia en cajas máster de 25 pares (69 × 59 × 33,5 cm, ~17 kg, 0,1364 CBM, por debajo del tope de 50 lb / 22 kg y cerca de un 50 % menos de peso volumétrico frente a 12 pares en caja). Verificamos la longitud de plantilla en cm por talla, empleamos adhesivos resistentes al calor e hidrólisis para contenedores marítimos y entregamos en el almacén de su transitario en China o cotizamos flete aéreo/marítimo según destino y volumen.",
      },
    },
  },
  fr: {
    sample: "Commander 2 paires d’échantillons", quote: "Demander un devis de gros", catalogPdf: "Télécharger le catalogue d’usine (PDF)", styles: "Comparer les modèles", questions: "Questions des acheteurs",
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
        intro: "Conçu pour les vendeurs Amazon FBA, marques Shopify DTC et TikTok Shop qui lancent des slip-on confort à bout large, chaussures de marche en maille et modèles de travail debout. Sans seuil de 1 200 paires : testez 2 paires en stock sous 1–5 jours, lancez votre logo OEM dès 50–100 paires/modèle (série 12–18 jours) et vos coloris dès 300 paires/coloris sur nos semelles EVA ouvertes sans frais de moule. Étiquetage FNSKU/UPC, sachets OPP avec avertissement d’étouffement en cartons de 25 paires (69 × 59 × 33,5 cm, ~17 kg, 0,1364 CBM — sous le plafond Amazon de 22 kg tout en réduisant le poids volumétrique de près de moitié), grilles de semelle intérieure mesurées en cm et collage résistant à la chaleur et à l’hydrolyse pour le fret maritime.",
        question: "Comment préparez-vous des séries à faible MOQ pour Amazon FBA et Shopify ?",
        answer: "Sur nos semelles EVA ouvertes sans frais de moule, nous appliquons votre logo dès 50–100 paires/modèle (échantillon 5–7 jours, série 12–18 jours), boîte neutre + étiquette dès 50 paires (sans cliché) ou boîte imprimée dès 300–500 ex. Pour FBA/3PL, nous posons les codes FNSKU/UPC et sachets OPP réglementaires en cartons de 25 paires (69 × 59 × 33,5 cm, ~17 kg, 0,1364 CBM — sous la limite 50 lb / 22 kg et environ 50 % de volume en moins face aux cartons de 12 boîtes). Nous contrôlons la longueur de semelle intérieure en cm par pointure, utilisons des colles résistantes à la chaleur et à l’hydrolyse, et livrons à l’entrepôt de votre transitaire en Chine ou établissons un devis de fret aérien/maritime selon destination et volume.",
      },
    },
  },
  zh: {
    sample: "订购 2 双试样", quote: "获取 24h 工厂报价", catalogPdf: "下载 4 页工厂实拍画册 (PDF)", styles: "对比主力鞋款与尺码", questions: "采购常见问题",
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
        intro: "专为国内跨境鞋类卖家打造：直供欧美宽脚舒适鞋 DTC 独立站、亚马逊 $35+ 精品卖家与 TikTok Shop 商家。泉州 3,000+ m² 自有产线 + 产业带弹性协作，摆脱大厂 1,200 双高门槛——现货 2 双起试样（1–5 天发货），50–100 双/款轻定制加 Logo（鞋垫印字/热转印/织唛，打样 5–7 天、大货 12–18 天），300 双/色复用空白公模 EVA 大底零开底模费换色。全流程配合贴 FNSKU/UPC 条码、窒息警示 OPP 胶袋与实测 25 双/箱省泡外箱（69×59×33.5 cm，毛重约 17 kg，0.1364 CBM，远低于亚马逊 50 lb / 22 kg 限重，体积仅为盒装约一半）；配套每码实测 cm 内长表压低退货率，采用耐高温耐水解胶水稳过海运货柜。",
        question: "国内跨境卖家做欧美宽脚鞋独立站或亚马逊 $35+ 精品，起订量、贴标装箱与交货怎么配合？",
        answer: "复用本厂成熟空白公模 EVA 大底（免数千美元开底模费），50–100 双/款起做鞋垫/鞋舌/后跟 Logo（现款可放宽至 50 双，打样 5–7 天、大货 12–18 天），中性盒贴标 50 双起免版费，专版彩盒 300–500 个起，换色 300 双/色起。FBA 与海外仓发货全程支持贴 FNSKU/UPC 码、带窒息警示 OPP 胶袋及 25 双/箱省泡外箱（69×59×33.5 cm，约 17 kg，0.1364 CBM，合规低于亚马逊 50 lb / 22 kg 限重，比 12 双盒装省近一半头程泡重运费）；每批核对实测 cm 内长表严控尺码退货，采用耐高温耐水解胶水应对长途海运高温高湿，直发中国境内任意指定货代仓，或按目的港与箱数核实国际空海运方案。",
      },
    },
  },
};
