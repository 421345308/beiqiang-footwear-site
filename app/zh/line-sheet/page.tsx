import type { Metadata } from "next";
import BuyerLineSheet from "../../components/BuyerLineSheet";
export const metadata: Metadata = {
  title: "日常休闲鞋精选与完整目录｜贝强B2B供应",
  description: `浏览精选休闲鞋，了解泉州工厂与批发合作方式。下载中文 PDF 产品册，或到线上目录查看最新配色与尺码。`,
  alternates: { canonical: "https://www.beiqiang.online/zh/line-sheet/", languages: { en: "https://www.beiqiang.online/line-sheet/", "zh-CN": "https://www.beiqiang.online/zh/line-sheet/", "x-default": "https://www.beiqiang.online/line-sheet/" } },
};
export default function ChineseLineSheetPage() { return <BuyerLineSheet locale="zh" />; }
