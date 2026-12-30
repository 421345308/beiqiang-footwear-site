import type { Metadata } from "next";
import ChineseCapabilityPage, { type ChineseCapabilityPageData } from "../../components/ChineseCapabilityPage";

export const metadata: Metadata = {
  title: "休闲鞋低起订量 OEM / ODM 贴牌定制（50–300 双）｜贝强鞋业",
  description: "泉州源头鞋厂（2015 年成立）：现款 2 双试样、50–100 双/款轻定制加 Logo（12–18 天出货）、50 双中性盒贴标、300–500 专版彩盒、300 双/色公模免开底模换色。",
  alternates: {
    canonical: "https://www.beiqiang.online/zh/oem-odm/",
    languages: {
      en: "https://www.beiqiang.online/oem-odm/",
      "zh-CN": "https://www.beiqiang.online/zh/oem-odm/",
      "x-default": "https://www.beiqiang.online/oem-odm/",
    },
  },
};
const data: ChineseCapabilityPageData = {
  englishHref: "/oem-odm/",
  eyebrow: "泉州源头鞋厂直供 · 50–300 双低门槛贴牌 OEM",
  title: "从一双基础款，做出自己的品牌系列",
  introduction:
    "泉州 3,000+ m² 自有产线 + 产业带弹性协作，既支持 2 双现货试单快反，也按单排产承接大货。依托成熟公模 EVA 大底零开模费，现款 50–100 双/款即可加鞋垫/热转印/织唛 Logo（12–18 天交大货），300 双/色支持定制飞织配色，专为出海品牌与跨境精品卖家压低首单试错成本。",
  primaryCta: "预览 Logo 位置",
  primaryHref: "/zh/private-label-concept/",
  proofLabel: "透明起订阶梯与打样节奏",
  proofTitle: "先试样，再按 50–100 / 300 阶梯稳步放量",
  proofCopy:
    "现货试样 2 双起（$10.5–$15/双参考 + 运费，1–5 天发出）；轻定制加 Logo 50–100 双/款（现款可放宽至 50 双，打样 5–7 天，大货 12–18 天）；中性盒+定制贴标 50 双起免版费，专版彩盒 300–500 个起（打样 7–10 天，大货 15–20 天）；现款换色 300 双/色（打样 7–12 天，大货 20–30 天，不改底模）。",
  images: [
    { src: "/factory-video-stills/material-cutting.webp", alt: "操作人员在制鞋流水线作业", caption: "鞋面与成型工位" },
    { src: "/factory-video-stills/stitching-line.webp", alt: "制鞋车间工位", caption: "泉州自有产线（2015 年成立）" },
    { src: "/factory-video-stills/upper-finishing.webp", alt: "操作人员在质检工位检查鞋品", caption: "出货前人工质检" },
  ],
  stepsTitle: "4 步把 50–300 双贴牌订单落地",
  steps: [
    {
      title: "1. 选定公模大底与主力基础款",
      copy: "优先选用本厂成熟宽头飞织（BQ002 / BQ001 / BQ-9002）、男款商务飞织牛津（BQ-OX01，EU 38–47）、防泼水工作一脚蹬（BQ-WK01，EU 36–45）或大码宽头系带款（BQ031），直接省去数千美元大底开模费。",
    },
    {
      title: "2. 明确 Logo 工艺与包装档位",
      copy: "50–100 双/款即可落地鞋垫印字、热转印或织唛标，并配合 50 双起中性盒贴标（或 FBA 25 双/箱胶袋装 + FNSKU 贴标）；300–500 个起做专版彩盒，300 双/色起定制飞织配色。",
    },
    {
      title: "3. 快速打样确认版型与细节",
      copy: "现款试样 1–5 天发货（常备现货通常 1–2 天），定制 Logo 产前样 5–7 天，换色产前样 7–12 天。核对前掌宽楦脚感、实测 cm 内长与鞋底回弹。",
    },
    {
      title: "4. 验样定稿、排产并灵活交付",
      copy: "收到样品后，对照图稿核对配色、标位和上脚效果。定稿后 12–18 天（贴牌）或 20–30 天（换色）出大货，支持 25 双/箱省泡胶袋装（69×59×33.5 cm，约 17 kg）或 12 双/箱盒装，直发中国境内任意指定货代仓或按目的地核实国际空海运方案。",
    },
  ],
  confirmedTitle: "贝强标准 OEM / 贴牌阶梯",
  confirmed: [
    "2 双起 — 现货试单（混色混码，$10.5–$15/双参考 + 运费，1–5 天发）",
    "50–100 双/款 — 轻定制加 Logo（鞋垫印字/热转印/织唛，打样 5–7 天，大货 12–18 天）",
    "50 双 / 300–500 个 — 中性盒贴标 50 双起免版费；专版彩盒 300–500 个起（大货 15–20 天）",
    "300 双/色 — 现有公模 EVA 大底零开模费换色（打样 7–12 天，大货 20–30 天）",
  ],
  confirmTitle: "24 小时书面报价会为您列清",
  confirm: [
    "按款号、码段与工艺核定的 FOB 单价",
    "Logo 落位方案（鞋垫、鞋舌、后跟、鞋盒或 FNSKU 条码标）",
    "25 双胶袋装 / 12 双盒装实测箱规与总体积毛重",
    "打样周期、大货交期与货代仓交货或国际货运报价",
  ],
  closingTitle: "发来参考款或款号，24 小时出贴牌与打样方案",
  closingCopy: "只需告知目标款号或参考图、销售渠道、预计双数和 Logo 方向，我们当天为您核定最省成本的起订组合与交期。如有保密技术文件，可先签 NDA 再发图稿。",
};
export default function ChineseOemOdmPage() { return <ChineseCapabilityPage data={data} />; }
