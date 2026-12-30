import type { Metadata } from "next";
import BuyerHome from "./components/BuyerHome";
import { pageAlternates } from "./lib/public-locales";
export const metadata: Metadata = {
  title: "Wide Toe Box & Flyknit Shoe Factory | 50–100 Pair Logo OEM | Beiqiang",
  description: "Quanzhou direct shoe factory since 2015. Wide-toe & flyknit walking shoes with 2-pair ready-stock trials (1–5d dispatch), 50–100 pair custom logo OEM (12–18d bulk), and 300-pair custom colorways with zero sole tooling fee. Replies within 24h.",
  alternates: pageAlternates("/"),
};
export default function Home() { return <BuyerHome />; }
