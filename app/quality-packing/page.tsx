import type { Metadata } from "next";
import CapabilityPage, { type CapabilityPageData } from "../components/CapabilityPage";
export const metadata: Metadata = {
  title: "Footwear QC & Export Carton Packing (25-Pair Polybag 17 kg / 12-Pair Boxed) | Beiqiang Footwear",
  description: "Real Quanzhou footwear QC stations and measured export carton specs: 25 pairs/ctn OPP polybag (69 × 59 × 33.5 cm, ~17 kg, 0.1364 CBM — Amazon <50 lb friendly) or 12 pairs/ctn retail boxed, with FNSKU/UPC labeling and China forwarder delivery.",
  alternates: {
    canonical: "https://www.beiqiang.online/quality-packing/",
    languages: {
      en: "https://www.beiqiang.online/quality-packing/",
      "zh-CN": "https://www.beiqiang.online/zh/quality-packing/",
      "x-default": "https://www.beiqiang.online/quality-packing/",
    },
  },
};
const data: CapabilityPageData = {
  chineseHref: "/zh/quality-packing/",
  eyebrow: "FACTORY QC & EXPORT PACKING SPECS",
  title: "Agree the checks before your shoes are packed.",
  introduction: "Freight and return rates make or break footwear margins. Every bulk batch leaves our Quanzhou floor with documented manual inspection, measured cm insole sizing checks, ocean-grade adhesive inspection, and exact export carton math tailored for Amazon FBA, Shopify 3PLs, or wholesale distribution.",
  primaryCta: "Confirm your packing plan",
  proofLabel: "REAL QC & MEASURED EXPORT CARTONS",
  proofTitle: "25-Pair Polybag (17 kg, Half the CBM) or 12-Pair Retail Boxed.",
  proofCopy: "Our measured OPP polybag master carton holds 25 pairs at 69 × 59 × 33.5 cm (~17 kg gross, 0.1364 CBM)—staying comfortably under Amazon FBA's 50 lb / 22 kg carton cap while cutting volumetric shipping cost nearly in half compared with boxed shoes (12 pairs/ctn, approx. 64 × 44 × 36 cm, 9–12 kg).",
  images: [
    { src: "/factory-video-stills/shoe-packing.webp", alt: "Operator inspecting finished shoes at the quality station", caption: "Manual QC & bonding inspection" },
    { src: "/factory-video-stills/packing-preparation.webp", alt: "Export cartons staged in the Quanzhou dispatch area", caption: "Export carton staging" },
    { src: "/factory-video-stills/assembly-line.webp", alt: "Production stations on the workshop floor", caption: "In-line lasting & finishing" },
  ],
  stepsTitle: "4 factory QC & export packing checkpoints on every bulk order.",
  steps: [
    {
      title: "Golden-sample & bonding verification",
      copy: "Every pair is checked against the approved sample for left/right symmetry, knit tension, clean stitching, logo alignment, and tight upper-to-sole bonding using heat- and hydrolysis-resistant adhesives built for long ocean transit.",
    },
    {
      title: "Measured cm insole & size-ratio sorting",
      copy: "We verify EU size labels against measured insole lengths (cm) to cut e-commerce fit returns, then sort exact pairs per size and color before polybagging or boxing.",
    },
    {
      title: "OPP polybag (25 pairs/ctn) or retail box (12 pairs/ctn)",
      copy: "Choose space-saving OPP polybags with suffocation warnings and FNSKU/UPC barcodes (25 pairs/ctn, 69 × 59 × 33.5 cm, ~17 kg, 0.1364 CBM — 50 / 100 / 250 pairs = 2 / 4 / 10 cartons), neutral boxes + custom label from 50 pairs (no plate fee), or custom printed boxes from 300–500 pcs (12 pairs/ctn).",
    },
    {
      title: "Shipping marks & China forwarder handover",
      copy: "Each 5-ply export carton is weighed, marked with SKU/size/gross weight, and delivered directly to your designated China freight forwarder warehouse—or quoted for international air/sea freight once destination and carton count are confirmed.",
    },
  ],
  confirmedTitle: "Measured export carton benchmarks",
  confirmed: [
    "OPP Polybag Master Carton: 25 pairs/ctn · 69 × 59 × 33.5 cm · ~17 kg gross · 0.1364 CBM (Amazon <50 lb / 22 kg friendly; ~50% lower volumetric freight vs. boxed)",
    "Retail Boxed Master Carton: 12 pairs/ctn · approx. 64 × 44 × 36 cm · 9–12 kg gross (varies by style)",
    "Flyknit / lightweight slip-on reference weight: 420–520 g/pair (EU 41/42); cushioned athletic sneakers: 550–680 g/pair",
    "E-commerce prep ready: FNSKU/UPC barcode labels, suffocation-warning polybags, hangtags and custom carton shipping marks",
  ],
  confirmTitle: "Include these details in your packing brief",
  confirm: [
    "Packing choice: 25-pair OPP polybag vs. 12-pair neutral or custom printed retail box",
    "Exact size ratio per carton (solid-size or assorted-size packing)",
    "Barcode/FNSKU labels, suffocation warnings and outer carton shipping marks",
    "China freight forwarder warehouse instructions or destination port for freight quoting",
  ],
  closingTitle: "Have an Amazon FBA prep guide or custom carton spec?",
  closingCopy: "Attach your label artwork or packing checklist right after submitting your quote request using your private inquiry reference, or send it directly via email/WhatsApp.",
};
export default function QualityPackingPage() { return <CapabilityPage data={data} />; }
