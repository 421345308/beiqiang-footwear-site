import type { Metadata } from "next";
import CapabilityPage, {
  type CapabilityPageData,
} from "../components/CapabilityPage";
import { productCount } from "../data/catalog-meta";
import WorkshopStyles from "../components/WorkshopStyles";
import { pageAlternates } from "../lib/public-locales";

export const metadata: Metadata = {
  title: "Quanzhou Direct Shoe Factory (Est. 2015) · 50-Pr | Beiqiang",
  description:
    "Tour our 3,000+ m² Quanzhou flyknit & wide-toe shoe factory (est. 2015): 3-min workshop video, 2-pair sample (1–5d), 50-pair logo MOQ (12–18d) & pair-by-pair QC.",
  alternates: pageAlternates("/factory/", "en"),
};

const data: CapabilityPageData = {
  chineseHref: "/zh/factory/",
  factoryReviewPackProductCount: productCount,
  eyebrow: "QUANZHOU DIRECT FACTORY",
  title: "Meet the factory behind your next footwear order.",
  introduction:
    "Our Quanzhou factory has made casual shoes for wholesalers, importers and brands since 2015. Send us your styles, colours and sizes to discuss a mixed first order or a sample carrying your brand.",
  primaryCta: "Discuss your footwear project",
  primaryHref: "/sourcing-review/",
  proofLabel: "INSIDE BEIQIANG",
  proofTitle: "Take a look around our workshop.",
  proofCopy:
    "See upper stitching at 0:40, shoes on the last at 1:25 and box packing at 2:05. Established in Quanzhou in 2015 with over a decade of hands-on footwear manufacturing experience, we handle upper stitching, lasting, inspection and export packing in-house, and have also produced footwear for domestic brands in China.",
  images: [
    {
      src: "/factory-video-stills/factory-exterior.webp",
      alt: "Exterior of the Beiqiang Footwear factory in Quanzhou",
      caption: "Quanzhou factory entrance",
    },
    {
      src: "/factory-video-stills/stitching-line.webp",
      alt: "Production stations on the Beiqiang workshop floor",
      caption: "Workshop floor",
    },
    {
      src: "/factory-video-stills/materials-storage.webp",
      alt: "Organized finished-shoe storage and order staging area",
      caption: "Orders staged for dispatch",
    },
  ],
  evidenceVideo: true,
  stepsTitle: "From your first question to a sample decision.",
  steps: [
    {
      title: "Shortlist a base style",
      copy: "Choose a few catalogue styles, or send a reference link and explain what you like about it. You do not need a finished specification to start.",
    },
    {
      title: "Tell us who you sell to",
      copy: "Your market, sales channel and estimated order size help us narrow the selection. If the quantity is undecided, say so.",
    },
    {
      title: "Check specifications",
      copy: "We discuss the selected style's materials, sizes, colors and any requested changes. Price and timing depend on these details.",
    },
    {
      title: "Agree what to sample",
      copy: "Confirm sample availability, cost and purpose first. Review the fit, finish and agreed changes before deciding on a bulk order.",
    },
  ],
  confirmedTitle: "What you can review now",
  confirmed: [
    "Casual shoe styles with product photos and size information",
    "Slip-on and lace-up options, with wide toe box details on the relevant styles",
    "Our factory video and workshop photographs",
    "Direct inquiries by email, WhatsApp or quote list",
  ],
  confirmTitle: "What we agree before an order",
  confirm: [
    "Exact material and construction",
    "Available size and color matrix",
    "Sample arrangement and customization feasibility",
    "MOQ, price, packing, lead time and trade terms",
  ],
  closingTitle: "Tell us what you would like to source.",
  closingCopy:
    "A reference, your target market and an estimated quantity are enough to start the conversation. We can work through the remaining details together.",
};
export default function FactoryPage() {
  return <CapabilityPage data={data} heroAside={<WorkshopStyles locale="en" />} />;
}
