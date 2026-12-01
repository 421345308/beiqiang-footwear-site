import type { Product } from "../data/products";
import { PUBLISHED_PRODUCT_CODES } from "../data/published-product-codes.ts";

export function getProductBuyingGuide(product: Product, locale: "en" | "zh" = "en") {
  const zh = locale === "zh";
  const kids = /kids/i.test(product.group);
  const wide = product.fitEvidence === "wide_toe_verified";
  const high = /high-top|high top/i.test(`${product.name} ${product.upper}`);
  const fleece = /fleece-lined/i.test(product.shortDescription);
  const slipOn = product.closure === "Slip-On";
  const moulded = product.collections.includes("clogs-and-vented-shoes") && slipOn;
  const mule = product.collections.includes("mule-shoes");
  const sandal = product.collections.includes("slide-sandals");
  const muleBuckle = mule && product.highlights.some((fact) => /buckle strap/i.test(fact));
  const adjustableBuckle = muleBuckle && product.highlights.some((fact) => /adjustment holes/i.test(fact));
  const suedeEffect = mule && /suede-effect/i.test(product.upper);
  const pairedSizes = Boolean(product.sizeNote?.startsWith("Each paired label"));
  const shape = pairedSizes
    ? (zh ? "本款采用双码标签，每组标签对应一个尺码选项。先核对鞋垫长度，再与目标市场尺码表匹配；不能按连续欧码直接换算。" : "Each paired size label is one size option. Check sample insole lengths against your market size chart; do not convert the labels as a continuous EU size run.")
    : mule
      ? (zh ? `本款采用包头后空结构。按本款标注尺码 ${product.size} 核对样品长度与脚背贴合。${suedeEffect ? "绒面效果不等于已确认材料成分。" : ""}` : `This mule has a closed toe and open heel. Check the listed ${product.size} sizes against sample length and instep fit.${suedeEffect ? " Suede-effect surfaces do not establish material composition." : ""}`)
    : sandal
      ? (zh ? "比较鞋面带、鞋底和脚趾位置，并用样品确认脚部贴合与行走时的固定情况。" : "Compare straps, sole shape and toe position, and check sample fit and foot hold while walking.")
    : kids
    ? (zh ? "先对照您所销售的儿童鞋尺码表，不要只凭EU码数推算适用年龄。" : "Compare the listed sizes with your own children's footwear size chart; do not infer an age range from EU sizes alone.")
    : wide
      ? (zh ? "这款为宽鞋头设计。选样时对照您自己的尺码表，比较同码样品的前掌空间；不同款式不能只看图片判断谁更宽。" : "This style has a wide toe box. Compare forefoot room in same-size samples against your own size guide; photos alone cannot establish which style is wider.")
      : high
        ? (zh ? "这款是高帮结构。除了鞋底长度，也要看鞋口高度与穿脱方式是否符合您的产品定位。" : "This is a higher-cut style. Consider the collar height and how the shoe is put on, as well as the size range, when comparing it with your existing range.")
        : (zh ? "先比较穿脱方式、鞋型和尺码范围。鞋楦宽度和合脚性需要看样，不能从针织或弹力鞋面推断。" : "Compare the fastening, silhouette and size range first. Knit or stretch uppers do not by themselves establish last width or fit; check a sample.");
  const checks = [
    mule
      ? (zh ? `贴合：核对前掌与脚背空间，以及行走时脚掌的固定情况。${adjustableBuckle ? "检查搭扣调节孔。" : muleBuckle ? "检查搭扣结构。" : ""}` : `Fit: check forefoot and instep space and foot hold during walking.${adjustableBuckle ? " Check the buckle adjustment holes." : muleBuckle ? " Check the buckle strap." : ""}`)
      : sandal
        ? (zh ? "穿着：检查鞋面带或夹趾处的接触、脚底位置及行走时的固定情况。" : "Wear: check strap or toe-post contact, foot position and hold while walking.")
      : moulded
        ? (zh ? "结构：核对所选款式的后跟带或包跟结构、开孔位置与穿脱空间；仿鞋带装饰不作为可调系带。" : "Construction: check the selected style's heel strap or covered heel, openings and entry space. Moulded lace-look details are not adjustable laces.")
      : product.closure === "Dial"
        ? (zh ? "旋钮：检查收紧、释放和鞋带穿线路径，并结合样品确认穿脱与贴合情况。" : "Dial: check tightening, release and cord routing, and assess entry and fit on a sample.")
      : product.closure === "Zip-Up"
        ? (zh ? "拉链：检查启闭、鞋口空间及内侧接缝，确认穿着时的贴合情况。" : "Zipper: check operation, entry space and inner seams against sample fit.")
      : product.closure === "Hook & Loop"
        ? (zh ? "搭扣：检查魔术贴的开合、调节范围及试穿时的固定情况。" : "Hook-and-loop straps: check fastening, adjustment and foot hold on the sample.")
      : product.closure === "Toggle"
        ? (zh ? "抽绳扣：检查锁扣开合、绳带调节范围及试穿时的固定情况。" : "Toggle cord: check the lock, adjustment range and foot hold on the sample.")
      : slipOn
      ? (zh ? "穿脱：用计划采购的尺码试穿，检查鞋口是否好穿、后跟是否容易滑动。" : "Entry and hold: try the intended size and check how it goes on and whether the heel slips.")
      : (zh ? "系带：检查鞋带调节范围，以及系好后鞋面和后跟的贴合情况。" : "Lacing: check the adjustment range and how the upper and heel hold when the laces are tied."),
    fleece
      ? (zh ? "内里：确认收到的是普通还是加绒版本，并核对所选颜色；不要把两种版本当作同一配置。" : "Lining: confirm whether the sample is the standard or fleece-lined version, and check the selected color. Treat them as separate specifications.")
      : (zh ? "实物：核对鞋面、内里、鞋底和接缝；图片无法替代脚感与做工检查。" : "Construction: check the upper, lining, sole and seams in person. Photos cannot substitute for assessing feel and finish."),
    zh ? "留样：记下款号、尺码、颜色和需要修改的地方。确认后以样品及书面规格作为大货对照。" : "Keep a reference: record the style, size, color and requested changes. Agree the sample and written specification before using them as the bulk-order reference.",
  ];
  return {
    shape,
    checks,
    order: zh
      ? `本款${product.size ? `尺码 ${product.size}，` : ""}提供${product.colors.length}种配色。询价时请提供颜色、尺码、数量及样品要求。`
      : `${product.size ? `Size range ${product.size}; ` : ""}${product.colors.length} color options. Include colors, sizes, quantities and sample requirements in your inquiry.`,
  };
}

/** Relevance for comparison, not a recommendation based on sales or verified fit. */
export function getRelatedProducts(product: Product, candidates: Product[], limit = 3): Product[] {
  if (!PUBLISHED_PRODUCT_CODES.has(product.code)) return [];
  const kids = /kids/i.test(product.group);
  const wide = product.fitEvidence === "wide_toe_verified";
  const isMouldedOrMule = (item: Product) => item.collections.includes("mule-shoes") || (item.collections.includes("clogs-and-vented-shoes") && item.closure === "Slip-On");
  return candidates
    .filter((candidate) => PUBLISHED_PRODUCT_CODES.has(candidate.code)
      && candidate.code !== product.code
      && isMouldedOrMule(candidate) === isMouldedOrMule(product)
      && /kids/i.test(candidate.group) === kids
      && (!wide || candidate.fitEvidence === "wide_toe_verified")
      && (kids || candidate.closure === product.closure || candidate.collections.some((group) => product.collections.includes(group))))
    .map((candidate) => ({
      product: candidate,
      score: (candidate.group === product.group ? 4 : 0)
        + (candidate.closure === product.closure ? 3 : 0)
        + (candidate.size === product.size ? 2 : 0)
        + candidate.collections.filter((group) => product.collections.includes(group)).length,
    }))
    .sort((a, b) => b.score - a.score || a.product.code.localeCompare(b.product.code))
    .slice(0, Math.max(0, limit))
    .map(({ product: candidate }) => candidate);
}
