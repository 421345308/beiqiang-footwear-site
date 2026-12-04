// Public wholesale terms shared by the storefront and the buyer's review brief.
export const factoryOrders = {
  en: {
    factory: "Quanzhou Direct Factory",
    facts: "Est. 2015 · 3,000+ sqm · 200,000 pairs/year",
    heading: "Factory Order Quick-Spec",
    tiers: [
      { title: "Stock trial", minimum: "2 pairs", detail: "Dispatch in 3–5 working days. The sample fee can be credited toward a bulk order of 100 pairs or more." },
      { title: "Private label", minimum: "300 pairs/style", detail: "Add your insole logo, hangtags and outer carton labels. Mixed sizes are welcome." },
      { title: "Custom OEM", minimum: "500 pairs/colour", detail: "Specify printed colour boxes, woven logo labels and custom colourways." },
    ],
    delivery: "Door-to-Door or Delivery to Any China Forwarder Warehouse",
    confirmation: "We confirm the exact quotation, material specifications and production schedule in writing for each style based on your brief and the approved pre-production sample.",
  },
  zh: {
    factory: "泉州源头鞋厂直供",
    facts: "2015 年成立 · 3,000+ ㎡厂房 · 年产 20 万双",
    heading: "工厂起订速览",
    tiers: [
      { title: "现货试单", minimum: "2 双起", detail: "3–5 个工作日发货，100 双及以上大货订单可抵扣样费。" },
      { title: "轻度贴牌", minimum: "300 双/款", detail: "支持鞋垫 Logo、吊牌与外箱标，可混码下单。" },
      { title: "深度 OEM 定制", minimum: "500 双/色", detail: "可定制彩盒、织唛 Logo 与鞋款配色。" },
    ],
    delivery: "支持门到门或送中国境内任意货代仓",
    confirmation: "我们按款核对报价和材料规格，并根据确认的产前样书面约定生产排期。",
  },
  de: {
    heading: "Bestellmengen ab Werk",
    tiers: [
      { title: "Lagermodelle", minimum: "Ab 2 Paar", detail: "Versand in 3–5 Werktagen. Ab 100 Paar können die Musterkosten angerechnet werden." },
      { title: "Eigenmarke", minimum: "300 Paar pro Modell", detail: "Logo auf der Einlegesohle, Anhänger und Etiketten für den Umkarton. Größen sind kombinierbar." },
      { title: "OEM-Fertigung", minimum: "500 Paar pro Farbe", detail: "Bedruckte Schuhkartons, gewebte Logoetiketten und eigene Farbkombinationen." },
    ],
    delivery: "Lieferung bis zur Tür oder an ein beliebiges Speditionslager in China.",
  },
  fr: {
    heading: "Quantités de commande en direct de l’usine",
    tiers: [
      { title: "Essai sur stock", minimum: "Dès 2 paires", detail: "Expédition sous 3 à 5 jours ouvrés. Les frais d’échantillon sont déductibles d’une commande de 100 paires ou plus." },
      { title: "Marque privée", minimum: "300 paires par modèle", detail: "Logo sur la semelle intérieure, étiquettes volantes et marquage des cartons. Pointures assorties possibles." },
      { title: "Fabrication OEM", minimum: "500 paires par couleur", detail: "Boîtes imprimées en couleur, étiquettes tissées avec logo et coloris personnalisés." },
    ],
    delivery: "Livraison porte à porte ou à l’entrepôt de votre transitaire partout en Chine.",
  },
  es: {
    heading: "Cantidades de pedido en fábrica",
    tiers: [
      { title: "Prueba de stock", minimum: "Desde 2 pares", detail: "Envío en 3–5 días laborables. El coste de la muestra se puede descontar de un pedido de 100 pares o más." },
      { title: "Marca propia", minimum: "300 pares por modelo", detail: "Logotipo en la plantilla, etiquetas colgantes y etiquetas en la caja exterior. Se pueden combinar tallas." },
      { title: "Fabricación OEM", minimum: "500 pares por color", detail: "Cajas impresas en color, etiquetas tejidas con logotipo y combinaciones de color personalizadas." },
    ],
    delivery: "Entrega puerta a puerta o en el almacén de cualquier transitario en China.",
  },
} as const;
