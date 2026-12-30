import type { Metadata } from "next";
import BuyerHome from "../components/BuyerHome";
import { pageAlternates } from "../lib/public-locales";
export const metadata: Metadata = {
  title: "泉州宽鞋头与飞织鞋源头工厂｜50–100双贴牌快反 · 贝强鞋业",
  description: "泉州贝强鞋业（2015年建厂），面向国内跨境鞋类卖家（欧美宽脚舒适鞋 Shopify / Amazon $35+ 卖家）与海外品牌源头直供：2双现款试单（1–5天发货）、50–100双加Logo贴牌（12–18天大货）、300双免底模换色，24小时内厂方直复。",
  alternates: pageAlternates("/", "zh"),
  openGraph: {
    title: "泉州贝强鞋业｜欧美宽鞋头与飞织鞋源头快反工厂",
    description: "2双试单快测、50–100双Logo贴牌、300双免底模换色，25双胶袋装（17kg）适配亚马逊FBA与跨境独立站直发。",
    url: "https://www.beiqiang.online/zh/",
    locale: "zh_CN",
  },
};
export default function ChineseHome() { return <BuyerHome locale="zh" />; }
