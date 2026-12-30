const siteUrl = "https://www.beiqiang.online";

const videoChapters = {
  en: [
    ["Working-site exterior in Quanzhou", 0, 8],
    ["Material cutting preparation", 8, 30],
    ["Organized component racks", 30, 40],
    ["Stitching and upper construction", 40, 63],
    ["Finished-shoe storage and order staging", 63, 85],
    ["Upper finishing on the last", 85, 100],
    ["Production-line handling and pair checking", 100, 125],
    ["Shoe-box packing preparation", 125, 133],
    ["Line handling and finishing work", 133, 160],
    ["Equipment-assisted finishing", 160, 180],
  ],
  zh: [
    ["泉州厂区外景", 0, 8],
    ["材料裁切准备", 8, 30],
    ["鞋材分区摆放", 30, 40],
    ["车缝与鞋面制作", 40, 63],
    ["成品入库与订单备货", 63, 85],
    ["鞋面上楦整理", 85, 100],
    ["车间生产线与配对检查", 100, 125],
    ["鞋盒包装准备", 125, 133],
    ["生产线整理工作", 133, 160],
    ["设备辅助整理", 160, 180],
  ],
} as const;

export function factoryVideoSchema(locale: "en" | "zh" = "en") {
  const zh = locale === "zh";
  const watchPageUrl = `${siteUrl}${zh ? "/zh/factory/" : "/factory/"}`;
  const transcript = zh
    ? "00:00 场地外景；00:08 材料裁切准备；00:30 部件整理；00:40 车缝与鞋面制作；01:03 成品鞋存放；01:25 鞋面整理；01:40 车间生产线与配对检查；02:05 鞋盒包装准备；02:13 生产线整理；02:40 设备辅助整理。"
    : "00:00 working-site exterior; 00:08 material cutting preparation; 00:30 component organization; 00:40 stitching and upper construction; 01:03 finished-shoe storage; 01:25 upper finishing; 01:40 line handling and pair checking; 02:05 shoe-box packing preparation; 02:13 line finishing work; 02:40 equipment-assisted finishing.";
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: zh
      ? "贝强鞋业泉州工厂与制鞋生产流程实拍"
      : "Beiqiang Footwear Quanzhou Factory & Production Workflow Tour",
    description: zh
      ? "展示贝强鞋业场地外景、材料准备、鞋面车缝、车间生产线、鞋品检查与包装准备的3分钟实拍视频，配有英文旁白、原创背景音乐及中英文同步字幕。"
      : "A three-minute tour of Beiqiang Footwear showing the working-site exterior, material preparation, upper stitching, line handling, shoe checking and packing preparation in Quanzhou, China, with English narration, original background music and synchronized captions.",
    thumbnailUrl: [`${siteUrl}/videos/beiqiang-factory-tour-poster.jpg`],
    contentUrl: `${siteUrl}/videos/beiqiang-factory-tour.mp4`,
    embedUrl: watchPageUrl,
    encodingFormat: "video/mp4",
    width: 1280,
    height: 720,
    uploadDate: "2026-09-03T00:00:00+08:00",
    duration: "PT3M",
    isFamilyFriendly: true,
    inLanguage: zh ? "zh-CN" : "en",
    publisher: {
      "@type": "Organization",
      name: "Quanzhou Beiqiang Footwear & Apparel Co., Ltd.",
      url: `${siteUrl}/`,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/brand/logo-512.png`,
        width: 512,
        height: 512,
      },
    },
    hasPart: videoChapters[locale].map(([name, startOffset, endOffset]) => ({
      "@type": "Clip",
      name,
      startOffset,
      endOffset,
      url: `${watchPageUrl}#t=${startOffset}`,
    })),
    transcript,
  };
}
