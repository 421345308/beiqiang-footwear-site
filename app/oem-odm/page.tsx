import type { Metadata } from "next";
import CapabilityPage, {
  type CapabilityPageData,
} from "../components/CapabilityPage";
export const metadata: Metadata = {
  title: "Low-MOQ Private Label & Flyknit Shoe OEM Factory (50–300 Pairs) | Beiqiang Footwear",
  description:
    "Quanzhou direct flyknit & EVA footwear factory (est. 2015). 50–100 pair custom logo OEM (12–18d bulk), 50-pair neutral box labeling, 300–500 printed boxes, and 300-pair custom colorways on open-mold EVA outsoles with zero sole tooling fees.",
  alternates: {
    canonical: "https://www.beiqiang.online/oem-odm/",
    languages: {
      en: "https://www.beiqiang.online/oem-odm/",
      "zh-CN": "https://www.beiqiang.online/zh/oem-odm/",
      "x-default": "https://www.beiqiang.online/oem-odm/",
    },
  },
};
const data: CapabilityPageData = {
  chineseHref: "/zh/oem-odm/",
  eyebrow: "QUANZHOU DIRECT FACTORY · 50–300 PAIR PRIVATE LABEL & OEM",
  title: "Launch Private-Label Flyknit Shoes From 50–100 Pairs — Without New Sole Mold Fees.",
  introduction:
    "Most export footwear factories gate private label behind 1,000–3,000 pairs per colorway. Operating our own 3,000+ m² Quanzhou production floor (est. 2015) alongside flexible local footwear cluster collaboration, we let DTC brands, Amazon/Shopify sellers, and importers brand verified open-mold EVA outsoles from 50–100 pairs/style and customize upper colorways from 300 pairs/color—with zero new sole tooling fees.",
  primaryCta: "Request sample & OEM plan",
  primaryHref: "/request-quote/",
  proofLabel: "REAL QUANZHOU PRODUCTION FLOOR",
  proofTitle: "Clear MOQ Tiers & Fast Turnaround.",
  proofCopy:
    "Start with a 2-pair stock trial ($10.5–$15/pair ref. + freight, dispatches in 1–5 days). Light private label runs 50–100 pairs/style (insole print, heat transfer or woven logo; 5–7d sample, 12–18d bulk) with neutral box + custom label from 50 pairs (no plate fee). Custom printed retail boxes start at 300–500 pcs (7–10d sample, 15–20d bulk), and custom upper colorways start at 300 pairs/color on open-mold EVA soles (7–12d sample, 20–30d bulk).",
  images: [
    {
      src: "/factory-video-stills/material-cutting.webp",
      alt: "Operator at the footwear finishing line",
      caption: "Upper & finishing line",
    },
    {
      src: "/factory-video-stills/stitching-line.webp",
      alt: "Footwear workshop and production stations",
      caption: "Quanzhou production floor (est. 2015)",
    },
    {
      src: "/factory-video-stills/upper-finishing.webp",
      alt: "Operator inspecting footwear at the quality station",
      caption: "Pre-shipment manual QC station",
    },
  ],
  stepsTitle: "How 50–300 Pair Private-Label Production Works (4 Steps)",
  steps: [
    {
      title: "1. Select an open-mold EVA outsole & base silhouette",
      copy: "Build on our proven wide-toe slip-ons (BQ002, BQ001, BQ-9002), dress knit oxfords (BQ-OX01, Men's EU 38–47), water-repellent work slip-ons (BQ-WK01, Unisex EU 36–45), or wide lace-ups (BQ031) to skip $1,500–$3,000+ in outsole mold tooling.",
    },
    {
      title: "2. Choose your branding & packaging tier",
      copy: "Add insole print, heat transfer or woven logo from 50–100 pairs/style (existing styles from 50 pairs) plus neutral box labeling from 50 pairs (no plate fee). Step up to custom printed retail boxes at 300–500 pcs or custom upper colorways at 300 pairs/color.",
    },
    {
      title: "3. Verify fit, knit & logo on physical samples",
      copy: "Ready-stock samples ship in 1–5 days (typically 1–2 days in-stock). Custom logo pre-production samples take 5–7 days, and custom colorway samples take 7–12 days so your team checks forefoot width, insole cm length, logo placement and sole flex before bulk.",
    },
    {
      title: "4. Bulk production & space-saving export dispatch",
      copy: "Bulk runs 12–18 days for logo OEM, 15–20 days with custom boxes, or 20–30 days for custom colorways. Ship in 25-pair OPP polybag cartons (69 × 59 × 33.5 cm, ~17 kg, 0.1364 CBM) or 12-pair boxed cartons—delivered directly to your designated China freight forwarder warehouse, or air/sea freight quoted by destination.",
    },
  ],
  confirmedTitle: "Standard OEM & Private-Label Tiers",
  confirmed: [
    "2 Pairs — Stock trial ($10.5–$15/pair ref. + freight, mixed colors & sizes, 1–5d dispatch)",
    "50–100 Pairs / Style — Custom logo OEM (insole print, heat transfer or woven label; 5–7d sample, 12–18d bulk)",
    "50 Pairs / 300–500 Pcs — Neutral box + custom label from 50 pairs (no plate fee); custom printed color box from 300–500 pcs (15–20d bulk)",
    "300 Pairs / Color — Custom upper colorway on existing open-mold EVA soles with zero sole tooling fee (7–12d sample, 20–30d bulk)",
  ],
  confirmTitle: "What we finalize in your 24-hour written quote",
  confirm: [
    "Exact FOB unit price by style, size run and branding craft",
    "Logo vector placement (insole, tongue, heel, box or FNSKU/UPC label)",
    "25-pair OPP polybag vs. 12-pair retail box carton calculation",
    "Sample schedule, bulk lead time and China forwarder handover or destination freight quote",
  ],
  closingTitle: "Ready to test a base style or price your first 50–300 pairs?",
  closingCopy:
    "Send your target style code or reference, sales channel, estimated pair count and logo file. We reply within 24 hours with a clear sampling plan and FOB cost breakdown. Need an NDA before sending custom tech packs? Let us know first.",
};
export default function OemOdmPage() {
  return <CapabilityPage data={data} />;
}
