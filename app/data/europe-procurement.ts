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
      title: "Schuhe bei Beiqiang einkaufen",
      intro: "So stellen Sie eine erste Auswahl zusammen und sagen uns, welche Modelle als Muster oder für eine Bestellung infrage kommen.",
      sections: [
        ["Modelle vergleichen", "Merken Sie sich die BQ-Modellnummer und die gewünschte Farbe. Prüfen Sie den Größenbereich je Farbe. Für die Passform ist ein Muster in der benötigten Größe aussagekräftiger als ein Foto."],
        ["Den Bedarf nennen", "Geben Sie Musterpaare und voraussichtliche Bestellmenge getrennt an. Nennen Sie Zielland, Größenverteilung und gewünschte Ankunft. Wir bestätigen die Verfügbarkeit der gewünschten Farb- und Größenkombination für Ihre Bestellung."],
      ],
    },
    "/oem-odm/": {
      title: "Eigenmarke und Schuhverpackung",
      intro: "Ein vorhandenes Schuhmodell mit eigenem Logo oder eine neue Ausführung benötigen unterschiedliche Muster. Nennen Sie zuerst das Basismodell und die gewünschte Änderung.",
      sections: [
        ["Logo und Farbe", "Markieren Sie die Position des Logos auf der Zunge, Einlegesohle oder Schachtel. Geben Sie Abmessungen und gewünschte Farben an. Wir prüfen Material, Verfahren und Mindestmenge für diese Ausführung."],
        ["Verpackung und Freigabe", "Beschreiben Sie Schuhkarton, Größenetikett und benötigte Mengen. Lassen Sie Musterkosten, mögliche Werkzeugkosten und die freizugebende Version im Angebot einzeln aufführen."],
      ],
    },
    "/quality-packing/": {
      title: "Qualitätsprüfung und Verpackung von Schuhen",
      photoAlt: "Ein fertiges Schuhpaar in der Werkstatt von Beiqiang vor dem Verpacken",
      intro: "Legen Sie vor der Produktion fest, welche Ausführung geprüft wird und wie die Paare auf Schuhkartons und Versandkartons verteilt werden.",
      sections: [
        ["Mit dem Freigabemuster abgleichen", "Modellnummer, Obermaterial, Sohle, Farbe und Verarbeitung mit dem bestätigten Muster vergleichen. Besondere Prüfungen und Toleranzen gehören in die Vereinbarung zur Bestellung."],
        ["Vom Schuhpaar zur Packliste", "Mengen nach Farbe und Größe aufschlüsseln. Stimmen Sie Paarbildung, Größenetiketten und Kartonmarkierungen ab. Vor dem Versand müssen Kartonzahl, Maße und Gewichte zur Packliste passen."],
      ],
    },
    "/sample-order-process/": {
      title: "Schuhmuster anfragen und freigeben",
      intro: "Für ein erstes Muster brauchen wir Modell, Farbe, Größe, Paarzahl und Lieferort. Schreiben Sie dazu, ob Sie die bestehende Ausführung oder eine Änderung prüfen möchten.",
      sections: [
        ["Vor dem Versand", "Wir klären die Verfügbarkeit der gewünschten Kombination, Musterpreis, Versandkosten und Termin. Bei einem geänderten Modell halten wir fest, welche Merkmale das Muster zeigen soll."],
        ["Nach der Anprobe", "Teilen Sie die geprüfte Größe, die Passform und Änderungen am Schuh mit. Für die Serienbestellung bestätigen beide Seiten die endgültige Ausführung, Mengen je Farbe und Größe sowie die Lieferbedingungen."],
      ],
    },
  },
  fr: {
    "/buyer-guide/": {
      title: "Acheter des chaussures chez Beiqiang",
      intro: "Préparez une première sélection et indiquez quels modèles vous souhaitez essayer ou commander en série.",
      sections: [
        ["Comparer les modèles", "Notez chaque référence BQ et le coloris souhaité. Vérifiez les pointures proposées pour ce coloris. Pour juger du chaussant, demandez un échantillon dans la pointure à essayer."],
        ["Préciser les quantités", "Distinguez le nombre de paires à essayer du volume envisagé pour la commande. Indiquez la destination, la répartition par pointure et la date d’arrivée souhaitée. Nous confirmons la disponibilité des coloris et des pointures demandés pour votre commande."],
      ],
    },
    "/oem-odm/": {
      title: "Chaussures et emballages à votre marque",
      intro: "Pour apposer un logo sur un modèle existant ou développer une variante, partez de la référence de base et précisez ce qui doit changer.",
      sections: [
        ["Logo et coloris", "Repérez l’emplacement du logo sur la languette, la semelle de propreté ou la boîte. Précisez ses dimensions et ses couleurs. Nous vérifions la technique possible et le minimum de commande pour cette version."],
        ["Emballage et validation", "Décrivez la boîte, l’étiquette de pointure et les quantités prévues. Faites distinguer le prix du prototype, les éventuels frais d’outillage et la version à valider avant la série."],
      ],
    },
    "/quality-packing/": {
      title: "Contrôle qualité et conditionnement des chaussures",
      photoAlt: "Une paire de chaussures finie dans l’atelier de Beiqiang avant la mise en boîte",
      intro: "Avant la fabrication, convenez de la version à contrôler et de la répartition des paires par boîte et par carton d’expédition.",
      sections: [
        ["Comparer à l’échantillon validé", "Vérifiez la référence, la tige, la semelle, le coloris et les finitions par rapport à l’échantillon approuvé. Précisez les contrôles particuliers et les tolérances dans la commande."],
        ["De la paire à la liste de colisage", "Détaillez les quantités par coloris et pointure. Convenez de l’appairage, des étiquettes et du marquage des cartons. Avant l’envoi, rapprochez le nombre de cartons, leurs dimensions et leurs poids de la liste de colisage."],
      ],
    },
    "/sample-order-process/": {
      title: "Demander et valider un échantillon de chaussures",
      intro: "Pour un premier essai, indiquez référence, coloris, pointure, nombre de paires et destination. Précisez si vous voulez le modèle existant ou une version modifiée.",
      sections: [
        ["Avant l’expédition", "Nous vérifions la disponibilité de la combinaison demandée, le prix de l’échantillon, le transport et le délai. Pour un modèle modifié, précisez les éléments que le prototype doit permettre de valider."],
        ["Après l’essayage", "Indiquez la pointure essayée, le chaussant et les modifications souhaitées. Avant la série, les deux parties confirment par écrit la version retenue, les quantités par coloris et pointure et les conditions de livraison."],
      ],
    },
  },
  es: {
    "/buyer-guide/": {
      title: "Cómo comprar calzado a Beiqiang",
      intro: "Prepare una primera selección e indique qué modelos quiere probar como muestra y cuáles contempla para un pedido.",
      sections: [
        ["Comparar modelos", "Anote la referencia BQ y el color que le interesa. Compruebe qué tallas se ofrecen en ese color. Para valorar el ajuste, pruebe una muestra en la talla que necesita."],
        ["Definir las cantidades", "Separe los pares de muestra del volumen previsto para el pedido. Indique el destino, el reparto por tallas y la fecha de llegada deseada. Confirmamos la disponibilidad de los colores y las tallas que necesita para su pedido."],
      ],
    },
    "/oem-odm/": {
      title: "Calzado y embalaje con su marca",
      intro: "Para incorporar su logotipo a un modelo existente o desarrollar una variante, indique la referencia de partida y los cambios que desea.",
      sections: [
        ["Logotipo y color", "Marque la posición del logotipo en la lengüeta, la plantilla o la caja. Indique las medidas y los colores. Comprobaremos la técnica viable y la cantidad mínima para esa versión."],
        ["Embalaje y aprobación", "Describa la caja de zapatos, la etiqueta de talla y las cantidades previstas. Pida que el presupuesto distinga el coste de la muestra, los posibles costes de utillaje y la versión que deberá aprobar antes de la producción."],
      ],
    },
    "/quality-packing/": {
      title: "Control de calidad y embalaje del calzado",
      photoAlt: "Un par de zapatos terminados en el taller de Beiqiang antes del embalaje",
      intro: "Antes de producir, acuerde qué versión se revisará y cómo se distribuirán los pares entre las cajas de zapatos y los bultos de expedición.",
      sections: [
        ["Comparar con la muestra aprobada", "Compruebe la referencia, el corte, la suela, el color y los acabados frente a la muestra aprobada. Incluya en el pedido las pruebas especiales y las tolerancias acordadas."],
        ["Del par a la lista de empaque", "Detalle los pares por color y talla. Acuerde el emparejado, las etiquetas y las marcas de las cajas. Antes del envío, contraste el número de bultos, sus dimensiones y sus pesos con la lista de empaque."],
      ],
    },
    "/sample-order-process/": {
      title: "Solicitar y aprobar una muestra de calzado",
      intro: "Para una primera prueba, envíe la referencia, el color, la talla, el número de pares y el destino. Indique si quiere el modelo existente o una versión modificada.",
      sections: [
        ["Antes del envío", "Comprobamos la disponibilidad de la combinación elegida, el precio de la muestra, el transporte y el plazo. Si hay cambios, acuerde qué detalles debe mostrar la muestra."],
        ["Después de la prueba", "Indique la talla probada, el ajuste y las correcciones deseadas. Para el pedido de producción, ambas partes confirman por escrito la versión final, las cantidades por color y talla y las condiciones de entrega."],
      ],
    },
  },
};

export const sourcingBrief = {
  de: {
    title: "Ein Schuhmodell nach Vorlage suchen",
    intro: "Beschreiben Sie Ihren Referenzschuh im Feld für Anforderungen. Fügen Sie, falls vorhanden, einen Link hinzu und nennen Sie Zielmarkt, Farben, Größen und geplante Paarzahl.",
    form: "Angaben zum gesuchten Modell",
  },
  fr: {
    title: "Rechercher un modèle à partir de votre référence",
    intro: "Décrivez la chaussure dans le champ de précisions. Ajoutez un lien si vous en avez un, ainsi que le marché visé, les coloris, les pointures et le nombre de paires prévu.",
    form: "Décrire le modèle recherché",
  },
  es: {
    title: "Buscar calzado a partir de su referencia",
    intro: "Describa el calzado en el campo de requisitos. Añada un enlace si lo tiene, el mercado de destino, los colores, las tallas y el número de pares previsto.",
    form: "Describir el modelo que busca",
  },
} as const;

export const termsSummary = {
  de: "So verwendet Beiqiang Produktinformationen, Musterfreigaben und schriftliche Auftragsbestätigungen bei gewerblichen Schuhanfragen.",
  fr: "Consultez les conditions de Beiqiang sur les références du catalogue, la validation des échantillons et la confirmation écrite des commandes professionnelles.",
  es: "Consulte las condiciones de Beiqiang para las referencias del catálogo, la aprobación de muestras y la confirmación escrita de pedidos profesionales.",
} as const;
