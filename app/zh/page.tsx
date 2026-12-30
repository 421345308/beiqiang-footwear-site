import type { Metadata } from "next";
import BuyerHome from "../components/BuyerHome";
import { pageAlternates } from "../lib/public-locales";
export const metadata: Metadata = {
  title: "泉州宽鞋头飞织鞋源头厂｜50双加Logo·2双试样·$8-$15 FOB｜贝强",
  description: "2015年泉州源头鞋厂直供欧美宽脚舒适鞋（Shopify/Amazon FBA $35+精品）：2双试样1–5天发、50双加Logo贴牌（12–18天、$0底模费）、25双17kg省泡胶袋箱规，24小时内直复。",
  alternates: pageAlternates("/", "zh"),
  openGraph: {
    title: "泉州宽鞋头飞织鞋源头厂｜50双加Logo·2双试样·$8-$15 FOB",
    description: "2双试样1–5天发、50双加Logo贴牌（12–18天、$0底模费）、300双换色，25双17kg胶袋装适配亚马逊FBA与独立站。",
    url: "https://www.beiqiang.online/zh/",
    locale: "zh_CN",
  },
};
export default function ChineseHome() { return <BuyerHome locale="zh" />; }
