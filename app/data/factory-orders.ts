// Public wholesale terms shared by the storefront and the buyer's review brief.
export const factoryOrders = {
  en: {
    factory: "Quanzhou Direct Factory",
    facts: "Est. 2015 · 10+ years footwear manufacturing experience",
    heading: "Factory Order Quick-Spec",
    tiers: [
      { title: "Stock trial", minimum: "2 pairs", detail: "Paid ready-stock samples dispatched in 3–5 working days to verify fit, materials, and workmanship before bulk orders." },
      { title: "Private label", minimum: "300 pairs/style", detail: "Add your insole logo, hangtags and outer carton labels. Mixed sizes are welcome." },
      { title: "Custom OEM", minimum: "500 pairs/colour", detail: "Specify printed colour boxes, woven logo labels and custom colourways." },
    ],
    delivery: "Delivery to your designated China forwarder warehouse, or international freight options quoted based on destination and order volume.",
    confirmation: "We confirm the exact quotation, material specifications and production schedule in writing for each style based on your brief and the approved pre-production sample.",
  },
  zh: {
    factory: "泉州源头鞋厂直供",
    facts: "2015 年成立 · 十余年泉州源头鞋履制造经验",
    heading: "工厂起订速览",
    tiers: [
      { title: "现货试单", minimum: "2 双起", detail: "现货付费拿样，3–5 个工作日发出，先核验版型、用料与做工再谈大货。" },
      { title: "轻度贴牌", minimum: "300 双/款", detail: "支持鞋垫 Logo、吊牌与外箱标，可混码下单。" },
      { title: "深度 OEM 定制", minimum: "500 双/色", detail: "可定制彩盒、织唛 Logo 与鞋款配色。" },
    ],
    delivery: "支持送您指定的中国境内货代仓，或在明确目的地与数量后协助核实国际货运方案。",
    confirmation: "我们按款核对报价和材料规格，并根据确认的产前样书面约定生产排期。",
  },
  de: {
    heading: "Bestellmengen ab Werk",
    tiers: [
      { title: "Lagermodelle", minimum: "Ab 2 Paar", detail: "Versand von Lagermustern in 3–5 Werktagen zur Prüfung von Passform, Material und Verarbeitung vor Serienaufträgen." },
      { title: "Eigenmarke", minimum: "300 Paar pro Modell", detail: "Logo auf der Einlegesohle, Anhänger und Etiketten für den Umkarton. Größen sind kombinierbar." },
      { title: "OEM-Fertigung", minimum: "500 Paar pro Farbe", detail: "Bedruckte Schuhkartons, gewebte Logoetiketten und eigene Farbkombinationen." },
    ],
    delivery: "Lieferung an Ihr benanntes Speditionslager in China oder internationale Frachtangebote je nach Zielort und Bestellmenge.",
  },
  fr: {
    heading: "Quantités de commande en direct de l’usine",
    tiers: [
      { title: "Essai sur stock", minimum: "Dès 2 paires", detail: "Expédition d’échantillons sur stock sous 3 à 5 jours ouvrés pour vérifier le chaussant, les matières et les finitions." },
      { title: "Marque privée", minimum: "300 paires par modèle", detail: "Logo sur la semelle intérieure, étiquettes volantes et marquage des cartons. Pointures assorties possibles." },
      { title: "Fabrication OEM", minimum: "500 paires par couleur", detail: "Boîtes imprimées en couleur, étiquettes tissées avec logo et coloris personnalisés." },
    ],
    delivery: "Livraison à l’entrepôt de votre transitaire en Chine, ou devis de fret international selon votre destination et vos volumes.",
  },
  es: {
    heading: "Cantidades de pedido en fábrica",
    tiers: [
      { title: "Prueba de stock", minimum: "Desde 2 pares", detail: "Envío de muestras de stock en 3–5 días laborables para comprobar horma, materiales y acabados antes del pedido mayorista." },
      { title: "Marca propia", minimum: "300 pares por modelo", detail: "Logotipo en la plantilla, etiquetas colgantes y etiquetas en la caja exterior. Se pueden combinar tallas." },
      { title: "Fabricación OEM", minimum: "500 pares por color", detail: "Cajas impresas en color, etiquetas tejidas con logotipo y combinaciones de color personalizadas." },
    ],
    delivery: "Entrega en el almacén de su transitario en China o cotización de flete internacional según destino y volumen.",
  },
} as const;
