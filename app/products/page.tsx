import type { Metadata } from "next";
import CatalogPage from "../components/CatalogPage";
import { pageAlternates } from "../lib/public-locales";
export const metadata: Metadata = {
  title: "Wholesale Wide-Toe & Flyknit Shoes · 50-Pair OEM | Beiqiang",
  description: "Quanzhou direct shoe catalog ($8–$15 FOB ref.): wide-toe knit slip-ons, dress oxfords & work shoes. 2-pair sample (1–5d), 50-pair logo MOQ, 25-pair 17kg FBA carton.",
  alternates: pageAlternates("/products", "en"),
};
export default function ProductsPage() { return <CatalogPage locale="en" />; }
