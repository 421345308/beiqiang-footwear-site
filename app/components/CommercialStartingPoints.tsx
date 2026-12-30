import { factoryOrders } from "../data/factory-orders";
import Link from "next/link";

type Props = { locale?: "en" | "zh" };

const content = {
  en: {
    eyebrow: "COMMERCIAL STARTING POINTS",
    title: "Clear MOQs, timelines and export packing from day one.",
    intro: "Start with a 2-pair stock trial or scale directly into low-MOQ private label on our open-mold EVA outsoles—zero new sole tooling fees.",
    items: [
      [
        "Ready-stock trial",
        "2-pair starting point",
        "Mixed colours & sizes ($10.5–$15/pair ref. + freight). Ready-stock samples dispatch in 1–5 days (typically 1–2 days for in-stock styles).",
      ],
      [
        "Typical wholesale range",
        "USD 8–15 / pair",
        "Most wholesale styles fall in this FOB China reference range. Final unit price is confirmed in writing by style, quantity, branding and agreed trade terms.",
      ],
      [
        "Private label & custom OEM",
        "50–100 / 300 pairs MOQ",
        "Custom logo (insole print, heat transfer or woven label) from 50–100 pairs/style (5–7d sample, 12–18d bulk) and neutral box labeling from 50 pairs (no plate fee). Custom printed boxes from 300–500 pcs; custom colourways from 300 pairs/colour on open-mold EVA outsoles.",
      ],
      [
        "Export packing & delivery",
        "25-pair polybag · China forwarder",
        "Space-saving OPP polybag cartons: 25 pairs/ctn (69 × 59 × 33.5 cm, ~17 kg, 0.1364 CBM — under Amazon's 50 lb / 22 kg guideline) or 12 pairs/ctn boxed. Direct delivery to your designated China freight forwarder warehouse, or air/sea freight quoted by destination and volume.",
      ],
    ],
    boundary: "Share your styles, colour and size mix, quantity and destination—we reply within 24 hours with a written FOB quote, sampling schedule and packing plan.",
    cta: "Request a quote within 24h →",
    href: "/request-quote/",
  },
  zh: {
    eyebrow: "批发与贴牌合作标准",
    title: "透明起订量、实测箱规与快反交期。",
    intro: "从 2 双现货试样起步，依托泉州自有产线与成熟公模 EVA 大底，低门槛切入 50–100 双贴牌与 300 双换色大货。",
    items: [
      ["现货试单", "2 双起", factoryOrders.zh.tiers[0].detail],
      [
        "批发参考范围",
        "8–15美元 / 双",
        "多数批发款处于该 FOB 参考区间，最终单价按具体款式、数量、定制内容和约定的贸易条件书面确认。",
      ],
      [
        "轻定制贴牌与换色 OEM",
        "50–100 双/款 · 300 双/色",
        "现款加 Logo（鞋垫印字/热转印/织唛）50–100 双/款（现款可放宽至 50 双，打样 5–7 天、大货 12–18 天），中性盒贴标 50 双起免版费；专版彩盒 300–500 个起；现款换色 300 双/色起，沿用现有公模大底免开底模费。",
      ],
      [
        "外箱装箱与交付",
        "25 双/箱胶袋装 · 货代仓交货",
        "省泡 OPP 胶袋装 25 双/箱（实测 69×59×33.5 cm，毛重约 17 kg，0.1364 CBM，低于亚马逊 50 lb 限重）或盒装 12 双/箱；支持送中国境内任意指定货代仓，或按目的地与数量核实国际空海运方案。",
      ],
    ],
    boundary: "提供款式、色码配比、预计数量和收货方式后，我们将在 24 小时内结合具体要求书面确认报价、包装数据、打样与大货排期。",
    cta: "24 小时获取书面报价 →",
    href: "/zh/request-quote/",
  },
} as const;

export default function CommercialStartingPoints({ locale = "en" }: Props) {
  const copy = content[locale];
  return (
    <section className="commercial-starting-points" aria-labelledby={`commercial-starting-points-${locale}`}>
      <div className="commercial-starting-points-heading">
        <div><p className="eyebrow">{copy.eyebrow}</p><h2 id={`commercial-starting-points-${locale}`}>{copy.title}</h2></div>
        <p>{copy.intro}</p>
      </div>
      <div className="commercial-starting-points-grid">
        {copy.items.map(([label, value, note]) => <article key={label}><small>{label}</small><strong>{value}</strong><p>{note}</p></article>)}
      </div>
      <div className="commercial-starting-points-boundary"><p>{copy.boundary}</p><Link className="text-link" href={copy.href}>{copy.cta}</Link></div>
    </section>
  );
}
