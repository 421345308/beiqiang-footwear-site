import type { Product } from "./products";
import { europeLocales, type EuropeLocale, t } from "./europe-copy.ts";
import { documentedSizes } from "../lib/documented-sizes.ts";
// Translations never add material, fit, stock or performance claims.
export const names: Record<string, readonly [string, string, string]> = {
  "Wide Toe Box Knit Slip-On Walking Shoes": [
    "Strick-Slipper mit breitem Zehenbereich",
    "Chaussures en maille à enfiler, avant-pied large",
    "Calzado de punto sin cordones y puntera amplia",
  ],
  "Extra Wide Toe Box Knit Slip-On Walking Shoes": [
    "Strick-Slipper mit besonders breitem Zehenbereich",
    "Chaussures en maille à enfiler, avant-pied extra-large",
    "Calzado de punto sin cordones y puntera extraamplia",
  ],
  "Summer Stretch-Fabric Lace-Up Casual Shoes": [
    "Sommerliche Schnürschuhe aus Stretchtextil",
    "Chaussures d’été à lacets en textile extensible",
    "Calzado de verano con cordones y tejido elástico",
  ],
  "Lightweight Knit Slip-On Casual Shoes": [
    "Leichte Strick-Slipper",
    "Chaussures légères en maille à enfiler",
    "Calzado ligero de punto sin cordones",
  ],
  "Summer Hollow-Knit Lace-Up Walking Shoes": [
    "Sommerliche Schnürschuhe aus Lochstrick",
    "Chaussures d’été à lacets en maille ajourée",
    "Calzado de verano con cordones y punto calado",
  ],
  "Autumn Winter Chunky Knit Lace-Up Shoes": [
    "Herbst-/Winter-Strickschnürschuhe mit markanter Sohle",
    "Chaussures automne-hiver en maille à lacets, semelle épaisse",
    "Calzado de punto otoño-invierno con cordones y suela gruesa",
  ],
  "Breathable Textile Slip-On Walking Shoes": [
    "Atmungsaktive Textil-Slipper",
    "Chaussures textiles respirantes à enfiler",
    "Calzado textil transpirable sin cordones",
  ],
  "Mesh Thick-Sole Athletic Sneakers": [
    "Sportliche Meshschuhe mit dicker Sohle",
    "Chaussures sportives en mesh à semelle épaisse",
    "Calzado deportivo de malla con suela gruesa",
  ],
  "Breathable Knit Lace-Up Sneakers": [
    "Atmungsaktive Sneaker aus Stretchstrick",
    "Baskets respirantes à lacets en maille extensible",
    "Zapatillas transpirables con cordones y punto elástico",
  ],
  "Stretch Fabric Toe-Cap Lace-Up Walking Shoes": [
    "Stretchtextil-Schnürschuhe mit Zehenkappe",
    "Chaussures à lacets en textile extensible avec embout",
    "Calzado con cordones, tejido elástico y refuerzo en la puntera",
  ],
  "Men's Textile Slip-On Walking Shoes": [
    "Herren-Textil-Slipper",
    "Chaussures textiles à enfiler pour homme",
    "Calzado textil de hombre sin cordones",
  ],
  "Breathable Knit Chunky Lace-Up Walking Shoes": [
    "Atmungsaktive Strickschnürschuhe mit markanter Sohle",
    "Chaussures respirantes en maille à lacets, semelle épaisse",
    "Calzado de punto transpirable con cordones y suela gruesa",
  ],
  "Knit Textile Slip-On Walking Shoes": [
    "Textil-Strickschuhe zum Hineinschlüpfen",
    "Chaussures en maille textile à enfiler",
    "Calzado de punto textil sin cordones",
  ],
  "Stretch Textile Slip-On Walking Shoes": [
    "Slipper aus Stretchtextil",
    "Chaussures à enfiler en textile extensible",
    "Calzado sin cordones de tejido elástico",
  ],
  "Autumn Winter Textile Lace-Up Walking Shoes": [
    "Herbst-/Winter-Textilschnürschuhe",
    "Chaussures textiles automne-hiver à lacets",
    "Calzado textil otoño-invierno con cordones",
  ],
  "Kids Knit Slip-On Walking Shoes": [
    "Kinder-Strickschuhe zum Hineinschlüpfen",
    "Chaussures enfant en maille à enfiler",
    "Calzado infantil de punto sin cordones",
  ],
  "Quilted Textile Lace-Up Walking Shoes": [
    "Schnürschuhe aus gestepptem Textil",
    "Chaussures à lacets en textile matelassé",
    "Calzado con cordones y tejido acolchado",
  ],
  "Knit Textile Lace-Up Walking Shoes": [
    "Textil-Strickschnürschuhe",
    "Chaussures à lacets en maille textile",
    "Calzado con cordones de punto textil",
  ],
  "Honeycomb-Knit Lace-Up Casual Walking Shoes": [
    "Schnürschuhe mit Wabenstrick",
    "Chaussures à lacets en maille alvéolée",
    "Calzado con cordones y punto de nido de abeja",
  ],
  "Striped Knit Slip-On Walking Shoes": [
    "Gestreifte Strick-Slipper",
    "Chaussures à enfiler en maille rayée",
    "Calzado de punto a rayas sin cordones",
  ],
  "Knit Textile Low-Cut Slip-On Walking Shoes": [
    "Niedrige Textil-Strickslipper",
    "Chaussures basses à enfiler en maille textile",
    "Calzado bajo de punto textil sin cordones",
  ],
  "Low-Cut Chevron Knit Slip-On Shoes": [
    "Niedrige Strick-Slipper mit Zickzackmuster",
    "Chaussures basses à enfiler en maille à chevrons",
    "Calzado bajo sin cordones de punto en espiga",
  ],
  "Breathable Eyelet Knit Lace-Up Walking Shoes": [
    "Atmungsaktive Lochstrick-Schnürschuhe",
    "Chaussures respirantes à lacets en maille ajourée",
    "Calzado transpirable con cordones y punto calado",
  ],
  "Cream Knit Wave-Sole Lace-Up Walking Shoes": [
    "Cremefarbene Strickschnürschuhe mit Wellensohle",
    "Chaussures crème en maille à lacets, semelle ondulée",
    "Calzado de punto crema con cordones y suela ondulada",
  ],
  "Shell-Toe Knit Slip-On Walking Shoes": [
    "Strick-Slipper mit Muschel-Zehenkappe",
    "Chaussures en maille à enfiler avec embout coquille",
    "Calzado de punto sin cordones con puntera tipo concha",
  ],
  "High-Top Sock Knit Walking Shoes": [
    "Hohe Strick-Sockenschuhe",
    "Chaussures chaussettes montantes en maille",
    "Calzado alto de punto tipo calcetín",
  ],
  "Kids Mesh Lace-Up Walking Shoes": [
    "Kinder-Mesh-Schnürschuhe",
    "Chaussures enfant à lacets en mesh",
    "Calzado infantil de malla con cordones",
  ],
  "Wide Toe Box Knit Lace-Up Walking Shoes": [
    "Strickschnürschuhe mit breitem Zehenbereich",
    "Chaussures à lacets en maille, avant-pied large",
    "Calzado de punto con cordones y puntera amplia",
  ],
  "Platform Clogs with Pivot Heel Strap": [
    "Plateau-Clogs mit schwenkbarem Fersenriemen",
    "Sabots à plateforme et bride arrière pivotante",
    "Zuecos de plataforma con tira de talón giratoria",
  ],
  "Closed-Heel Vented Slip-On Shoes": [
    "Perforierte Slipper mit geschlossener Ferse",
    "Chaussures ajourées à enfiler, talon fermé",
    "Calzado perforado sin cordones y talón cerrado",
  ],
  "Buckle Mules with Suede-Effect Upper": [
    "Schnallen-Mules in Veloursoptik",
    "Mules à boucle avec tige aspect suédé",
    "Mules con hebilla y corte de efecto ante",
  ],
  "Panelled Lace-Up Casual Shoes": [
    "Freizeit-Schnürschuhe mit Einsätzen",
    "Chaussures décontractées à lacets et empiècements",
    "Calzado casual con cordones y paneles",
  ],
  "Mesh-Panel Lace-Up Casual Shoes": [
    "Freizeit-Schnürschuhe mit Mesh-Einsätzen",
    "Chaussures décontractées à lacets et empiècements mesh",
    "Calzado casual con cordones y paneles de malla",
  ],
  "Wide Toe Box Mesh Lace-Up Casual Shoes": [
    "Mesh-Schnürschuhe mit breitem Zehenbereich",
    "Chaussures en mesh à lacets, avant-pied large",
    "Calzado de malla con cordones y puntera amplia",
  ],
  "Mesh Panel Casual Sneakers": [
    "Freizeit-Sneaker mit Mesh-Einsätzen",
    "Baskets à empiècements mesh",
    "Zapatillas casuales con paneles de malla",
  ],
  "Layered Mesh Lace-Up Sneakers": [
    "Mesh-Schnürsneaker mit Lagenbesatz",
    "Baskets à lacets en mesh avec superpositions",
    "Zapatillas de malla con cordones y capas superpuestas",
  ],
  "Chunky Sole Derby Shoes": [
    "Derbys mit markanter Sohle",
    "Derbies à semelle épaisse",
    "Zapatos Derby de suela gruesa",
  ],
  "Panelled Lace-Up Casual Sneakers": [
    "Freizeit-Schnürsneaker mit Einsätzen",
    "Baskets décontractées à lacets et empiècements",
    "Zapatillas casuales con cordones y paneles",
  ],
  "Platform High-Top Lace-Up Shoes": [
    "Hohe Plateau-Schnürschuhe",
    "Chaussures montantes à lacets et plateforme",
    "Calzado alto con cordones y plataforma",
  ],
  "Panelled Low-Top Casual Sneakers": [
    "Niedrige Freizeit-Sneaker mit Einsätzen",
    "Baskets basses à empiècements",
    "Zapatillas bajas casuales con paneles",
  ],
  "Colour-Block Low-Top Sneakers": [
    "Niedrige Sneaker in Blockfarben",
    "Baskets basses à blocs de couleurs",
    "Zapatillas bajas con bloques de color",
  ],
  "Layered Upper Casual Shoes": [
    "Freizeitschuhe mit mehrlagigem Obermaterial",
    "Chaussures décontractées à tige superposée",
    "Calzado casual con corte de capas superpuestas",
  ],
  "Low-Top Cupsole Casual Sneakers": [
    "Niedrige Freizeit-Sneaker mit Schalensohle",
    "Baskets basses à semelle cuvette",
    "Zapatillas bajas casuales con suela tipo cupsole",
  ],
  "Side-Zip Low-Top Casual Shoes": [
    "Niedrige Freizeitschuhe mit seitlichem Reißverschluss",
    "Chaussures basses avec fermeture latérale zippée",
    "Calzado bajo casual con cremallera lateral",
  ],
  "Knit Slip-On Casual Shoes": [
    "Strick-Slipper für den Alltag",
    "Chaussures décontractées en maille à enfiler",
    "Calzado casual de punto sin cordones",
  ],
  "Wide-Strap Slide Sandals": [
    "Pantoletten mit breitem Riemen",
    "Claquettes à bride large",
    "Sandalias tipo pala de tira ancha",
  ],
  "Panelled Lace-Up Ankle Boots": [
    "Schnürstiefeletten mit Einsätzen",
    "Bottines à lacets et empiècements",
    "Botines con cordones y paneles",
  ],
  "Metal-Trim Slip-On Loafers": [
    "Loafer mit Metalldekor",
    "Mocassins à détail métallique",
    "Mocasines con adorno metálico",
  ],
  "Closed-Heel Moulded Slip-On Shoes": [
    "Geformte Slipper mit geschlossener Ferse",
    "Chaussures moulées à enfiler, talon fermé",
    "Calzado moldeado sin cordones y talón cerrado",
  ],
  "Textile Low-Top Lace-Up Sneakers": [
    "Niedrige Textil-Schnürsneaker",
    "Baskets basses textiles à lacets",
    "Zapatillas bajas textiles con cordones",
  ],
  "Contrast-Panel Low-Top Sneakers": [
    "Niedrige Sneaker mit Kontrasteinsätzen",
    "Baskets basses à empiècements contrastés",
    "Zapatillas bajas con paneles de contraste",
  ],
  "Mesh Lace-Up Casual Sneakers": [
    "Freizeit-Schnürsneaker aus Mesh",
    "Baskets décontractées à lacets en mesh",
    "Zapatillas casuales de malla con cordones",
  ],
  "Black Plain-Toe Derby Shoes": [
    "Schwarze Derbys mit glatter Vorderkappe",
    "Derbies noirs à bout uni",
    "Zapatos Derby negros de puntera lisa",
  ],
  "Vented Clogs with Pivot Heel Strap": [
    "Perforierte Clogs mit schwenkbarem Fersenriemen",
    "Sabots ajourés à bride arrière pivotante",
    "Zuecos perforados con tira de talón giratoria",
  ],
  "Textured Sole Knit Slip-On Shoes": [
    "Strick-Slipper mit strukturierter Sohle",
    "Chaussures en maille à enfiler, semelle texturée",
    "Calzado de punto sin cordones y suela texturizada",
  ],
  "Low-Cut Knit Slip-On Shoes": [
    "Niedrige Strick-Slipper",
    "Chaussures basses en maille à enfiler",
    "Calzado bajo de punto sin cordones",
  ],
  "Ankle-Collar Knit Sock Shoes": [
    "Knöchelhohe Strick-Sockenschuhe",
    "Chaussures chaussettes en maille à col montant",
    "Calzado de punto tipo calcetín al tobillo",
  ],
  "Chunky Sole Lace-Up Casual Shoes": [
    "Freizeit-Schnürschuhe mit markanter Sohle",
    "Chaussures décontractées à lacets, semelle épaisse",
    "Calzado casual con cordones y suela gruesa",
  ],
  "Side-Zip Ankle Boots": [
    "Stiefeletten mit seitlichem Reißverschluss",
    "Bottines à fermeture latérale zippée",
    "Botines con cremallera lateral",
  ],
  "Knit Slip-On Shoes with Open Sole Sidewalls": [
    "Strick-Slipper mit seitlich offener Sohlenstruktur",
    "Chaussures en maille à enfiler, flancs de semelle ajourés",
    "Calzado de punto sin cordones y laterales de suela abiertos",
  ],
  "Lined High-Top Lace-Up Shoes": [
    "Gefütterte hohe Schnürschuhe",
    "Chaussures montantes à lacets avec doublure",
    "Calzado alto con cordones y forro",
  ],
  "Textile Short-Lace Casual Shoes": [
    "Textil-Freizeitschuhe mit kurzer Schnürung",
    "Chaussures textiles décontractées à laçage court",
    "Calzado casual textil de lazada corta",
  ],
  "Outdoor-Style Lace-Up Casual Shoes": [
    "Freizeit-Schnürschuhe im Outdoor-Stil",
    "Chaussures décontractées à lacets, style plein air",
    "Calzado casual con cordones de estilo outdoor",
  ],
  "Colour-Block Mesh Lace-Up Shoes": [
    "Mesh-Schnürschuhe in Blockfarben",
    "Chaussures en mesh à lacets et blocs de couleurs",
    "Calzado de malla con cordones y bloques de color",
  ],
  "High-Cuff Knit Sock Shoes": [
    "Strick-Sockenschuhe mit hohem Schaft",
    "Chaussures chaussettes en maille à tige haute",
    "Calzado de punto tipo calcetín de caña alta",
  ],
  "Camouflage-Panel Textile Casual Shoes": [
    "Textil-Freizeitschuhe mit Camouflage-Einsätzen",
    "Chaussures textiles à empiècements camouflage",
    "Calzado casual textil con paneles de camuflaje",
  ],
};
export const facts: Record<string, readonly [string, string, string]> = {
  "MD and rubber sole": ["MD- und Gummisohle", "Semelle en MD et caoutchouc", "Suela de MD y caucho"],
  "Mesh or microfiber": ["Mesh oder Mikrofaser", "Mesh ou microfibre", "Malla o microfibra"],
  "Microfiber": ["Mikrofaser", "Microfibre", "Microfibra"],
  "Microfiber leather": ["Mikrofaserleder", "Cuir microfibre", "Cuero de microfibra"],
  "Synthetic leather and mesh": ["Kunstleder und Mesh", "Cuir synthétique et mesh", "Cuero sintético y malla"],
  "PU": ["PU", "PU", "PU"],
  "Thong strap": ["Zehentrenner-Riemen", "Bride entre-doigts", "Tira de dedo"],
  "Rivet detail": ["Nietendetail", "Détail de rivets", "Detalle de remaches"],
  "Buckle detail": ["Schnallendetail", "Détail de boucle", "Detalle de hebilla"],
  "Stitched sole detail": ["Sichtbare Sohlennaht", "Couture de semelle visible", "Costura visible en la suela"],
  "Low-cut shape": ["Niedrige Form", "Forme basse", "Corte bajo"],
  "Double-strap construction": ["Zwei Riemen", "Double bride", "Doble tira"],
  "Hook-and-loop fastening": ["Klettverschluss", "Fermeture auto-agrippante", "Cierre de gancho y bucle"],
  "Toggle cord": ["Kordelstopper", "Cordon avec stoppeur", "Cordón con tope"],
  "Perforated upper": ["Perforiertes Obermaterial", "Tige perforée", "Empeine perforado"],
  "Decorative cord": ["Dekorative Kordel", "Cordon décoratif", "Cordón decorativo"],
  "Mesh upper": ["Mesh-Obermaterial", "Tige en mesh", "Empeine de malla"],
  "Lace-up fastening": ["Schnürung", "Fermeture à lacets", "Cierre de cordones"],
  "Wide toe box": ["Breiter Zehenbereich", "Bout large", "Puntera amplia"],
  "Cutout side panels": ["Seitliche Aussparungen", "Côtés ajourés", "Aberturas laterales"],
  "Panelled sides": ["Seitliche Einsätze", "Empiècements latéraux", "Paneles laterales"],
  "Backless slip-on design": ["Offene Ferse zum Hineinschlüpfen", "Talon ouvert à enfiler", "Talón descubierto para calzar"],
  "Buckle strap": ["Schnallenriemen", "Bride à boucle", "Tira de hebilla"],
  "Closed toe": ["Geschlossene Spitze", "Bout fermé", "Puntera cerrada"],
  "Side zipper": ["Seitlicher Reißverschluss", "Zip latéral", "Cremallera lateral"],
  "Layered panels": ["Mehrlagige Einsätze", "Empiècements superposés", "Paneles superpuestos"],
  "Stitched toe": ["Genähte Vorderkappe", "Dessus cousu", "Pala cosida"],
  "PU outsole": ["PU-Außensohle", "Semelle extérieure PU", "Suela exterior de PU"],
  "Jacquard fabric": ["Jacquard-Textil", "Tissu jacquard", "Tejido jacquard"],
  "Jacquard fabric upper": ["Jacquard-Textil-Obermaterial", "Tige en tissu jacquard", "Empeine de tejido jacquard"],
  "Rubber-plastic outsole": ["Gummi-Kunststoff-Außensohle", "Semelle extérieure caoutchouc-plastique", "Suela exterior de caucho-plástico"],
  "MD midsole": ["MD-Zwischensohle", "Intercalaire MD", "Entresuela MD"],
  "EVA midsole": ["EVA-Zwischensohle", "Intercalaire EVA", "Entresuela de EVA"],
  "Cow suede": ["Rindsveloursleder", "Cuir velours bovin", "Ante bovino"],
  "Cow suede upper": ["Obermaterial aus Rindsveloursleder", "Tige en cuir velours bovin", "Empeine de ante bovino"],
  "Perforated side panels": ["Perforierte Seitenpartien", "Empiècements latéraux perforés", "Paneles laterales perforados"],
  "High-top knitted textile upper": ["Hohes Stricktextil", "Maille montante", "Tejido de punto alto"],
  "Synthetic leather": ["Kunstleder", "Cuir synthétique", "Cuero sintético"],
  "Rubber sole": ["Gummisohle", "Semelle en caoutchouc", "Suela de caucho"],
  "Jacquard mesh": ["Jacquard-Mesh", "Mesh jacquard", "Malla jacquard"],
  "MD + TPR sole": ["MD-TPR-Sohle", "Semelle MD + TPR", "Suela MD + TPR"],
  "Plain toe": ["Schlichte Vorderkappe", "Bout uni", "Puntera lisa"],
  "Colour-matched sole": ["Farblich abgestimmte Sohle", "Semelle assortie", "Suela a juego"],
  "Stitched side panels and heel loop": ["Genähte Seitenpartien und Fersenschlaufe", "Empiècements cousus et tirette arrière", "Paneles cosidos y tirador trasero"],
  "Jacquard mesh upper": ["Jacquard-Mesh-Obermaterial", "Tige en mesh jacquard", "Empeine de malla jacquard"],
  "Wide toe box; sample fit should be checked": ["Breiter Zehenbereich; Passform am Muster prüfen", "Avant-pied large ; vérifier le chaussant sur échantillon", "Puntera amplia; comprobar el ajuste con una muestra"],
  "Mesh-panel upper": ["Obermaterial mit Mesh-Einsätzen", "Tige à empiècements mesh", "Empeine con paneles de malla"],
  "Suede-effect upper": ["Obermaterial in Veloursoptik", "Tige aspect suédé", "Empeine de efecto ante"],
  "Panelled upper": ["Obermaterial mit Einsätzen", "Tige à empiècements", "Empeine con paneles"],
  "Mesh panels and overlays": ["Mesh-Einsätze und Besätze", "Empiècements mesh et renforts", "Paneles de malla y superposiciones"],
  "Mesh upper with overlays": ["Mesh-Obermaterial mit Besätzen", "Tige en mesh avec renforts", "Empeine de malla con superposiciones"],
  "Lace-up low-top construction": ["Niedrige Schnürung", "Modèle bas à lacets", "Modelo bajo con cordones"],
  "Contrast collar on the photographed styles": ["Kontrastierender Schaftrand bei den abgebildeten Modellen", "Col contrasté sur les modèles photographiés", "Cuello en contraste en los modelos fotografiados"],
  "Slip-On": ["Zum Hineinschlüpfen", "À enfiler", "De calce directo"],
  "Lace-Up": ["Schnürung", "À lacets", "Con cordones"],
  "Zip-Up": ["Reißverschluss", "Fermeture zippée", "Cremallera"],
  "Dial": ["Drehverschluss", "Fermeture à molette", "Cierre de dial"],
  "Hook & Loop": ["Klettverschluss", "Fermeture auto-agrippante", "Cierre de gancho y bucle"],
  "Toggle": ["Kordelstopper", "Cordon avec stoppeur", "Cordón con tope"],
  "PU upper": ["PU-Obermaterial", "Tige en PU", "Empeine de PU"],
  "Dial closure": ["Drehverschluss", "Fermeture à molette", "Cierre de dial"],
  "Synthetic leather upper": ["Obermaterial aus Kunstleder", "Tige en cuir synthétique", "Corte de piel sintética"],
  "Rubber outsole": ["Gummi-Außensohle", "Semelle extérieure en caoutchouc", "Suela exterior de caucho"],
  "TPR outsole": ["TPR-Außensohle", "Semelle extérieure en TPR", "Suela exterior de TPR"],
  "MD sole": ["MD-Sohle", "Semelle MD", "Suela MD"],
  "Standard or fleece lining by colour": ["Standard- oder Fleecefutter je nach Farbe", "Doublure standard ou fourrée selon la couleur", "Forro estándar o afelpado según el color"],
  "Microfiber upper": ["Obermaterial aus Mikrofaser", "Tige en microfibre", "Corte de microfibra"],
  "Knitted textile upper": [
    "Obermaterial aus Stricktextil",
    "Tige en maille textile",
    "Corte de punto textil",
  ],
  "Stretch fabric upper": [
    "Obermaterial aus Stretchtextil",
    "Tige en textile extensible",
    "Corte de tejido elástico",
  ],
  "Knitted stretch-fabric upper": [
    "Obermaterial aus Stretchstrick",
    "Tige en maille extensible",
    "Corte de punto elástico",
  ],
  "Hollow-knit stretch-fabric upper": [
    "Obermaterial aus elastischem Lochstrick",
    "Tige en maille extensible ajourée",
    "Corte de punto elástico calado",
  ],
  "Mesh textile upper": [
    "Obermaterial aus Meshtextil",
    "Tige en textile mesh",
    "Corte de tejido de malla",
  ],
  "Textile upper": ["Textil-Obermaterial", "Tige textile", "Corte textil"],
  "Knit textile upper": [
    "Obermaterial aus Stricktextil",
    "Tige en maille textile",
    "Corte de punto textil",
  ],
  "Stretch textile upper": [
    "Obermaterial aus Stretchtextil",
    "Tige en textile extensible",
    "Corte de tejido elástico",
  ],
  "Quilted textile upper": [
    "Gestepptes Textil-Obermaterial",
    "Tige en textile matelassé",
    "Corte textil acolchado",
  ],
  "Breathable knitted upper": [
    "Atmungsaktives Strick-Obermaterial",
    "Tige en maille respirante",
    "Corte de punto transpirable",
  ],
  "Hollow knitted textile upper": [
    "Obermaterial aus Lochstrick",
    "Tige en maille ajourée",
    "Corte de punto calado",
  ],
  "Striped knitted upper": [
    "Gestreiftes Strick-Obermaterial",
    "Tige en maille rayée",
    "Corte de punto a rayas",
  ],
  "Low-cut knitted upper": [
    "Niedriges Strick-Obermaterial",
    "Tige basse en maille",
    "Corte bajo de punto",
  ],
  "High-top knit textile upper": [
    "Hohes Strick-Obermaterial",
    "Tige montante en maille textile",
    "Corte alto de punto textil",
  ],
  "Breathable mesh upper": [
    "Atmungsaktives Mesh-Obermaterial",
    "Tige en mesh respirant",
    "Corte de malla transpirable",
  ],
  "Stretch knitted textile upper": [
    "Elastisches Stricktextil-Obermaterial",
    "Tige en maille textile extensible",
    "Corte de punto textil elástico",
  ],
  "EVA upper": ["EVA-Obermaterial", "Tige en EVA", "Corte de EVA"],
  "Leather and Mesh": ["Leder und Mesh", "Cuir et mesh", "Cuero y malla"],
  Mesh: ["Mesh", "Mesh", "Malla"],
  "Oxford Fabric": ["Oxford-Gewebe", "Textile Oxford", "Tejido Oxford"],
  "Synthetic Leather + Mesh": [
    "Kunstleder und Mesh",
    "Cuir synthétique et mesh",
    "Cuero sintético y malla",
  ],
  "Synthetic Leather": ["Kunstleder", "Cuir synthétique", "Cuero sintético"],
  Textile: ["Textil", "Textile", "Textil"],
  "Split Leather": ["Spaltleder", "Croûte de cuir", "Cuero serraje"],
  Knit: ["Stricktextil", "Maille", "Punto"],
  Rubber: ["Gummi", "Caoutchouc", "Caucho"],
  "EVA sole": ["EVA-Sohle", "Semelle EVA", "Suela de EVA"],
  "Slip-on construction": ["Slip-on-Form", "Forme à enfiler", "Diseño sin cordones"],
  "No-tie elastic-lace detail": ["Elastische Schnürung ohne Binden", "Lacets élastiques sans nœud", "Cordones elásticos sin anudar"],
  "Lining material for the selected configuration": ["Futtermaterial der gewählten Ausführung", "Doublure de la configuration choisie", "Forro de la configuración elegida"],
  "EVA + PEBA foamed sole structure": [
    "Geschäumte Sohlenstruktur aus EVA und PEBA",
    "Structure de semelle en mousse EVA et PEBA",
    "Estructura de suela espumada de EVA y PEBA",
  ],
};
const colourWords: Record<string, readonly [string, string, string]> = {
  "light caramel brown": ["helles Karamellbraun", "brun caramel clair", "marrón caramelo claro"],
  "heather grey": ["meliertes Grau", "gris chiné", "gris jaspeado"],
  "dark charcoal": ["dunkles Anthrazit", "gris anthracite foncé", "gris carbón oscuro"],
  "deep navy": ["tiefes Marineblau", "bleu marine profond", "azul marino oscuro"],
  "stone grey/olive": ["steingrau/oliv", "gris pierre/olive", "gris piedra/oliva"],
  "caramel gold/blue": ["karamellgold/blau", "or caramel/bleu", "dorado caramelo/azul"],
  "yellow/camel": ["kamelgelb", "jaune camel", "amarillo camello"],
  "dark brown/black": ["dunkelbraun/schwarz", "marron foncé/noir", "marrón oscuro/negro"],
  "taupe/black": ["taupe/schwarz", "taupe/noir", "topo/negro"],
  "cream beige": ["cremebeige", "beige crème", "beige crema"],
  "silver grey": ["silbergrau", "gris argenté", "gris plateado"],
  "dark marled black sole": ["dunkel meliert, schwarze Sohle", "foncé chiné, semelle noire", "oscuro jaspeado, suela negra"],
  "dark marled white sole": ["dunkel meliert, weiße Sohle", "foncé chiné, semelle blanche", "oscuro jaspeado, suela blanca"],
  "white sole": ["weiße Sohle", "semelle blanche", "suela blanca"],
  "all black": ["ganz schwarz", "noir intégral", "negro integral"],
  "all white": ["ganz weiß", "blanc intégral", "blanco integral"],
  "off white": ["gebrochenes Weiß", "blanc cassé", "blanco roto"],
  "wine red": ["weinrot", "bordeaux", "rojo vino"],
  burgundy: ["burgunderrot", "bordeaux", "burdeos"],
  "military green": ["olivgrün", "vert militaire", "verde militar"],
  "olive grey": ["olivgrau", "gris olive", "gris oliva"],
  "army green": ["olivgrün", "vert armée", "verde militar"],
  "mint green": ["mintgrün", "vert menthe", "verde menta"],
  "light blue": ["hellblau", "bleu clair", "azul claro"],
  "light grey": ["hellgrau", "gris clair", "gris claro"],
  "dark grey": ["dunkelgrau", "gris foncé", "gris oscuro"],
  "light pink": ["hellrosa", "rose clair", "rosa claro"],
  "dark brown": ["dunkelbraun", "marron foncé", "marrón oscuro"],
  "zebra stripe": ["Zebrastreifen", "rayures zébrées", "rayas de cebra"],
  black: ["schwarz", "noir", "negro"],
  white: ["weiß", "blanc", "blanco"],
  grey: ["grau", "gris", "gris"],
  pink: ["rosa", "rose", "rosa"],
  blue: ["blau", "bleu", "azul"],
  orange: ["orange", "orange", "naranja"],
  green: ["grün", "vert", "verde"],
  purple: ["violett", "violet", "morado"],
  khaki: ["khaki", "kaki", "caqui"],
  red: ["rot", "rouge", "rojo"],
  beige: ["beige", "beige", "beige"],
  lavender: ["lavendel", "lavande", "lavanda"],
  cream: ["creme", "crème", "crema"],
  stripe: ["gestreift", "rayé", "a rayas"],
  brown: ["braun", "marron", "marrón"],
  yellow: ["gelb", "jaune", "amarillo"],
  apricot: ["apricot", "abricot", "albaricoque"],
  sand: ["sand", "sable", "arena"],
  camel: ["camel", "camel", "camel"],
  ivory: ["elfenbein", "ivoire", "marfil"],
  navy: ["marineblau", "bleu marine", "azul marino"],
  coffee: ["kaffeebraun", "café", "café"],
  silver: ["silber", "argent", "plateado"],
  tan: ["hellbraun", "marron clair", "marrón claro"],
  multicolour: ["mehrfarbig", "multicolore", "multicolor"],
  turquoise: ["türkis", "turquoise", "turquesa"],
};
export function productTitle(p: Product, locale: EuropeLocale) {
  return p.localizedNames?.[locale] || names[p.name]?.[europeLocales.indexOf(locale)] || p.code;
}
export function productSizeNote(note: string, locale: EuropeLocale) {
  if (note === "Size labels by colour: Pink 35–40; all other pictured colours 35–45.") return {
    de: "Größenetiketten: Rosa 35–40, andere abgebildete Farben 35–45.",
    fr: "Étiquettes de taille : rose 35–40, autres coloris illustrés 35–45.",
    es: "Etiquetas de talla: rosa 35–40, otros colores mostrados 35–45.",
  }[locale];
  if (note === "Unconverted size labels; confirm the size system and sample measurements before ordering.") return {
    de: "Größenetiketten; Größensystem und Mustermaße prüfen.",
    fr: "Étiquettes de taille ; confirmer le système et les mesures de l'échantillon.",
    es: "Etiquetas de talla; confirme el sistema y las medidas de la muestra.",
  }[locale];
  if (note === "Supplier size labels; confirm the size system and sample measurements before ordering.") return {
    de: "Lieferantengrößen; Größensystem und Mustermaße prüfen.",
    fr: "Tailles fournisseur ; confirmer le système et les mesures de l'échantillon.",
    es: "Etiquetas del proveedor; confirme el sistema y las medidas de la muestra.",
  }[locale];
  if (note === "EU size labels 47–50 require sample measurement confirmation.") return {"de": "Für die EU-Größen 47–50 bitte die Mustermaße bestätigen.", "fr": "Pour les pointures EU 47–50, confirmer les mesures sur échantillon.", "es": "Para las tallas EU 47–50, confirmar las medidas de la muestra."}[locale];
  if (note.startsWith("Each paired label")) return t(locale, "paired");
  if (note === "Sizes vary by colour: Black EU 36–48; Grey EU 39–48; Burgundy EU 36–41.") return {
    de: "Größen je Farbe: Schwarz EU 36–48; Grau EU 39–48; Bordeaux EU 36–41.",
    fr: "Pointures selon le coloris : noir EU 36–48 ; gris EU 39–48 ; bordeaux EU 36–41.",
    es: "Tallas según el color: negro EU 36–48; gris EU 39–48; burdeos EU 36–41.",
  }[locale];
  return {
    de: "Größensystem und Mustermaße vor der Bestellung prüfen.",
    fr: "Vérifier le système de pointures et les mesures sur échantillon avant commande.",
    es: "Confirmar el sistema de tallas y las medidas de la muestra antes de pedir.",
  }[locale];
}
export function productFact(value: string, locale: EuropeLocale) {
  if (!value) return "";
  return (
    facts[value]?.[europeLocales.indexOf(locale)] ||
    ((documentedSizes({ size: value }).length > 0 || /^(?:EVA|PVC|EU [\d –/-]+|[\d –/-]+)$/.test(value))
      ? value
      : "")
  );
}
export function productColour(value: string, locale: EuropeLocale) {
  const pattern = new RegExp(
    `\\b(?:${Object.keys(colourWords).sort((a, b) => b.length - a.length).join("|")})\\b`,
    "g",
  );
  return value
    .toLowerCase()
    .replace(pattern, (key) => colourWords[key][europeLocales.indexOf(locale)]);
}
