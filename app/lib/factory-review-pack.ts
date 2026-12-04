import { factoryOrders } from "../data/factory-orders.ts";

export type FactoryReviewPackLocale = "en" | "zh";

export function buildFactoryReviewPackText(_productCount: number, locale: FactoryReviewPackLocale) {
  const order = factoryOrders[locale];
  const terms = [order.factory, order.facts, ...order.tiers.map(tier => `${tier.title} · ${tier.minimum}${locale === "zh" ? "。" : ". "}${tier.detail}`), order.delivery];
  if (locale === "zh") {
    return [
      "贝强鞋业｜采购团队工厂简报",
      "",
      "公司：泉州贝强鞋业服饰有限公司",
      "地点：中国福建省泉州市洛江区马甲镇彭殊村溪头26号（邮编 362014）",
      ...terms,
      "服务买家：进口商、批发商、Amazon/TikTok卖家、采购代理及品牌客户",
      "线上选款目录：覆盖日常休闲、透气针织、宽楦舒适等主力鞋型，现货持续上新，支持来图来样定制",
      "产品方向：舒适步行鞋、休闲步行鞋、轻量套脚鞋、透气针织/纺织鞋及相关休闲鞋",
      "",
      "可先查看的资料：",
      "- 自有厂房与车间、成品质检与装箱实景",
      "- 线上常备款式的实拍、款号与规格",
      "- 从核对样品与报价，到备货、装箱和发运的流程",
      "- 邮件、WhatsApp 和阿里巴巴国际站联系方式及下单渠道",
      "",
      "收到具体采购需求后确认：",
      "- 准确材料、结构、尺码和颜色组合",
      "- 样品可行性、范围、费用和时间",
      "- MOQ、价格、包装、交期和贸易条款",
      "- 核对目标市场所需的公司资质、合规和检测文件",
      "",
      "首次询价请注明销售市场、渠道、参考款或图片、预计双数、配色尺码、贴牌包装要求、收货地和交货时间。",
      "联系：shepeiqiang@gmail.com｜WhatsApp +86 189 5980 5256",
      "交易：规格和书面报价确认后，通过Alibaba Trade Assurance或双方签署合同推进。",
      "",
      order.confirmation,
    ].join("\n");
  }

  return [
    "Beiqiang Footwear | Buyer supplier-review brief",
    "",
    "Company: Quanzhou Beiqiang Footwear & Apparel Co., Ltd.",
    "Location: No. 26, Xitou, Pengshu Village, Majia Town, Luojiang District, Quanzhou, Fujian 362014, China",
    ...terms,
    "Buyer fit: importers, wholesalers, Amazon/TikTok sellers, sourcing agents and brand/private-label buyers",
    "Online catalogue: everyday casual, breathable knit and wide-toe styles updated regularly; custom OEM/ODM development available",
    "Product directions: comfort walking shoes, casual walking shoes, lightweight slip-ons, breathable knit/textile shoes and related casual footwear",
    "",
    "Available for review now:",
    "- Real working-area, footwear handling, checking and packing images and video",
    "- Current organized product galleries, source-model references and style-level public details",
    "- Sample, specification, quotation, order-preparation and fulfillment collaboration paths",
    "- Email, WhatsApp and Alibaba.com contact and formal transaction routes",
    "",
    "Confirmed after a specific sourcing brief:",
    "- Exact materials, construction, size and color matrix",
    "- Sample feasibility, scope, cost and timing",
    "- MOQ, price, packing, lead time and trade terms",
    "- Availability of any company, compliance or test documents named by the buyer",
    "",
    "Buyer next step: share the target market, sales channel, style reference or image, expected quantity, size/color plan, branding/packing, destination and target timing.",
    "Contact: shepeiqiang@gmail.com | WhatsApp +86 189 5980 5256",
    "Transaction: after specifications and written quotation are confirmed, proceed through Alibaba Trade Assurance or a signed bilateral contract.",
    "",
    order.confirmation,
  ].join("\n");
}
