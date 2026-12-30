import type { Metadata } from "next";
import BuyerHome from "./components/BuyerHome";
import { pageAlternates } from "./lib/public-locales";
export const metadata: Metadata = {
  title: "Wide-Toe Flyknit Shoe Factory | 50-Pair Logo MOQ, $8–$15 FOB",
  description: "Quanzhou direct factory (2015): wide-toe flyknit shoes $8–$15 FOB, 2-pair sample (1–5d), 50-pair logo MOQ (12–18d), $0 sole mold, 25-pair 17kg FBA carton.",
  alternates: pageAlternates("/"),
};
export default function Home() { return <BuyerHome />; }
