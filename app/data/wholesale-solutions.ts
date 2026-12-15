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
    factory: "Quanzhou Direct Factory · Est. 2015 · 3,000+ sqm · 200,000 pairs/year",
    sampleQuestion: "What should I specify for a paid sample?",
    sampleAnswer: "Choose a style code, colour and size for each of the two pairs. We confirm availability and sample cost. Ready-stock pairs dispatch in 3–5 business days.",
    factoryProof: {
      eyebrow: "INSIDE OUR QUANZHOU WORKSHOP",
      heading: "Built on dedicated wide-toe and extended-size lasts.",
      body: "Since 2015, our 3,000+ sqm Quanzhou production floor (200,000 pairs/year) has handled in-house upper stitching, lasting, final inspection and export staging—giving wholesalers and footwear brands consistent fit across every size run.",
      cta: "Watch our Quanzhou factory tour",
      captions: ["Quanzhou factory entrance", "In-house stitching & lasting floor", "Finished orders staged for dispatch"],
    },
    pages: {
      "wide-toe-box-shoes-wholesale": {
        title: "Wholesale shoes with a wide toe box",
        intro: "Build a comfort assortment around forefoot shape. Compare knit slip-ons with adjustable lace-ups, then sample the two constructions your customers wear most.",
        question: "How can I compare toe room between two styles?",
        answer: "Order the same size in both styles. Compare insole length, width across the ball of the foot and depth over the toes. Keep the style code with each measurement when you specify the bulk size mix.",
      },
      "big-size-eu-48-mens-shoes-factory": {
        title: "Men’s wholesale footwear up to EU 48",
        intro: "Build the large-size end of a men’s range with factory-direct loafers and unisex trainers. Each model below includes EU 48. Use its own size run when planning pairs per colour.",
        question: "How should I specify the largest sizes in a wholesale order?",
        answer: "List pairs per size and colour against each style code. Include your target insole length for EU 48 and ask for a sample in that size before setting the size mix.",
      },
      "6e-wide-winter-boots-oem": {
        title: "6E wide winter boots for OEM orders",
        intro: "Start with BQ-LQ069, a lace-up boot with a 6E forefoot and thick plush lining. Compare it with the low-cut, plush-lined BQ-LQ062-1 or the padded-collar BQ-LQ016 ankle boot.",
        question: "Which model should I sample for a 6E winter boot?",
        answer: "Specify BQ-LQ069 and your target forefoot measurements. Check the fit with the socks your customers wear. BQ-LQ062-1 has a wide toe box. For BQ-LQ016, confirm width and lining separately.",
      },
      "breathable-knit-walking-shoes-oem": {
        title: "Breathable knit walking shoes OEM factory",
        intro: "Source our core Quanzhou own-factory flyknit and sock-knit walking shoes across EU 35–47. Compare stretch slip-ons (BQ001, BQ053, BQ037), wide-toe knit lace-ups (BQ-9002, BQ002), and everyday comfort walkers (BQ031).",
        question: "How do existing-sole orders differ from custom-sole OEM development?",
        answer: "Ordering on our existing open soles starts at 300 pairs per style for insole logo and packaging branding (mixed sizes supported), or 500 pairs per colour for full custom colourways and woven labels. Custom outsole moulds are quoted separately by project.",
      },
    },
  },
  de: {
    sample: "2 Musterpaare bestellen", quote: "Großhandelsangebot anfordern", catalogPdf: "4-Seiten-Werkskatalog (PDF)", styles: "Modelle im Vergleich", questions: "Fragen zum Einkauf",
    factory: "Direkt ab Werk in Quanzhou · Seit 2015 · Über 3.000 m² · 200.000 Paar pro Jahr",
    sampleQuestion: "Welche Angaben braucht das Werk für kostenpflichtige Muster?",
    sampleAnswer: "Nennen Sie für jedes der beiden Paare Modellnummer, Farbe und Größe. Wir bestätigen Verfügbarkeit und Musterpreis. Lagerware wird in 3–5 Werktagen versandt.",
    factoryProof: {
      eyebrow: "EINBLICK IN UNSER WERK IN QUANZHOU",
      heading: "Gefertigt auf Leisten für breiten Vorfuß und große Größen.",
      body: "Seit 2015 fertigen wir auf über 3.000 m² in Quanzhou (200.000 Paar/Jahr) mit eigener Schaftnäherei, Zwickerei, Endkontrolle und Exportverpackung – für verlässliche Passform über alle Größen.",
      cta: "Werksrundgang in Quanzhou ansehen",
      captions: ["Werkseingang in Quanzhou", "Eigene Näh- und Fertigungslinie", "Versandfertige Aufträge im Lager"],
    },
    pages: {
      "wide-toe-box-shoes-wholesale": {
        title: "Schuhe mit breiter Zehenbox für den Großhandel",
        intro: "Vergleichen Sie Strickslipper mit verstellbaren Schnürmodellen für Ihr Komfortsortiment. Zwei Muster in derselben Größe zeigen, wie viel Platz die jeweilige Zehenbox bietet.",
        question: "Wie vergleiche ich den Platz im Vorfußbereich?",
        answer: "Prüfen Sie bei gleicher Größe die Länge der Einlegesohle, die Ballenbreite und die Höhe über den Zehen. Ordnen Sie die Maße der Modellnummer zu, bevor Sie den Größenschlüssel festlegen.",
      },
      "big-size-eu-48-mens-shoes-factory": {
        title: "Herrenschuhe bis EU 48 direkt ab Werk",
        intro: "Ergänzen Sie Ihr Herrensortiment um Slipper und Unisex-Sneaker in großen Größen. Alle gezeigten Modelle umfassen EU 48. Die jeweilige Größenreihe steht direkt beim Modell.",
        question: "Welche Angaben sind für große Größen wichtig?",
        answer: "Schlüsseln Sie je Modell die Paarzahl nach Größe und Farbe auf. Geben Sie für EU 48 die gewünschte Innensohlenlänge an und prüfen Sie diese Größe am Muster.",
      },
      "6e-wide-winter-boots-oem": {
        title: "Winterstiefel mit 6E-Vorfußweite für Ihre OEM-Kollektion",
        intro: "Der Schnürstiefel BQ-LQ069 kombiniert Vorfußweite 6E mit dickem Plüschfutter. Zum Vergleich stehen der plüschgefütterte Halbschuh BQ-LQ062-1 und die Stiefelette BQ-LQ016 mit gepolstertem Schaftrand.",
        question: "Welches Modell eignet sich als 6E-Muster?",
        answer: "Wählen Sie BQ-LQ069 und nennen Sie Ihre Sollmaße am Vorfuß. Prüfen Sie die Passform mit Wintersocken. BQ-LQ062-1 hat eine breite Zehenbox. Bei BQ-LQ016 klären wir Weite und Futter separat.",
      },
      "breathable-knit-walking-shoes-oem": {
        title: "Atmungsaktive Strick-Walkingschuhe direkt vom OEM-Werk",
        intro: "Unsere hauseigene Stricklinie aus Quanzhou deckt EU 35–47 ab: elastische Slip-on-Modelle (BQ001, BQ053, BQ037), Strick-Schnürschuhe mit breiter Zehenbox (BQ-9002, BQ002) und Alltagskomfort-Modelle (BQ031).",
        question: "Wie unterscheiden sich vorhandene Sohlenformen von neuen OEM-Werkzeugen?",
        answer: "Auf unseren vorhandenen offenen Sohlen beginnen Private-Label-Aufträge ab 300 Paar je Modell (Einlegesohlen-Logo und Verpackung, gemischte Größen) und 500 Paar je Farbe für eigene Farbstellungen. Neue Sohlenformen werden projektbezogen kalkuliert.",
      },
    },
  },
  es: {
    sample: "Pedir 2 pares de muestra", quote: "Solicitar presupuesto mayorista", catalogPdf: "Descargar catálogo de fábrica (PDF)", styles: "Comparar modelos", questions: "Preguntas de compra",
    factory: "Directo de fábrica en Quanzhou · Desde 2015 · Más de 3.000 m² · 200.000 pares al año",
    sampleQuestion: "¿Qué datos hacen falta para pedir muestras de pago?",
    sampleAnswer: "Indique la referencia, el color y la talla de cada uno de los dos pares. Confirmamos disponibilidad y precio. Los pares en stock se expiden en 3–5 días laborables.",
    factoryProof: {
      eyebrow: "DENTRO DE NUESTRA FÁBRICA EN QUANZHOU",
      heading: "Fabricación con hormas dedicadas para puntera amplia y tallas grandes.",
      body: "Desde 2015, nuestra planta de más de 3.000 m² en Quanzhou (200.000 pares/año) realiza aparado, montado, control final y preparación de exportación para mantener un ajuste uniforme en toda la curva de tallas.",
      cta: "Ver el recorrido por la fábrica",
      captions: ["Entrada de la fábrica en Quanzhou", "Línea de aparado y montaje", "Pedidos listos para expedición"],
    },
    pages: {
      "wide-toe-box-shoes-wholesale": {
        title: "Calzado de puntera amplia al por mayor",
        intro: "Compare modelos de punto sin cordones con modelos de ajuste mediante cordones para su colección de calzado cómodo. Pruebe dos construcciones en la misma talla para valorar el espacio de los dedos.",
        question: "¿Cómo comparo el espacio en el antepié?",
        answer: "En dos muestras de la misma talla, mida la longitud de la plantilla, la anchura a la altura de los metatarsos y la altura sobre los dedos. Anote la referencia junto a cada medida antes de repartir las tallas.",
      },
      "big-size-eu-48-mens-shoes-factory": {
        title: "Calzado de hombre hasta la talla EU 48, directo de fábrica",
        intro: "Complete las tallas grandes de su colección de hombre con mocasines y zapatillas unisex. Todos estos modelos incluyen la talla EU 48. Consulte la gama de cada referencia al repartir los pares por color.",
        question: "¿Cómo especifico las tallas grandes en el pedido?",
        answer: "Indique los pares por talla y color para cada referencia. Especifique la longitud de plantilla que necesita para la EU 48 y solicite una muestra en esa talla antes de cerrar el surtido.",
      },
      "6e-wide-winter-boots-oem": {
        title: "Botas de invierno con antepié 6E para fabricación OEM",
        intro: "La bota de cordones BQ-LQ069 tiene antepié 6E y forro grueso de felpa. Compárela con el zapato bajo BQ-LQ062-1, también forrado de felpa, y con el botín BQ-LQ016 de cuello acolchado.",
        question: "¿Qué modelo debo probar para una bota de ancho 6E?",
        answer: "Pida la BQ-LQ069 e indique las medidas de antepié que necesita. Compruebe el ajuste con calcetines de invierno. La BQ-LQ062-1 tiene puntera amplia. En la BQ-LQ016 verificamos por separado el ancho y el forro.",
      },
      "breathable-knit-walking-shoes-oem": {
        title: "Fábrica OEM de zapatillas de punto transpirables",
        intro: "Producción directa en nuestra planta de Quanzhou de modelos de punto en EU 35–47: diseños elásticos sin cordones (BQ001, BQ053, BQ037), cordones con puntera amplia (BQ-9002, BQ002) y confort diario (BQ031).",
        question: "¿Qué diferencia hay entre suelas abiertas existentes y moldes OEM propios?",
        answer: "Sobre nuestras suelas existentes, la marca blanca parte de 300 pares por modelo (logo en plantilla y embalaje, tallas combinadas) y 500 pares por color para colores y etiquetas a medida. Los moldes exclusivos de suela se presupuestan aparte.",
      },
    },
  },
  fr: {
    sample: "Commander 2 paires d’échantillons", quote: "Demander un devis de gros", catalogPdf: "Télécharger le catalogue d’usine (PDF)", styles: "Comparer les modèles", questions: "Questions des acheteurs",
    factory: "En direct de notre usine de Quanzhou · Depuis 2015 · Plus de 3 000 m² · 200 000 paires par an",
    sampleQuestion: "Que préciser pour commander des échantillons payants ?",
    sampleAnswer: "Indiquez la référence, le coloris et la pointure de chacune des deux paires. Nous confirmons la disponibilité et le prix. Les paires en stock sont expédiées sous 3 à 5 jours ouvrés.",
    factoryProof: {
      eyebrow: "AU CŒUR DE NOTRE USINE DE QUANZHOU",
      heading: "Monté sur des formes dédiées à l’avant-pied large et aux grandes pointures.",
      body: "Depuis 2015, notre atelier de plus de 3 000 m² à Quanzhou (200 000 paires/an) assure piqûre, montage, contrôle qualité et préparation export pour garantir un chaussant régulier sur chaque série.",
      cta: "Voir la visite de notre usine",
      captions: ["Entrée de l’usine à Quanzhou", "Atelier de piqûre et montage", "Commandes prêtes pour expédition"],
    },
    pages: {
      "wide-toe-box-shoes-wholesale": {
        title: "Chaussures à avant-pied large pour la vente en gros",
        intro: "Composez votre gamme confort en comparant des modèles en maille à enfiler et des chaussures à lacets ajustables. Essayez deux constructions dans la même pointure pour apprécier l’espace aux orteils.",
        question: "Comment comparer le volume à l’avant du pied ?",
        answer: "À pointure égale, relevez la longueur de la semelle intérieure, la largeur aux métatarses et la hauteur au-dessus des orteils. Associez chaque mesure à sa référence avant de fixer la répartition des pointures.",
      },
      "big-size-eu-48-mens-shoes-factory": {
        title: "Chaussures homme en gros jusqu’au 48 EU",
        intro: "Complétez votre gamme homme en grandes pointures avec des mocassins et des baskets mixtes en direct de l’usine. Chaque modèle présenté existe en 48 EU. La plage de pointures figure sous chaque référence.",
        question: "Comment préparer une commande en grandes pointures ?",
        answer: "Détaillez pour chaque référence les quantités par pointure et par coloris. Pour le 48 EU, précisez la longueur de semelle intérieure souhaitée et validez un échantillon dans cette pointure.",
      },
      "6e-wide-winter-boots-oem": {
        title: "Bottines d’hiver à avant-pied 6E pour fabrication OEM",
        intro: "La bottine à lacets BQ-LQ069 associe un avant-pied 6E à une épaisse doublure en peluche. Comparez-la à la chaussure basse doublée de peluche BQ-LQ062-1 et à la bottine BQ-LQ016 au col rembourré.",
        question: "Quelle référence choisir pour essayer une largeur 6E ?",
        answer: "Demandez la BQ-LQ069 en précisant vos mesures cibles à l’avant-pied. Essayez-la avec des chaussettes d’hiver. La BQ-LQ062-1 offre un bout large. Pour la BQ-LQ016, la largeur et la doublure sont à confirmer séparément.",
      },
      "breathable-knit-walking-shoes-oem": {
        title: "Usine OEM de chaussures de marche en maille respirante",
        intro: "Gamme principale en maille fabriquée dans notre usine de Quanzhou du 35 au 47 EU : modèles souples à enfiler (BQ001, BQ053, BQ037), lacets à bout large (BQ-9002, BQ002) et marche quotidienne (BQ031).",
        question: "Quelle différence entre nos semelles existantes et un moule OEM sur mesure ?",
        answer: "Sur nos semelles ouvertes existantes, la marque distributeur démarre à 300 paires par modèle (logo semelle intérieure et emballage, pointures assorties) et 500 paires par coloris pour coloris et étiquettes sur mesure. Un nouveau moule de semelle fait l’objet d’un devis séparé.",
      },
    },
  },
  zh: {
    sample: "订购 2 双付费样品", quote: "索取批发报价", catalogPdf: "下载 4 页工厂实拍画册 (PDF)", styles: "对比鞋款与尺码", questions: "采购常见问题",
    factory: "泉州源头鞋厂直供 · 2015 年成立 · 3,000 多平方米厂房 · 年产 20 万双",
    sampleQuestion: "订购两双付费样品，需要提供哪些信息？",
    sampleAnswer: "请分别注明两双鞋的款号、颜色和尺码。我们按款确认库存与样品费用，现货样品在 3–5 个工作日内发出。",
    factoryProof: {
      eyebrow: "泉州实景生产车间",
      heading: "自有宽楦与大码产线，确保整单脚感与品控一致。",
      body: "自 2015 年起，我们立足泉州 3,000+㎡ 自有厂房（年产 20 万双），覆盖针车、成型、检验与外贸装箱全流程，为海外批发商与品牌方提供稳定的大货交付能力。",
      cta: "查看泉州工厂实拍视频",
      captions: ["泉州工厂外景", "车间针车与成型工序", "成品检验与出货备货区"],
    },
    pages: {
      "wide-toe-box-shoes-wholesale": {
        title: "宽鞋头步行鞋批发",
        intro: "同样是宽鞋头，针织套脚款与系带款的包裹感也有差别。可先选两种结构，各取一双同码样品，对比前掌空间和调节余量，再确定门店的尺码配比。",
        question: "怎样比较两款鞋的鞋头空间？",
        answer: "用相同尺码对比鞋垫长度、前掌最宽处和趾部上方空间。把测量结果与款号一一对应，再按试穿结果分配大货尺码。",
      },
      "big-size-eu-48-mens-shoes-factory": {
        title: "大码男鞋工厂批发，尺码至 EU 48",
        intro: "为男鞋系列补齐大码，可从便鞋和男女同款复古运动鞋入手。下列每款都有 EU 48 尺码记录，起始尺码按款列出，便于逐色核算各码双数。",
        question: "大码男鞋询价时，怎样写清尺码需求？",
        answer: "按款号列出每个颜色、每个尺码的双数，并注明 EU 48 所需鞋垫长度。建议用最大码实样核对长度和前掌空间，再确定大货配码。",
      },
      "6e-wide-winter-boots-oem": {
        title: "6E 加宽冬靴 OEM 定制",
        intro: "BQ-LQ069 是前掌 6E 加宽、配厚绒内里的系带短靴。选款时可对比低帮加绒的 BQ-LQ062-1，以及采用填充鞋领的 BQ-LQ016 系带短靴。",
        question: "哪款适合用来确认 6E 冬靴的脚感？",
        answer: "请选 BQ-LQ069，附上目标前掌尺寸，并搭配买家实际穿着的冬袜试样。BQ-LQ062-1 为宽鞋头款。BQ-LQ016 的楦宽与内里需另外确认。",
      },
      "breathable-knit-walking-shoes-oem": {
        title: "透气针织步行鞋源头 OEM 工厂",
        intro: "泉州自有工厂主力飞织与袜口针织步行鞋系列，尺码覆盖 EU 35–47。可直接对比弹力套脚款（BQ001、BQ053、BQ037）、宽鞋头系带款（BQ-9002、BQ002）与日常舒适健步款（BQ031）。",
        question: "用工厂现有大底模具和定制新大底模具，起订量有什么区别？",
        answer: "基于工厂现有公模大底，300 双/款可做鞋垫 Logo 与吊牌/箱标轻贴牌（支持混码），500 双/色可做彩盒、织唛 Logo 与定制配色；如需独立开模定制新大底，则按具体鞋型单独核价排期。",
      },
    },
  },
};
