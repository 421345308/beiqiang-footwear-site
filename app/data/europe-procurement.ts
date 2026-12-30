import type { EuropeLocale } from "./europe-copy";

type Guide = {
  title: string;
  intro: string;
  sections: [string, string][];
  photoAlt?: string;
};

type Guides = Record<string, Guide | undefined>;

export const procurementGuides: Record<EuropeLocale, Guides> = {
  de: {
    "/buyer-guide/": {
      title: "Schuhe direkt ab Werk in Quanzhou einkaufen",
      intro: "Starten Sie mit 2 Lagermustern (Versand 1–5 Tage), skalieren Sie mit Logo-OEM ab 50–100 Paar/Modell oder eigenen Farbstellungen ab 300 Paar/Farbe – ohne neue Sohlenwerkzeugkosten.",
      sections: [
        ["Modelle & Muster testen", "Wählen Sie Ihre BQ-Referenzen (z. B. BQ002, BQ-OX01, BQ-WK01, BQ031) und bestellen Sie 2 Lagermuster (ca. 10,5–15 USD/Paar zzgl. Fracht, Versand in 1–5 Tagen, Lagerware meist 1–2 Tage), um Vorfußraum, gemessene cm-Innensohlenlänge und Verarbeitung direkt zu prüfen."],
        ["Klare Staffeln & 24h-FOB-Angebot", "Großhandel liegt meist bei 8–15 USD/Paar FOB. Logo-OEM startet ab 50–100 Paar/Modell (Muster 5–7 Tage, Serie 12–18 Tage), neutrale Kartons + Etikett ab 50 Paar (ohne Druckplattenkosten), bedruckte Kartons ab 300–500 Stk. und eigene Farben ab 300 Paar/Farbe (Serie 20–30 Tage). Wir liefern an Ihr benanntes Speditionslager in China oder erstellen ein Luft-/Seefrachtangebot nach Zielort."],
      ],
    },
    "/oem-odm/": {
      title: "Eigenmarke ab 50–100 Paar & Schuhverpackung ohne Sohlenwerkzeugkosten",
      intro: "Auf unseren vorhandenen offenen EVA-Sohlen entfällt der Bau teurer Sohlenformen. Starten Sie Logo-OEM ab 50–100 Paar/Modell und eigene Obermaterialfarben ab 300 Paar/Farbe.",
      sections: [
        ["Logo-OEM (50–100 Paar) & Farbstellung (300 Paar)", "Einlegesohlen-Druck, Thermotransfer oder Webetikett starten ab 50–100 Paar/Modell (bei Bestandsmodellen ab 50 Paar; Muster 5–7 Tage, Serie 12–18 Tage). Eigene Obermaterial-Farbstellungen auf unseren offenen EVA-Sohlen starten ab 300 Paar/Farbe (Muster 7–12 Tage, Serie 20–30 Tage) ohne Sohlenwerkzeugkosten."],
        ["Verpackung & FBA/DTC-Vorbereitung", "Neutraler Schuhkarton + eigenes Etikett ab 50 Paar (ohne Druckplattenkosten), individuell bedruckte Verkaufskartons ab 300–500 Stk. (Muster 7–10 Tage, Serie 15–20 Tage) oder platzsparende 25-Paar-OPP-Polybeutel-Kartons mit FNSKU/UPC-Barcodes."],
      ],
    },
    "/quality-packing/": {
      title: "Qualitätsprüfung & gemessene Exportverpackung (25 Paar Polybeutel / 12 Paar Karton)",
      photoAlt: "Ein fertiges Schuhpaar in der Werkstatt von Beiqiang vor dem Verpacken",
      intro: "Jede Serie durchläuft in Quanzhou eine manuelle Endkontrolle inklusive cm-Innensohlenprüfung und hitze-/hydrolysebeständiger Verklebung für den Seetransport.",
      sections: [
        ["Prüfung gegen das Freigabemuster", "Wir prüfen Paarbildung, Nähte, Strickspannung, Logo-Sitz, gemessene Innensohlenlängen (cm) sowie die Sohlenverklebung im Zehenbereich mit temperatur- und feuchtigkeitsbeständigen Klebstoffen für Containertransporte."],
        ["25-Paar-Polybeutel (ca. 17 kg) oder 12-Paar-Schuhkarton", "OPP-Polybeutel-Umkarton: 25 Paar/Karton, 69 × 59 × 33,5 cm, ca. 17 kg Brutto, 0,1364 CBM – sicher unter Amazons 50-lb-/22-kg-Limit und fast 50 % weniger Volumengewicht als 12 Paar/Karton im Schuhkarton (ca. 64 × 44 × 36 cm, 9–12 kg). Direktlieferung an Ihr Speditionslager in China oder Frachtangebot je Zielort."],
      ],
    },
    "/sample-order-process/": {
      title: "Schuhmuster in 1–5 Tagen anfragen & freigeben",
      intro: "Nennen Sie Modellnummer, Farbe, EU-Größe und Lieferort. Lagermuster ab 2 Paar (Farben und Größen mischbar) versenden wir in 1–5 Tagen (meist 1–2 Tage).",
      sections: [
        ["Transparente Musterzeiten", "Lagermuster ab 2 Paar kosten ca. 10,5–15 USD/Paar zzgl. Fracht (Lagermuster sind nicht erstattungsfähig) und starten in 1–5 Tagen. Vorserienmuster mit Ihrem Logo dauern 5–7 Tage, Muster in eigener Farbstellung 7–12 Tage."],
        ["Von der Freigabe zur Serienlieferung", "Nach Prüfung von Passform, Vorfußweite und Verarbeitung bestätigen wir Größenschlüssel, Verpackung (25-Paar-Polybeutel oder 12-Paar-Karton) und Liefertermin schriftlich über Alibaba Trade Assurance oder beidseitigen Vertrag."],
      ],
    },
  },
  fr: {
    "/buyer-guide/": {
      title: "Acheter vos chaussures en direct d’usine à Quanzhou",
      intro: "Démarrez avec 2 échantillons sur stock (expédition 1–5 jours), puis passez à votre marque privée dès 50–100 paires/modèle ou à vos propres coloris dès 300 paires/coloris — sans frais de moule de semelle.",
      sections: [
        ["Tester sur 2 paires réelles", "Sélectionnez vos références BQ (ex. BQ002, BQ-OX01, BQ-WK01, BQ031) et commandez 2 paires sur stock (réf. 10,5–15 USD/paire + fret, départ 1–5 jours, 1–2 jours en stock courant) pour valider largeur d’avant-pied, longueur de semelle en cm et finitions."],
        ["Paliers clairs & devis FOB sous 24 h", "La plupart des modèles gros se situent entre 8 et 15 USD/paire FOB. Logo OEM dès 50–100 paires/modèle (échantillon 5–7 j, série 12–18 j), boîte neutre + étiquette dès 50 paires (sans cliché), boîtes imprimées dès 300–500 ex., coloris sur mesure dès 300 paires/coloris (série 20–30 j). Livraison chez votre transitaire en Chine ou devis fret aérien/maritime selon destination."],
      ],
    },
    "/oem-odm/": {
      title: "Marque privée dès 50–100 paires & emballage sans frais de moule",
      intro: "En construisant sur nos semelles EVA ouvertes existantes, vous économisez des milliers de dollars d’outillage. Lancez votre logo dès 50–100 paires/modèle et vos coloris dès 300 paires/coloris.",
      sections: [
        ["Logo OEM (50–100 paires) & Coloris (300 paires)", "Logo sur semelle intérieure, transfert thermique ou étiquette tissée dès 50–100 paires/modèle (dès 50 paires sur modèles existants ; échantillon 5–7 jours, série 12–18 jours). Coloris de tige sur mesure dès 300 paires/coloris (échantillon 7–12 jours, série 20–30 jours) sans frais de moule de semelle."],
        ["Boîtes personnalisées & préparation FBA/DTC", "Boîte neutre + étiquette personnalisée dès 50 paires (sans frais de cliché), boîte couleur imprimée dès 300–500 ex. (échantillon 7–10 jours, série 15–20 jours), ou sachets OPP FNSKU/UPC en cartons économiques de 25 paires."],
      ],
    },
    "/quality-packing/": {
      title: "Contrôle qualité & colisage export mesuré (25 paires OPP / 12 paires boîte)",
      photoAlt: "Une paire de chaussures finie dans l’atelier de Beiqiang avant la mise en boîte",
      intro: "Chaque production est contrôlée manuellement à Quanzhou : vérification des longueurs de semelle en cm, contrôle d’encollage résistant à la chaleur et à l’hydrolyse pour le fret maritime, et colisage export calibré.",
      sections: [
        ["Contrôle conforme à l’échantillon validé", "Vérification de l’appairage, des coutures, de la tension de maille, du centrage logo, des longueurs intérieures en cm et du collage tige-semelle conçu pour supporter chaleur et humidité en conteneur maritime."],
        ["Carton 25 paires OPP (~17 kg) ou 12 paires en boîte", "Carton sachet OPP : 25 paires/carton, 69 × 59 × 33,5 cm, ~17 kg brut, 0,1364 CBM — sous le plafond Amazon 50 lb / 22 kg et près de 50 % de volume en moins qu’en boîte (12 paires/carton, env. 64 × 44 × 36 cm, 9–12 kg). Livraison à l’entrepôt de votre transitaire en Chine ou devis fret selon destination."],
      ],
    },
    "/sample-order-process/": {
      title: "Commander et valider vos échantillons en 1–5 jours",
      intro: "Indiquez référence, coloris, pointure EU et destination. Les essais sur stock dès 2 paires (coloris et pointures assortis) sont expédiés sous 1 à 5 jours (1 à 2 jours en stock courant).",
      sections: [
        ["Délais d’échantillonnage transparents", "Les 2 paires sur stock coûtent à titre indicatif 10,5–15 USD/paire + fret (frais d’échantillons stock non remboursables). Les prototypes avec votre logo prennent 5–7 jours, et les coloris personnalisés 7–12 jours."],
        ["De la validation au départ en série", "Une fois chaussant, largeur d’avant-pied et finitions validés, nous confirmons par écrit la répartition des pointures, le colisage (25 paires OPP ou 12 paires boîte) et le planning via Alibaba Trade Assurance ou contrat bilatéral."],
      ],
    },
  },
  es: {
    "/buyer-guide/": {
      title: "Comprar calzado directo de fábrica en Quanzhou",
      intro: "Empiece con 2 pares de muestra en stock (envío en 1–5 días), lance marca propia desde 50–100 pares/modelo o colores personalizados desde 300 pares/color sin pagar nuevos moldes de suela.",
      sections: [
        ["Probar modelos con 2 pares reales", "Elija sus referencias BQ (ej. BQ002, BQ-OX01, BQ-WK01, BQ031) y pida 2 pares en stock (ref. 10,5–15 USD/par + flete, envío en 1–5 días, normalmente 1–2 días en stock) para comprobar espacio delantero, longitud de plantilla en cm y acabados."],
        ["Escalas claras y oferta FOB en 24 h", "La mayoría de los modelos al por mayor se sitúan entre 8 y 15 USD/par FOB. Logotipo OEM desde 50–100 pares/modelo (muestra 5–7 días, producción 12–18 días), caja neutra + etiqueta desde 50 pares (sin cliché), cajas impresas desde 300–500 uds. y colores propios desde 300 pares/color (producción 20–30 días). Entrega en su transitario en China o cotización de flete según destino."],
      ],
    },
    "/oem-odm/": {
      title: "Marca propia desde 50–100 pares y embalaje sin costes de molde de suela",
      intro: "Al fabricar sobre nuestras suelas EVA abiertas existentes evita miles de dólares en moldes. Incorpore su logotipo desde 50–100 pares/modelo y cree colores propios desde 300 pares/color.",
      sections: [
        ["Logotipo OEM (50–100 pares) y Color propio (300 pares)", "Logotipo en plantilla, termotransferencia o etiqueta tejida desde 50–100 pares/modelo (desde 50 pares en modelos existentes; muestra 5–7 días, producción 12–18 días). Colores de corte personalizados sobre suelas EVA abiertas desde 300 pares/color (muestra 7–12 días, producción 20–30 días) sin coste de molde."],
        ["Cajas a medida y preparación FBA/DTC", "Caja neutra + etiqueta personalizada desde 50 pares (sin coste de cliché), cajas de color impresas desde 300–500 uds. (muestra 7–10 días, producción 15–20 días) o bolsas OPP con códigos FNSKU/UPC en cajas de 25 pares."],
      ],
    },
    "/quality-packing/": {
      title: "Control de calidad y embalaje de exportación medido (25 pares OPP / 12 pares caja)",
      photoAlt: "Un par de zapatos terminados en el taller de Beiqiang antes del embalaje",
      intro: "Cada lote pasa por inspección manual en Quanzhou: verificación de longitud de plantilla en cm, adhesivos resistentes al calor e hidrólisis para transporte marítimo y cajas máster optimizadas.",
      sections: [
        ["Control frente a la muestra aprobada", "Revisamos emparejado, costuras, tensión del punto, centrado del logotipo, medidas reales en cm y pegado corte-suela con adhesivos aptos para la temperatura y humedad de los contenedores marítimos."],
        ["Caja de 25 pares en bolsa OPP (~17 kg) o 12 pares en caja", "Bolsa OPP: 25 pares/caja, 69 × 59 × 33,5 cm, ~17 kg bruto, 0,1364 CBM — por debajo del límite de 50 lb / 22 kg de Amazon y casi un 50 % menos de peso volumétrico que en caja individual (12 pares/caja, aprox. 64 × 44 × 36 cm, 9–12 kg). Entrega en su transitario en China o cotización de flete aéreo/marítimo según destino."],
      ],
    },
    "/sample-order-process/": {
      title: "Solicitar y aprobar muestras de calzado en 1–5 días",
      intro: "Indique referencia, color, talla EU y destino. Las muestras en stock desde 2 pares (colores y tallas combinables) se despachan en 1–5 días (normalmente 1–2 días).",
      sections: [
        ["Plazos de muestra transparentes", "Las muestras de stock desde 2 pares tienen un precio orientativo de 10,5–15 USD/par + flete (las muestras de stock no son reembolsables). Las muestras con logotipo tardan 5–7 días y los colores personalizados 7–12 días."],
        ["De la aprobación a la producción", "Una vez validados ajuste, ancho delantero y acabados, confirmamos por escrito el reparto de tallas, el embalaje (25 pares OPP o 12 pares caja) y el calendario mediante Alibaba Trade Assurance o contrato bilateral."],
      ],
    },
  },
};

export const sourcingBrief = {
  de: {
    title: "Ein Schuhmodell nach Vorlage suchen",
    intro: "Beschreiben Sie Ihren Referenzschuh im Feld für Anforderungen. Fügen Sie einen Link hinzu und nennen Sie Zielmarkt, Farben, Größen und geplante Paarzahl – wir melden uns binnen 24 Stunden.",
    form: "Angaben zum gesuchten Modell",
  },
  fr: {
    title: "Rechercher un modèle à partir de votre référence",
    intro: "Décrivez la chaussure dans le champ de précisions, ajoutez un lien ainsi que le marché visé, les coloris, les pointures et le volume prévu — réponse sous 24 heures.",
    form: "Décrire le modèle recherché",
  },
  es: {
    title: "Buscar calzado a partir de su referencia",
    intro: "Describa el calzado en el campo de requisitos, añada un enlace junto con el mercado de destino, colores, tallas y cantidad prevista: respondemos en 24 horas.",
    form: "Describir el modelo que busca",
  },
} as const;

export const termsSummary = {
  de: "Klare B2B-Rahmenbedingungen von Beiqiang für Musterabläufe, OEM-Staffeln und schriftliche Auftragsbestätigungen.",
  fr: "Conditions B2B claires de Beiqiang pour les échantillons, les paliers OEM et la confirmation écrite des commandes.",
  es: "Condiciones B2B claras de Beiqiang para muestras, escalas OEM y confirmación escrita de pedidos profesionales.",
} as const;
