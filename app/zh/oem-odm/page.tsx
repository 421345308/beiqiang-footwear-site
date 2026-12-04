import type { Metadata } from "next";
import ChineseCapabilityPage, { type ChineseCapabilityPageData } from "../../components/ChineseCapabilityPage";

export const metadata: Metadata = { title: "休闲鞋 OEM / ODM 与品牌定制｜贝强鞋业", description: "从现款加标到来图来样开发，了解泉州贝强鞋厂的起订量、改样方式和品牌包装。", alternates: { canonical: "https://www.beiqiang.online/zh/oem-odm/", languages: { en: "https://www.beiqiang.online/oem-odm/", "zh-CN": "https://www.beiqiang.online/zh/oem-odm/", "x-default": "https://www.beiqiang.online/oem-odm/" } } };
const data: ChineseCapabilityPageData = {
  englishHref: "/oem-odm/", eyebrow: "泉州源头鞋厂直供 · OEM / ODM", title: "从一双基础款，做出自己的品牌系列", introduction: "想加自己的品牌标识、换个颜色，或开发不同的款式？可以从贝强现有鞋款选起，也可以提供参考。我们会结合修改内容、数量和样品要求，先确认哪些能做、需要怎样做。", primaryCta: "预览 Logo 位置", primaryHref: "/zh/private-label-concept/",
  proofLabel: "从想法到样品", proofTitle: "一款鞋怎样从图稿做到样品", proofCopy: "实拍照片展示制鞋车间、流水线设备和人工质检工位。您的项目需要哪些工序，取决于选定鞋款的结构和修改内容。", images: [{ src: "/factory-video-stills/material-cutting.webp", alt: "操作人员在制鞋流水线作业", caption: "流水线工位" }, { src: "/factory-video-stills/stitching-line.webp", alt: "制鞋车间工位", caption: "制鞋车间" }, { src: "/factory-video-stills/upper-finishing.webp", alt: "操作人员在质检工位检查鞋品", caption: "人工质检" }],
  stepsTitle: "把这几件事说明白，就能开始讨论。", steps: [
  {
    "title": "选基础款或发参考",
    "copy": "有款号时可以直接定位鞋款；新设计可先发送参考链接，说明想保留和想改变的地方。"
  },
  {
    "title": "说明订单计划",
    "copy": "告诉我们销售市场、大致数量和计划上市时间。如果有目标价，也请告诉我们，方便推荐合适的用料和做法。"
  },
  {
    "title": "分清必改项和偏好",
    "copy": "Logo位置、配色、材料、尺码、标签和包装，哪些必须改、哪些可以商量？部分修改可能涉及部件或模具。"
  },
  {
    "title": "约定打样范围",
    "copy": "打样前一起定好用料、修改项目、费用和验样标准。收到样品后，对照图稿核对配色、标位和上脚效果。"
  }
],
  confirmedTitle: "可以从这些地方开始", confirmed: [
  "浏览现有鞋款，比较不同结构",
  "制作Logo示意，说明想放的位置",
  "按款号提交想修改的内容",
  "先咨询参考款，再决定样品安排"
], confirmTitle: "需要针对您的项目核实", confirm: ["Logo方式和位置", "定制颜色、材料与部件", "鞋盒、吊牌和箱唛做法", "MOQ、开发费用、样品时间与大货交期"],
  closingTitle: "有参考鞋或图稿，就可以开始聊", closingCopy: "先提供款式或参考、销售市场、大致数量和最重要的修改要求。有保密技术文件时，请先沟通保密协议，再分享文件。",
};
export default function ChineseOemOdmPage() { return <ChineseCapabilityPage data={data} />; }
