import type { Metadata } from "next";
import CapabilityPage, {
  type CapabilityPageData,
} from "../components/CapabilityPage";
export const metadata: Metadata = {
  title: "Low-MOQ Private Label & Flyknit Shoe OEM Factory (300–500 Pairs) | Beiqiang Footwear",
  description:
    "Quanzhou direct flyknit & EVA footwear factory (est. 2015). 300-pair light private label (insole logo, hangtags, carton marks) and 500-pair custom flyknit colorways on open-mold EVA outsoles with zero new sole tooling fees.",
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
  eyebrow: "QUANZHOU DIRECT FACTORY · 300–500 PAIR PRIVATE LABEL & OEM",
  title: "Launch Private-Label Flyknit Shoes From 300 Pairs — Without New Sole Mold Fees.",
  introduction:
    "Most large footwear factories require 1,000–3,000 pairs per colorway. Established in Quanzhou in 2015 with over a decade of footwear manufacturing experience, we help emerging DTC brands, importers, and uniform buyers combine our verified open-mold EVA outsoles (Unisex EU 35–45 and Men's EU 38–47) with custom flyknit uppers, private-label branding, and retail boxes starting at 300–500 pairs.",
  primaryCta: "Request sample & OEM plan",
  primaryHref: "/request-quote/",
  proofLabel: "REAL QUANZHOU PRODUCTION FLOOR",
  proofTitle: "Clear MOQ Tiers & Practical Turnaround.",
  proofCopy:
    "50 pairs/style for mixed-size wholesale orders; 300 pairs/style for light private label (insole logo, hangtags, carton marks); 500 pairs/color for custom flyknit yarn Pantone colors, embossed or woven tongue/heel logos, and custom retail color boxes. Paid samples ship in 3–5 working days (stock styles) or 7–10 working days (custom knit uppers); bulk production runs 15–30 days.",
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
  stepsTitle: "How 300–500 Pair Private-Label Production Works (4 Steps)",
  steps: [
  {
    "title": "1. Select an open-mold outsole & base silhouette",
    "copy": "Pick from our proven flat EVA (Men's EU 38–47, e.g. BQ-OX01 & BQ031) or cushioned thick EVA soles (Unisex EU 36–45, e.g. BQ-WK01 & BQ008) to avoid thousands of dollars in new sole mold tooling."
  },
  {
    "title": "2. Confirm branding & upper customization tier",
    "copy": "Choose Light Private Label (300 pairs/style: custom insole print, hangtags, and carton marks across mixed sizes) or Full OEM (500 pairs/color: custom Pantone flyknit yarn, embossed/woven tongue & heel logo patch, and custom color box)."
  },
  {
    "title": "3. Approve your paid pre-production sample",
    "copy": "Paid stock samples ship in 3–5 working days and custom-upper pre-production samples ship in 7–10 working days so your team verifies fit, knit density, logo placement, and outsole feel before bulk."
  },
  {
    "title": "4. Bulk production & flexible China delivery",
    "copy": "Bulk manufacturing runs 15–30 days after sample sign-off and deposit. We deliver directly to any designated freight forwarder warehouse in China, or quote air/sea freight by your destination and carton volume."
  }
],
  confirmedTitle: "Standard OEM & Private-Label Tiers",
  confirmed: [
  "50 Pairs / Style — Wholesale trial across core colorways with mixed EU sizes",
  "300 Pairs / Style — Light Private Label: custom insole logo, hangtags, and outer carton marks",
  "500 Pairs / Color — Full OEM: custom flyknit yarn color, woven/embossed brand patch, and custom color box",
  "Paid Samples — 3–5 working days (existing stock models) or 7–10 working days (custom knit upper)"
],
  confirmTitle: "What we finalize together for your exact quote",
  confirm: [
    "Logo method and placement",
    "Custom colors, materials and components",
    "Packaging and labeling execution",
    "MOQ, development cost, sample timing and bulk lead time",
  ],
  closingTitle: "You do not need every answer before contacting us.",
  closingCopy:
    "Send the style or reference, your market, estimated quantity and the changes that matter most. If you have a confidential tech pack, discuss NDA terms before sharing it.",
};
export default function OemOdmPage() {
  return <CapabilityPage data={data} />;
}
