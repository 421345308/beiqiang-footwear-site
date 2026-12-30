import type { Metadata } from "next";
import ChineseCapabilityPage, { type ChineseCapabilityPageData } from "../../components/ChineseCapabilityPage";
import { productCount } from "../../data/catalog-meta";
import WorkshopStyles from "../../components/WorkshopStyles";
import { pageAlternates } from "../../lib/public-locales";

export const metadata: Metadata = { title: "泉州自有鞋厂实拍（2015年）｜3,000+㎡产线·2双试样｜贝强", description: "实景走进2015年建厂的泉州3,000+㎡飞织与宽鞋头鞋厂：3分钟车间实拍、2双试样（1–5天发）、50双加Logo贴牌与25双17kg FBA省泡外箱。", alternates: pageAlternates("/factory/", "zh") };
const data: ChineseCapabilityPageData = {
  englishHref: "/factory/", factoryReviewPackProductCount: productCount, eyebrow: "泉州源头鞋厂直供", title: "泉州贝强休闲鞋工厂", introduction: "贝强鞋业 2015 年成立于福建泉州，深耕飞织与休闲步行鞋制造十余年，经验丰富。我们为海外批发商、进口商和品牌客户生产休闲鞋与纺织面料鞋，也长期承接国内鞋类品牌的生产订单。", primaryCta: "提交采购需求", primaryHref: "/zh/sourcing-review/",
  proofLabel: "工厂与生产", proofTitle: "从鞋面车缝到成品装箱", proofCopy: "跟着镜头看车间里怎样备料、车缝鞋面、整理成品和装箱。看中哪款鞋，可以直接找我们核对用料、做法和寄样时间。", evidenceVideo: true,
  images: [{ src: "/factory-video-stills/factory-exterior.webp", alt: "贝强鞋业泉州厂区外景", caption: "泉州自有厂房" }, { src: "/factory-video-stills/stitching-line.webp", alt: "贝强车间内的制鞋产线", caption: "制鞋车间" }, { src: "/factory-video-stills/materials-storage.webp", alt: "按订单整理鞋盒的成品备货区", caption: "打包发货区" }],
  stepsTitle: "从选款到看样，先把关键问题聊清楚。", steps: [
  {
    "title": "选款或提供参考",
    "copy": "可以先选几款感兴趣的鞋，也可以发送参考链接，说明喜欢的款式或希望改进的地方。不必准备好整套规格才能咨询。"
  },
  {
    "title": "介绍销售市场",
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
  "站内询价单、邮件及 WhatsApp 直联"
], confirmTitle: "下单前一起确认", confirm: ["鞋面、内里和鞋底用料", "可用尺码和颜色组合", "样品安排与定制可行性", "MOQ、价格、包装、交期和贸易条款"],
  closingTitle: "把您的选款想法发给我们。", closingCopy: "发来款号或参考图，再告诉我们卖到哪里、预计订多少双，我们一起挑款、核价。",
};
export default function ChineseFactoryPage() { return <ChineseCapabilityPage data={data} heroAside={<WorkshopStyles locale="zh" />} />; }
