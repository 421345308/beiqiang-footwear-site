import type { Metadata } from "next";
import ChineseCapabilityPage, { type ChineseCapabilityPageData } from "../../components/ChineseCapabilityPage";

export const metadata: Metadata = {
  title: "鞋类样品与大货订单流程（2 双起 1–5 天发样）｜贝强鞋业",
  description: "现货 2 双试样 1–5 天发出（$10.5–$15/双参考 + 运费），轻定制加 Logo 5–7 天打样、12–18 天交大货，300 双换色 20–30 天交付，全流程透明核验。",
  alternates: {
    canonical: "https://www.beiqiang.online/zh/sample-order-process/",
    languages: {
      en: "https://www.beiqiang.online/sample-order-process/",
      "zh-CN": "https://www.beiqiang.online/zh/sample-order-process/",
      "x-default": "https://www.beiqiang.online/sample-order-process/",
    },
  },
};
const data: ChineseCapabilityPageData = {
  englishHref: "/sample-order-process/",
  eyebrow: "泉州源头鞋厂直供 · 2 双快反寄样",
  title: "先看样品，再决定大货。",
  introduction: "从 2 双现货试样起步（可混色混码，1–5 天发出），先上脚核验宽鞋头空间、飞织弹力、鞋底轻弹度与车线做工，满意后再推进 50–100 双加 Logo 或 300 双换色大货。",
  primaryCta: "申请 2 双试样",
  primaryHref: "/zh/request-quote/?sample=2",
  proofLabel: "从选款试样到大货出货",
  proofTitle: "先看实拍挑款，再用 2 双实鞋定版",
  proofCopy: "现货试样参考价 $10.5–$15/双 + 运费（现款样费不退不抵），常备库存通常 1–2 天、保守 5 天内发出；加 Logo 产前样 5–7 天，公模换色产前样 7–12 天。",
  images: [
    { src: "/catalog/bq002/01_main.jpg", alt: "BQ002 宽鞋头飞织套脚鞋样品参考", caption: "2 双现货试样" },
    { src: "/factory/sole-check.jpg", alt: "工人在质检工位检查鞋底", caption: "脚感与粘合核验" },
    { src: "/factory/stock-boxes.jpg", alt: "备货区按订单堆放的鞋箱", caption: "50–300+ 双大货备货" },
  ],
  stepsTitle: "5 步走完从 2 双试样到大货交付",
  steps: [
    {
      title: "选 2 款起步或发参考图",
      copy: "发送款号（如 BQ002、BQ-OX01、BQ-WK01、BQ031）、测试尺码配色与收货地，24 小时内核复库存、样品费与快递报价。",
    },
    {
      title: "1–5 天发出 2 双现货样",
      copy: "实鞋实测鞋垫内长（cm）、前掌宽度、鞋底弯折与粘合细节，确认最适合您客群的基础鞋型。",
    },
    {
      title: "5–7 天完成定制 Logo 产前样",
      copy: "确认走贴牌后提供 AI/PDF 矢量 Logo 与落位。鞋垫印字/热转印/织唛产前样 5–7 天出样；沿用公模 EVA 大底换色产前样 7–12 天。",
    },
    {
      title: "封样定稿并锁定大货排期",
      copy: "产前样签收确认后，锁定尺码配比与装箱方式（25 双/箱胶袋装或 12 双/箱盒装），通过阿里信保订单或双边合同正式下单。",
    },
    {
      title: "大货生产、人工全检与交货",
      copy: "贴牌大货 12–18 天、专版彩盒 15–20 天、换色大货 20–30 天；出货前人工逐双核验，直发中国境内任意指定货代仓，或按目的地与箱数核实国际空海运方案。",
    },
  ],
  confirmedTitle: "标准打样与大货时效",
  confirmed: [
    "现货试样（2 双起，混色混码）：$10.5–$15/双参考 + 运费，1–5 天发出（常规 1–2 天）",
    "轻定制加 Logo（50–100 双/款起）：打样 5–7 天，大货 12–18 天",
    "包装定制：中性盒贴标 50 双起免版费；专版彩盒 300–500 个起（打样 7–10 天，大货 15–20 天）",
    "现款换色（300 双/色起，零开底模费）：打样 7–12 天，大货 20–30 天",
  ],
  confirmTitle: "支付样品费用前，先确认",
  confirm: [
    "具体款号、颜色、EU 尺码与实测鞋垫内长（cm）",
    "样品费、快递运费与预计发货时间（现款样费不退不抵）",
    "本次看样为现款基础版，还是含定制 Logo / 换色的产前样",
    "后续计划起订档位（50–100 双贴牌或 300 双换色）与装箱方式",
  ],
  closingTitle: "还没决定先测哪两款？",
  closingCopy: "告诉我们您的销售平台（亚马逊 FBA、独立站、线下批发或工装）与目标售价，我们为您直接配好 2–3 款本厂主力样鞋对比测试。",
};
export default function ChineseSampleOrderProcessPage() { return <ChineseCapabilityPage data={data} />; }
