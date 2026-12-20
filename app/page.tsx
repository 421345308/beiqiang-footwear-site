import type { Metadata } from "next";
import BuyerHome from "./components/BuyerHome";
import { pageAlternates } from "./lib/public-locales";
export const metadata: Metadata = {title:"Wide Toe Box & EU 35–48 Walking Shoe Factory | Beiqiang Footwear", description:"Quanzhou direct shoe factory since 2015 with 10+ years of manufacturing experience. Wholesale wide-toe knit walking shoes, EU 46–48 big-size sneakers & 6E winter boots. Paid 2-pair samples, 300-pair private label.", alternates:pageAlternates("/")};
export default function Home() {return <BuyerHome />;}
