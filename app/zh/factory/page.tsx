import type { Metadata } from "next";
import ChineseCapabilityPage, { type ChineseCapabilityPageData } from "../../components/ChineseCapabilityPage";
import { productCount } from "../../data/catalog-meta";
import WorkshopStyles from "../../components/WorkshopStyles";
import { pageAlternates } from "../../lib/public-locales";

export const metadata: Metadata = { title: "泉州鞋类工厂｜贝强鞋业", description: "查看两款贝强自产休闲鞋和泉州车间实拍，了解鞋面车缝、上楦和装盒，再按款号咨询混色混码或贴牌打样。", alternates: pageAlternates("/factory/", "zh") };
const data: ChineseCapabilityPageData = {
  englishHref: "/factory/", factoryReviewPackProductCount: productCount, eyebrow: "泉州鞋类制造", title: "走进贝强的泉州制鞋车间", introduction: "贝强从 2015 年起在泉州制造休闲鞋，也按批发客户的需求配货。首单想混色混码，或在现有鞋型上做自己的品牌，可以发来款号、颜色和尺码，我们逐款确认可供组合与打样方案。", primaryCta: "提交采购需求", primaryHref: "/zh/sourcing-review/",
  proofLabel: "工厂与生产", proofTitle: "从鞋面车缝到成鞋装盒", proofCopy: "视频 0:40 可见鞋面车缝，1:25 可见鞋楦上的鞋面整理，2:05 可见装盒准备。工厂场地超过 3,000 平方米，年产 20 万双，曾为国内鞋类品牌提供生产支持。", evidenceVideo: true,
  images: [{ src: "/factory-video-stills/factory-exterior.webp", alt: "贝强鞋业泉州工作场地外景", caption: "泉州工作场地" }, { src: "/factory-video-stills/stitching-line.webp", alt: "贝强工作区域内的鞋面车缝工位", caption: "鞋面车缝工位" }, { src: "/factory-video-stills/materials-storage.webp", alt: "整齐摆放的成品鞋存放与订单整理区域", caption: "成品鞋存放区域" }],
  stepsTitle: "从选款到看样，先把关键问题聊清楚。", steps: [
  {
    "title": "选款或提供参考",
    "copy": "可以先选几款感兴趣的鞋，也可以发送参考链接，说明喜欢的款式或希望改进的地方。不必准备好整套规格才能咨询。"
  },
  {
    "title": "说明卖给谁",
    "copy": "告诉我们销售国家、渠道和大致数量。数量还没确定也没关系，可以先说明计划。"
  },
  {
    "title": "逐项确认要求",
    "copy": "围绕所选鞋款，沟通材料、尺码、颜色和需要调整的地方，再确认价格与时间。"
  },
  {
    "title": "商量样品安排",
    "copy": "先确认样品是否可安排、费用以及要检查什么。看过样品的合脚性、做工和修改效果，再决定大货。"
  }
],
  confirmedTitle: "现在可以先了解", confirmed: [
  "现有鞋款的实拍图片、尺码和颜色信息",
  "套穿、系带等款式；宽鞋头信息以具体产品页为准",
  "工厂实拍视频和车间照片",
  "邮件、WhatsApp及阿里巴巴国际站联系入口"
], confirmTitle: "下单前一起确认", confirm: ["准确材料与结构", "可用尺码和颜色组合", "样品安排与定制可行性", "MOQ、价格、包装、交期和贸易条款"],
  closingTitle: "把您的选款想法发给我们。", closingCopy: "有参考款、销售市场和大致数量，就可以开始沟通。其他还没想好的细节，我们可以逐项梳理。",
};
export default function ChineseFactoryPage() { return <ChineseCapabilityPage data={data} heroAside={<WorkshopStyles locale="zh" />} />; }
