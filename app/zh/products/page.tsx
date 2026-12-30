import type { Metadata } from "next";
import CatalogPage from "../../components/CatalogPage";
import { pageAlternates } from "../../lib/public-locales";
export const metadata: Metadata = {
  title: "飞织宽鞋头鞋厂全款目录｜2双试样·50双加Logo贴牌｜贝强鞋业",
  description: "泉州源头鞋厂直供宽鞋头飞织、男士商务牛津与防泼水工作鞋（FOB参考$8–$15）：2双1–5天发样、50双轻定制加Logo、300双免底模换色，25双17kg FBA省泡箱规。",
  alternates: pageAlternates("/products", "zh"),
};
export default function ProductsPage() { return <CatalogPage locale="zh" />; }
