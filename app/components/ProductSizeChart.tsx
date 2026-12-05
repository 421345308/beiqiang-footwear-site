import type { Product } from "../data/products";
import { documentedSizes } from "../lib/documented-sizes";
import type { PublicLocale } from "../lib/public-locales";

const labels = {
  en: ["Size guide", "US Men", "US Women", "US Kids", "Approx. foot length (cm)", "General adult reference (EU 35–53). Ask us to confirm this style’s size system and insole length.", "Stand on paper with your heel against a wall. Mark your longest toe.", "Measure both feet in centimetres and use the longer measurement.", "For plush lining or wide feet, try 0.5–1 size up. Confirm insole length before a bulk order."],
  zh: ["尺码换算", "美码男", "美码女", "美码童", "参考脚长（厘米）", "下表为成人欧码 35–53 通用参考。本款尺码制式与鞋垫长度请先询样确认。", "脚跟靠墙站在纸上，标记最长脚趾的位置。", "测量双脚，取较长一只的厘米数。", "加绒款或宽脚建议试大半码至一码，大货下单前请确认鞋垫长度。"],
  de: ["Größentabelle", "US Herren", "US Damen", "US Kinder", "Fußlänge ca. (cm)", "Allgemeine Referenz für Erwachsene (EU 35–53). Bitte Größensystem und Einlegesohlenlänge dieses Modells bestätigen lassen.", "Mit der Ferse an der Wand auf Papier stehen und den längsten Zeh markieren.", "Beide Füße in Zentimetern messen und den längeren Wert verwenden.", "Bei Plüschfutter oder breiten Füßen eine halbe bis ganze Größe größer probieren. Vor der Großbestellung die Einlegesohlenlänge bestätigen."],
  fr: ["Guide des pointures", "US homme", "US femme", "US enfant", "Longueur du pied approx. (cm)", "Repères adultes généraux (EU 35–53). Faites confirmer le système de pointures et la longueur de semelle de ce modèle.", "Posez le pied sur une feuille, talon au mur, et marquez l’orteil le plus long.", "Mesurez les deux pieds en centimètres et retenez la plus grande longueur.", "Pour une doublure épaisse ou un pied large, essayez une demi-pointure à une pointure au-dessus. Confirmez la longueur de la semelle intérieure avant la commande en gros."],
  es: ["Guía de tallas", "US hombre", "US mujer", "US infantil", "Longitud aprox. del pie (cm)", "Referencia general para adultos (EU 35–53). Confirme el sistema de tallas y la longitud de la plantilla del modelo.", "Pise una hoja con el talón contra la pared y marque el dedo más largo.", "Mida ambos pies en centímetros y use la medida mayor.", "Para forros gruesos o pies anchos, pruebe entre media talla y una talla más. Confirme la longitud de la plantilla antes del pedido al por mayor."],
} as const;

// An EU size is a 6⅔ mm Paris point. Adult estimates use a two-point toe
// allowance and round UK barleycorn grading to the nearest half size.
function adultRow(eu: number) {
  const mm = (eu - 2) * 20 / 3;
  const uk = Math.round((mm * 3 / 25.4 - 23) * 2) / 2;
  return [uk + 1, uk + 2, uk, Math.round(mm) / 10];
}

// Approximate children's/youth equivalents, EU 31–40; C and Y distinguish
// the US child and youth scales across the numbering reset.
const kidsRows = [
  ["13C", "12.5", 18.7], ["1Y", "13.5", 19.5], ["1.5Y", "1", 20],
  ["2.5Y", "2", 20.8], ["3Y", "2.5", 21.2], ["4Y", "3.5", 22.1],
  ["4.5–5Y", "4–4.5", 22.7], ["5.5Y", "5", 23.3], ["6–6.5Y", "5.5–6", 24],
  ["7Y", "6.5", 24.6],
] as const;

function sizeGroups(label: string) {
  if (!/^EU\s/i.test(label)) return [];
  const raw = label.replace(/^EU\s*/i, "").trim();
  const sizes = documentedSizes({ size: "EU " + raw });
  if (/^\d+-\d+–\d+-\d+$/.test(raw)) return sizes.filter((_, i) => i % 2 === 0).map(n => [n, n + 1]);
  return sizes.map(n => [n]);
}

export default function ProductSizeChart({ product, locale }: { product: Product; locale: PublicLocale }) {
  const [title, men, women, kids, length, unknown, ...tips] = labels[locale];
  const kidsStyle = /\b(kids?|children)\b/i.test(product.group);
  const groups = sizeGroups(product.size).filter(group => group.length && group.every(n => kidsStyle ? n >= 31 && n <= 40 : n >= 35 && n <= 53));
  const referenceOnly = groups.length === 0;
  const child = kidsStyle && !referenceOnly;
  const displayed = referenceOnly ? Array.from({ length: 19 }, (_, i) => [35 + i]) : groups;
  const format = (value: string | number) => typeof value === "number" ? value.toLocaleString(locale) : value;
  return <details className="product-size-chart">
    <summary>{title}{product.size && <small>{product.size}</small>}</summary>
    {referenceOnly && <p>{unknown}</p>}
    <table>
      <thead><tr>{["EU", ...(child ? [kids] : [men, women]), "UK", length].map(h => <th scope="col" key={h}>{h}</th>)}</tr></thead>
      <tbody>{displayed.map(group => {
        const rows = group.map(n => kidsStyle ? kidsRows[n - 31] : adultRow(n));
        return <tr key={group[0]}><th scope="row">{group.join("–")}</th>{rows[0].map((_, i) => <td key={i}>{rows.map(row => format(row[i])).join("–")}</td>)}</tr>;
      })}</tbody>
    </table>
    <ol>{tips.map(tip => <li key={tip}>{tip}</li>)}</ol>
  </details>;
}
