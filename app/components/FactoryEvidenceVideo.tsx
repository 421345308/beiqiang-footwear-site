type FactoryEvidenceVideoProps = {
  compact?: boolean;
  locale?: "en" | "zh";
  lazy?: boolean;
};

const chapters = {
  en: [
    ["00:00", "Working-site exterior in Quanzhou"],
    ["00:08", "Material cutting preparation"],
    ["00:30", "Organized component racks"],
    ["00:40", "Stitching and upper construction"],
    ["01:03", "Finished-shoe storage and order staging"],
    ["01:25", "Upper finishing on the last"],
    ["01:40", "Production-line handling and pair checking"],
    ["02:05", "Shoe-box packing preparation"],
    ["02:13", "Line handling and finishing work"],
    ["02:40", "Equipment-assisted finishing"],
  ],
  zh: [
    ["00:00", "泉州厂区外景"],
    ["00:08", "材料裁切准备"],
    ["00:30", "鞋材分区摆放"],
    ["00:40", "车缝与鞋面制作"],
    ["01:03", "成品入库与订单备货"],
    ["01:25", "鞋面上楦整理"],
    ["01:40", "车间生产线与配对检查"],
    ["02:05", "鞋盒包装准备"],
    ["02:13", "生产线整理工作"],
    ["02:40", "设备辅助整理"],
  ],
} as const;

export default function FactoryEvidenceVideo({ compact = false, locale = "en", lazy = false }: FactoryEvidenceVideoProps) {
  const zh = locale === "zh";
  const fullTour = !compact;
  return (
    <figure className={`factory-evidence-video${compact ? " factory-evidence-video-compact" : ""}`}>
      <video
        controls
        playsInline
        preload="none"
        {...(lazy ? { loading: "lazy", width: 1280, height: 720 } : {})}
        poster={fullTour ? "/videos/beiqiang-factory-tour-poster.jpg" : "/videos/beiqiang-factory-proof-poster.jpg"}
        aria-label={zh ? "贝强泉州厂区与制鞋车间实拍，英文配音，中英双语字幕" : "Beiqiang footwear working-area and production footage with English narration, original background music and synchronized captions"}
      >
        {fullTour ? (
          <>
            <source src="/videos/beiqiang-factory-tour.mp4" type="video/mp4" />
            <source src="/videos/beiqiang-factory-tour.webm" type="video/webm" />
            <track kind="captions" src="/videos/beiqiang-factory-tour.en.vtt" srcLang="en" label="English synchronized captions" default={!zh} />
            <track kind="captions" src="/videos/beiqiang-factory-tour.zh.vtt" srcLang="zh" label="中文同步字幕" default={zh} />
          </>
        ) : (
          <>
            <source src="/videos/beiqiang-factory-proof.webm" type="video/webm" />
            <source src="/videos/beiqiang-factory-proof.mp4" type="video/mp4" />
          </>
        )}
        Your browser does not support embedded video.
      </video>
      <figcaption>
        <strong>{zh ? "工厂实拍" : "Factory-side footage"}</strong>
        <span>
          {fullTour
            ? (zh ? "3 分钟泉州工厂实拍导览 · 英文配音 · 中英双语字幕" : "Full 3-minute Quanzhou factory tour · English narration · synchronized English and Chinese captions")
            : (zh ? "35 秒车间预览 · 到工厂页看 3 分钟完整导览" : "35-second preview · watch the full 3-minute tour on the factory page")}
        </span>
        {compact ? <a href={zh ? "/zh/factory/" : "/factory/"}>{zh ? "观看完整版 →" : "Watch full tour →"}</a> : null}
      </figcaption>
      {fullTour ? (
        <details className="factory-video-chapters">
          <summary>{zh ? "查看视频章节与场景说明" : "View video chapters and scene guide"}</summary>
          <ol>
            {chapters[locale].map(([time, label]) => <li key={time}><time>{time}</time><span>{label}</span></li>)}
          </ol>
          <p>{zh ? "以上为工厂产线实拍片段，具体款式的工艺与材料配置将按单款需求确认。" : "Scene descriptions cover only what is visible in this footage; they do not imply every style uses the same process or equipment."}</p>
        </details>
      ) : null}
    </figure>
  );
}
