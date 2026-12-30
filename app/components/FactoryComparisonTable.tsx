import Link from "next/link";
import { localizedPath, type PublicLocale } from "../lib/public-locales";

type ComparisonRow = {
  metric: string;
  traditional: string;
  trading: string;
  beiqiang: string;
};

type ComparisonCopy = {
  eyebrow: string;
  heading: string;
  lead: string;
  colMetric: string;
  colTraditional: string;
  colTrading: string;
  colBeiqiang: string;
  colBeiqiangBadge: string;
  rows: readonly ComparisonRow[];
  footNote: string;
  calcCta: string;
  quoteCta: string;
};

const COPY: Record<PublicLocale, ComparisonCopy> = {
  en: {
    eyebrow: "FACTORY COMPARISON · QUANZHOU FAST-OEM",
    heading: "Why Growing Brands Switch to Beiqiang.",
    lead: "Traditional export plants lock out new lines behind 3,000-pair minimums and costly sole molds, while 1688 agents cannot control sizing or glue QC. Beiqiang bridges the gap directly from our Quanzhou floor.",
    colMetric: "Sourcing Factor",
    colTraditional: "Traditional 3,000-Pair OEM Factory",
    colTrading: "Trading Company / 1688 Agent",
    colBeiqiang: "Beiqiang Quanzhou Fast-OEM",
    colBeiqiangBadge: "Direct Factory",
    rows: [
      {
        metric: "Custom Logo MOQ",
        traditional: "1,000–3,000 prs",
        trading: "Uncertain / mixed stock",
        beiqiang: "50–100 prs / style",
      },
      {
        metric: "Outsole Mold Cost",
        traditional: "$3,000–$8,000",
        trading: "No mold control",
        beiqiang: "$0 Open-Mold EVA",
      },
      {
        metric: "2-Pair Rapid Sample",
        traditional: "Rarely supported",
        trading: "Retail markup & slow",
        beiqiang: "1–5d Dispatch",
      },
      {
        metric: "Custom Colorway",
        traditional: "1,000+ prs / color",
        trading: "Not supported",
        beiqiang: "300 prs / color ($0 sole mold)",
      },
      {
        metric: "FBA Freight Packing",
        traditional: "Boxed only / high CBM",
        trading: "Inconsistent cartons",
        beiqiang: "25-Pair 17kg OPP (~50% less CBM)",
      },
      {
        metric: "Direct Factory QC & Sizing",
        traditional: "Strict but rigid",
        trading: "No line visibility",
        beiqiang: "Quanzhou Own Lines + Measured CM Insole",
      },
    ],
    footNote:
      "Est. 2015 in Quanzhou · 3,000+ m² own production floor + flexible local cluster collaboration. Direct delivery to your designated China forwarder warehouse or international freight quoted by destination.",
    calcCta: "Open Landed Cost & FBA Carton Calculator",
    quoteCta: "Request 24h FOB Quote",
  },
  zh: {
    eyebrow: "源头工厂对比 · 泉州快反贴牌",
    heading: "为什么成长型品牌与跨境卖家转向贝强。",
    lead: "传统大厂动辄 3,000 双起订和高额底模费，1688 代理又难控尺码与胶水品控。贝强立足泉州 3,000+ ㎡ 自有产线与产业带弹性协作，把 2 双测款到 50–100 双贴牌跑通。",
    colMetric: "采购维度",
    colTraditional: "传统 3,000 双大厂 OEM",
    colTrading: "贸易公司 / 1688 拿货代理",
    colBeiqiang: "贝强 · 泉州源头快反",
    colBeiqiangBadge: "源头直供",
    rows: [
      {
        metric: "加 Logo 起订量",
        traditional: "1,000–3,000 双",
        trading: "货源不稳 / 混批难控",
        beiqiang: "50–100 双 / 款",
      },
      {
        metric: "鞋底开模费",
        traditional: "$3,000–$8,000",
        trading: "无模具控制权",
        beiqiang: "$0 成熟公模 EVA 底",
      },
      {
        metric: "2 双快速拿样",
        traditional: "极少接小单试样",
        trading: "零售加价、调货慢",
        beiqiang: "1–5 天从泉州发出",
      },
      {
        metric: "现款定制配色",
        traditional: "1,000+ 双 / 色",
        trading: "不支持定制换色",
        beiqiang: "300 双 / 色（免底模费）",
      },
      {
        metric: "FBA 头程装箱",
        traditional: "仅盒装 / 泡重高",
        trading: "外箱尺寸不统一",
        beiqiang: "25 双 17kg 胶袋装（泡重省近一半）",
      },
      {
        metric: "工厂直检与尺码",
        traditional: "标准严但缺乏弹性",
        trading: "看不到产线与质检",
        beiqiang: "泉州自有产线 + 实测 CM 内长把控",
      },
    ],
    footNote:
      "2015 年建厂于福建泉州，3,000+ ㎡ 自有厂区 + 产业带弹性协作。支持送中国境内任意指定货代仓，或按买家目的地与数量核实国际货运方案。",
    calcCta: "打开到岸成本与 FBA 装箱计算器",
    quoteCta: "获取 24h FOB 报价",
  },
  de: {
    eyebrow: "WERKSVERGLEICH · QUANZHOU FAST-OEM",
    heading: "Warum wachsende Marken zu Beiqiang wechseln.",
    lead: "Klassische Großwerke verlangen 3.000 Paar Mindestmenge und teure Sohlenformen; Handelsagenten fehlen Einblick in Produktion und Passform. Beiqiang fertigt flexibel direkt ab Quanzhou.",
    colMetric: "Kriterium",
    colTraditional: "Klassisches 3.000-Paar-OEM-Werk",
    colTrading: "Handelsfirma / 1688-Agent",
    colBeiqiang: "Beiqiang Quanzhou Fast-OEM",
    colBeiqiangBadge: "Direkt ab Werk",
    rows: [
      { metric: "Logo-MOQ", traditional: "1.000–3.000 Paar", trading: "Unklar / Mischware", beiqiang: "50–100 Paar / Modell" },
      { metric: "Sohlenform-Kosten", traditional: "$3.000–$8.000", trading: "Keine Werkzeugkontrolle", beiqiang: "$0 offene EVA-Form" },
      { metric: "2-Paar-Muster", traditional: "Kaum möglich", trading: "Aufschlag & langsam", beiqiang: "1–5 Tage Versand" },
      { metric: "Eigene Farbe", traditional: "1.000+ Paar / Farbe", trading: "Nicht unterstützt", beiqiang: "300 Paar / Farbe" },
      { metric: "FBA-Exportkarton", traditional: "Nur Box / hohes CBM", trading: "Uneinheitlich", beiqiang: "25 Paar 17 kg OPP (~50 % weniger CBM)" },
      { metric: "QC & Passform", traditional: "Streng, aber starr", trading: "Keine Werkssicht", beiqiang: "Eigene Linien + gemessene cm-Einlage" },
    ],
    footNote:
      "Seit 2015 in Quanzhou (3.000+ m²). Lieferung direkt an Ihr benanntes Speditionslager in China oder Frachtangebot je Zielort und Menge.",
    calcCta: "FOB- & FBA-Kartonrechner öffnen",
    quoteCta: "24h-FOB-Angebot anfordern",
  },
  fr: {
    eyebrow: "COMPARAISON USINE · QUANZHOU FAST-OEM",
    heading: "Pourquoi les marques en croissance choisissent Beiqiang.",
    lead: "Les grandes usines imposent 3 000 paires et des moules coûteux ; les agents 1688 ne maîtrisent ni le montage ni le chaussant. Beiqiang produit en direct à Quanzhou dès 50–100 paires.",
    colMetric: "Critère d’achat",
    colTraditional: "Usine OEM classique (3 000 paires)",
    colTrading: "Société de négoce / Agent 1688",
    colBeiqiang: "Beiqiang Quanzhou Fast-OEM",
    colBeiqiangBadge: "Direct usine",
    rows: [
      { metric: "MOQ Logo OEM", traditional: "1 000–3 000 paires", trading: "Incertain", beiqiang: "50–100 paires / modèle" },
      { metric: "Frais de moule semelle", traditional: "3 000–8 000 $", trading: "Aucun contrôle", beiqiang: "0 $ semelle EVA ouverte" },
      { metric: "Échantillon 2 paires", traditional: "Rarement accepté", trading: "Marge détail", beiqiang: "Expédition 1–5 j" },
      { metric: "Coloris sur mesure", traditional: "1 000+ paires / coloris", trading: "Non proposé", beiqiang: "300 paires / coloris" },
      { metric: "Colisage FBA", traditional: "Boîtes uniquement", trading: "Cartons variables", beiqiang: "25 paires 17 kg OPP (~50 % CBM en moins)" },
      { metric: "Contrôle & pointures", traditional: "Rigide", trading: "Sans visibilité atelier", beiqiang: "Lignes Quanzhou + semelle mesurée en cm" },
    ],
    footNote:
      "Usine à Quanzhou depuis 2015 (3 000+ m²). Livraison à l’entrepôt de votre transitaire en Chine ou devis fret selon destination.",
    calcCta: "Ouvrir le calculateur FOB & FBA",
    quoteCta: "Demander un devis sous 24h",
  },
  es: {
    eyebrow: "COMPARATIVA DE FÁBRICA · QUANZHOU FAST-OEM",
    heading: "Por qué las marcas en crecimiento cambian a Beiqiang.",
    lead: "Las fábricas tradicionales exigen 3.000 pares y moldes costosos; los agentes 1688 no controlan hormas ni pegado. Beiqiang produce directo en Quanzhou desde 50–100 pares.",
    colMetric: "Factor clave",
    colTraditional: "Fábrica OEM tradicional (3.000 pares)",
    colTrading: "Comercializadora / Agente 1688",
    colBeiqiang: "Beiqiang Quanzhou Fast-OEM",
    colBeiqiangBadge: "Directo de fábrica",
    rows: [
      { metric: "MOQ con logotipo", traditional: "1.000–3.000 pares", trading: "Incierto", beiqiang: "50–100 pares / modelo" },
      { metric: "Coste de molde suela", traditional: "$3.000–$8.000", trading: "Sin control", beiqiang: "$0 suela EVA abierta" },
      { metric: "Muestra de 2 pares", traditional: "Casi nunca", trading: "Sobreprecio", beiqiang: "Envío en 1–5 días" },
      { metric: "Color personalizado", traditional: "1.000+ pares / color", trading: "No disponible", beiqiang: "300 pares / color" },
      { metric: "Embalaje FBA", traditional: "Solo caja / alto CBM", trading: "Inconsistente", beiqiang: "25 pares 17 kg OPP (~50 % menos CBM)" },
      { metric: "QC y tallaje directo", traditional: "Rígido", trading: "Sin visibilidad", beiqiang: "Líneas propias + plantilla medida en cm" },
    ],
    footNote:
      "Desde 2015 en Quanzhou (3.000+ m²). Entrega en el almacén de su transitario en China o flete internacional según destino.",
    calcCta: "Abrir calculadora FOB y cajas FBA",
    quoteCta: "Solicitar presupuesto en 24h",
  },
};

export default function FactoryComparisonTable({
  locale = "en",
}: {
  locale?: PublicLocale;
}) {
  const c = COPY[locale];
  const calcHref = `${localizedPath("/solutions/amazon-fba-shopify-shoe-supplier", locale)}#landed-cost-calculator`;
  const quoteHref = localizedPath("/request-quote", locale);

  return (
    <section className="factory-compare" aria-labelledby="factory-compare-title">
      <div className="factory-compare-head">
        <div>
          <p className="eyebrow">{c.eyebrow}</p>
          <h2 id="factory-compare-title">{c.heading}</h2>
        </div>
        <p>{c.lead}</p>
      </div>

      <div className="factory-compare-scroll" role="region" aria-label={c.heading} tabIndex={0}>
        <table className="factory-compare-table">
          <thead>
            <tr>
              <th scope="col">{c.colMetric}</th>
              <th scope="col">{c.colTraditional}</th>
              <th scope="col">{c.colTrading}</th>
              <th scope="col" className="is-beiqiang">
                <span className="compare-bq-badge">{c.colBeiqiangBadge}</span>
                <span>{c.colBeiqiang}</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {c.rows.map(row => (
              <tr key={row.metric}>
                <th scope="row">{row.metric}</th>
                <td>{row.traditional}</td>
                <td>{row.trading}</td>
                <td className="is-beiqiang">
                  <span className="compare-check" aria-hidden="true">✓</span>
                  <strong>{row.beiqiang}</strong>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="factory-compare-foot">
        <p>{c.footNote}</p>
        <div className="factory-compare-actions">
          <Link className="button btn-primary" href={calcHref}>
            {c.calcCta} →
          </Link>
          <Link className="studio-text-link" href={quoteHref}>
            {c.quoteCta} ↗
          </Link>
        </div>
      </div>
    </section>
  );
}
