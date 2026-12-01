import type { Metadata } from "next";
import CapabilityPage, {
  type CapabilityPageData,
} from "../components/CapabilityPage";
import { productCount } from "../data/catalog-meta";
import WorkshopStyles from "../components/WorkshopStyles";
import { pageAlternates } from "../lib/public-locales";

export const metadata: Metadata = {
  title: "Footwear Factory in Quanzhou | Beiqiang Footwear",
  description:
    "See how Beiqiang makes casual shoes in Quanzhou. Explore two workshop styles, watch uppers being stitched and discuss mixed sizes or a private-label sample.",
  alternates: pageAlternates("/factory/", "en"),
};

const data: CapabilityPageData = {
  chineseHref: "/zh/factory/",
  factoryReviewPackProductCount: productCount,
  eyebrow: "QUANZHOU FOOTWEAR SUPPLY",
  title: "Our Quanzhou workshop",
  introduction:
    "We have made casual shoes here since 2015. We also source styles for wholesale buyers. Send us your styles, colours and sizes to discuss a mixed first order or a sample carrying your brand.",
  primaryCta: "Discuss your footwear project",
  primaryHref: "/sourcing-review/",
  proofLabel: "INSIDE BEIQIANG",
  proofTitle: "Take a look around our workshop.",
  proofCopy:
    "See upper stitching at 0:40, shoes on the last at 1:25 and box packing at 2:05. Our production site covers over 3,000 square metres, with an annual output of 200,000 pairs. We have also produced footwear for brands in China.",
  images: [
    {
      src: "/factory-video-stills/factory-exterior.webp",
      alt: "Exterior of the Beiqiang Footwear working site in Quanzhou",
      caption: "Quanzhou working site",
    },
    {
      src: "/factory-video-stills/stitching-line.webp",
      alt: "Footwear upper stitching stations in the Beiqiang working area",
      caption: "Upper stitching stations",
    },
    {
      src: "/factory-video-stills/materials-storage.webp",
      alt: "Organized finished-shoe storage and order staging area",
      caption: "Finished-shoe storage",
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
    "Direct contact by email, WhatsApp or Alibaba.com",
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
