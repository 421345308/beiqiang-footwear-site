import type { Metadata } from "next";
import CapabilityPage, { type CapabilityPageData } from "../components/CapabilityPage";
export const metadata: Metadata = {
  title: "Footwear Sample & Order Process (2-Pair Trial in 1–5 Days) | Beiqiang Footwear",
  description: "Order 2-pair ready-stock shoe samples ($10.5–$15/pair ref. + freight, 1–5d dispatch) or 5–7d custom logo pre-production samples directly from our Quanzhou factory, then scale smoothly into 50–300 pair bulk orders.",
  alternates: {
    canonical: "https://www.beiqiang.online/sample-order-process/",
    languages: {
      en: "https://www.beiqiang.online/sample-order-process/",
      "zh-CN": "https://www.beiqiang.online/zh/sample-order-process/",
      "x-default": "https://www.beiqiang.online/sample-order-process/",
    },
  },
};
const data: CapabilityPageData = {
  chineseHref: "/zh/sample-order-process/",
  eyebrow: "QUANZHOU DIRECT FACTORY · 2-PAIR RAPID SAMPLES",
  title: "Try the sample before you commit to a bulk order.",
  introduction: "Start with 2 ready-stock pairs (mixed colors & sizes) dispatched in 1–5 days to check forefoot width, knit stretch, sole bounce and stitching firsthand—then move smoothly into 50–100 pair custom logo OEM or 300-pair custom colorways.",
  primaryCta: "Order 2-pair sample",
  primaryHref: "/request-quote/?sample=2",
  proofLabel: "FAST SAMPLE-TO-BULK WORKFLOW",
  proofTitle: "Photos narrow the shortlist. Two real pairs confirm the fit.",
  proofCopy: "Stock trial samples run $10.5–$15/pair typical reference plus express freight (stock sample fees are non-refundable) and normally leave our Quanzhou warehouse within 1–2 days (5 days max). Custom logo pre-production samples take 5–7 days, and custom upper colorways take 7–12 days.",
  images: [
    { src: "/catalog/bq002/01_main.jpg", alt: "BQ002 wide-toe flyknit slip-on sample reference", caption: "2-pair ready-stock trial" },
    { src: "/factory/sole-check.jpg", alt: "Footwear quality station on the production line", caption: "Fit & bonding verification" },
    { src: "/factory/stock-boxes.jpg", alt: "Footwear cartons staged for export dispatch", caption: "50–300+ pair bulk staging" },
  ],
  stepsTitle: "From 2-pair trial to bulk dispatch in 5 clear steps.",
  steps: [
    {
      title: "Pick 2+ styles or send your reference",
      copy: "Share style codes (e.g. BQ002, BQ-OX01, BQ-WK01, BQ031), target sizes and colors, and your destination. We reply within 24 hours with stock confirmation and sample freight.",
    },
    {
      title: "Dispatch ready-stock trial in 1–5 days",
      copy: "Test actual insole length (cm), forefoot toe room, outsole flex and workmanship on physical pairs before committing budget to branding or bulk.",
    },
    {
      title: "Run custom logo or colorway pre-production sample",
      copy: "Moving into private label? Send your vector logo (AI/PDF) and placement. Logo pre-production samples (insole, heat transfer, woven label) finish in 5–7 days; custom upper colorways on open-mold EVA soles take 7–12 days.",
    },
    {
      title: "Approve golden sample & confirm FOB bulk order",
      copy: "Once you sign off on the physical sample, size ratio and packing (25-pair OPP polybag or 12-pair retail boxes), formal orders proceed via Alibaba Trade Assurance or a signed bilateral contract.",
    },
    {
      title: "Production, manual QC & China forwarder or freight handover",
      copy: "Bulk runs 12–18 days for custom logo OEM, 15–20 days with custom boxes, or 20–30 days for custom colorways. We deliver directly to your designated China freight forwarder warehouse or quote international air/sea freight once destination and volume are confirmed.",
    },
  ],
  confirmedTitle: "Transparent sample & bulk timelines",
  confirmed: [
    "Ready-stock trial (2 pairs, mixed colors/sizes): $10.5–$15/pair ref. + freight, dispatches in 1–5 days (1–2 days typical)",
    "Custom logo sample (50–100 pairs bulk MOQ): 5–7 days sampling, 12–18 days bulk",
    "Custom printed box (300–500 pcs MOQ): 7–10 days sampling, 15–20 days bulk; neutral box label from 50 pairs (no plate fee)",
    "Custom colorway on open-mold EVA (300 pairs/color MOQ): 7–12 days sampling, 20–30 days bulk",
  ],
  confirmTitle: "Confirmed in writing before sample dispatch",
  confirm: [
    "Exact style code, color, EU size and measured insole length (cm)",
    "Sample price, express courier quote and exact dispatch window",
    "Whether the pair tests base stock fit or custom logo/colorway placement",
    "Target bulk tier (50–100 Logo OEM vs. 300 Custom Color) and packing format",
  ],
  closingTitle: "Not sure which two styles to sample first?",
  closingCopy: "Tell us your sales channel (Amazon FBA, Shopify DTC, retail or workwear) and target price point—we will recommend 2–3 proven own-factory styles to test side by side.",
};
export default function SampleOrderProcessPage() { return <CapabilityPage data={data} />; }
