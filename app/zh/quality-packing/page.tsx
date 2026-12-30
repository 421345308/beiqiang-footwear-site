import type { Metadata } from "next";
import ChineseCapabilityPage, { type ChineseCapabilityPageData } from "../../components/ChineseCapabilityPage";

export const metadata: Metadata = {
  title: "鞋类质检与实测外箱装箱规范（25 双胶袋 17 kg / 12 双盒装）｜贝强鞋业",
  description: "查看泉州鞋厂人工质检与实测外箱数据：OPP 胶袋装 25 双/箱（69×59×33.5 cm，约 17 kg，0.1364 CBM，低于亚马逊 50 lb 限重省近半运费）或 12 双盒装，支持 FNSKU 贴标与直发国内货代仓。",
  alternates: {
    canonical: "https://www.beiqiang.online/zh/quality-packing/",
    languages: {
      en: "https://www.beiqiang.online/quality-packing/",
      "zh-CN": "https://www.beiqiang.online/zh/quality-packing/",
      "x-default": "https://www.beiqiang.online/quality-packing/",
    },
  },
};
const data: ChineseCapabilityPageData = {
  englishHref: "/quality-packing/",
  eyebrow: "车间品控与实测出口箱规",
  title: "先说清怎么检查，再安排装箱。",
  introduction: "头程运费与尺码退货率直接决定鞋类利润。每批大货出厂前均按封样执行人工质检、实测 cm 内长复核、海运级耐温耐水解胶合检查，并按亚马逊 FBA、海外独立站仓或传统批发需求精准装箱。",
  primaryCta: "确认装箱与贴标方案",
  proofLabel: "实景质检与实测箱规",
  proofTitle: "25 双省泡胶袋装（约 17 kg）或 12 双零售盒装",
  proofCopy: "实测飞织/休闲鞋 OPP 胶袋装标准外箱为 69×59×33.5 cm（每箱 25 双，整箱毛重约 17 kg，体积 0.1364 CBM），远低于亚马逊 FBA 50 lb / 22 kg 限重，泡重体积约为 12 双盒装（约 64×44×36 cm，9–12 kg）的一半，大幅帮中小卖家压低首单头程成本。",
  images: [
    { src: "/factory-video-stills/shoe-packing.webp", alt: "质检工位上的操作人员", caption: "人工全检与胶合核查" },
    { src: "/factory-video-stills/packing-preparation.webp", alt: "发货区的整齐鞋箱", caption: "出口外箱备货区" },
    { src: "/factory-video-stills/assembly-line.webp", alt: "车间内的制鞋工位", caption: "成型与后整理产线" },
  ],
  stepsTitle: "大货出厂前重点把关这 4 步",
  steps: [
    {
      title: "对照封样核验做工与胶合强度",
      copy: "逐双检查左右脚对称度、车线平整度、Logo 位置与前掌鞋头包边胶合，选用耐高温耐水解胶水以应对海运货柜高温高湿环境。",
    },
    {
      title: "实测 cm 内长与尺码配比核对",
      copy: "按 EU 尺码核对实测鞋垫内长（cm）以降低电商尺码退货，再逐色逐码分拣清点双数，确保与装箱单严丝合缝。",
    },
    {
      title: "25 双省泡胶袋装或 12 双盒装",
      copy: "跨境电商首选带窒息警示语 OPP 胶袋 + FNSKU/UPC 贴标（25 双/箱，69×59×33.5 cm，约 17 kg，0.1364 CBM；50/100/250 双分别对应 2/4/10 箱）；如需鞋盒，50 双起支持中性盒贴标免版费，300–500 个起做专版彩盒（12 双/箱）。",
    },
    {
      title: "外箱称重刷唛与货代仓交货",
      copy: "五层瓦楞出口外箱核对称重并刷印款号、尺码与毛重唛头，直发中国境内任意指定货代仓，或按目的地与总箱数核实国际空海运方案。",
    },
  ],
  confirmedTitle: "贝强实测出口外箱参考基准",
  confirmed: [
    "OPP 胶袋装标准箱：25 双/箱 · 69×59×33.5 cm · 毛重约 17 kg · 0.1364 CBM（低于亚马逊 50 lb 限重，体积省近半）",
    "鞋盒装参考箱规：12 双/箱 · 约 64×44×36 cm · 毛重 9–12 kg（按鞋款略有差异）",
    "单双参考克重（EU 41/42）：飞织轻量套脚/步行鞋 420–520 g/双；厚底休闲运动鞋 550–680 g/双",
    "跨境合规配合：支持贴 FNSKU/UPC 条码、窒息警示袋、定制吊牌及 FBA/海外仓外箱唛头",
  ],
  confirmTitle: "下单前建议一并明确",
  confirm: [
    "检查标准与容差（含海运耐温粘合与内长核查要求）",
    "包装方式：25 双胶袋装，或 12 双中性盒/专版彩盒装",
    "各箱配码方式（单码整箱或混码配箱）与条码/箱唛文件",
    "中国境内指定货代仓入仓要求，或目的港国际货运询价信息",
  ],
  closingTitle: "有亚马逊 FBA 贴标规范或自有验货清单？",
  closingCopy: "询价时可先说明，提交后凭询盘编号和私密查询码上传附件，或直接发邮件/WhatsApp 对接装箱明细。",
};
export default function ChineseQualityPackingPage() { return <ChineseCapabilityPage data={data} />; }
