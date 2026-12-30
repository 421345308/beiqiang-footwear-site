"use client";

import { useRef, useState } from "react";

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
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  function startPlayback() {
    setStarted(true);
    const el = videoRef.current;
    if (el) {
      void el.play().catch(() => undefined);
    }
  }

  return (
    <figure className={`factory-evidence-video${compact ? " factory-evidence-video-compact" : ""}`}>
      <div className="factory-video-stage">
        <video
          ref={videoRef}
          controls
          playsInline
          preload="none"
          onPlay={() => setStarted(true)}
          {...(lazy ? { loading: "lazy", width: 1280, height: 720 } : {})}
          poster={fullTour ? "/videos/beiqiang-factory-tour-poster.jpg" : "/videos/beiqiang-factory-proof-poster.jpg"}
          aria-label={zh ? "贝强泉州厂区与制鞋车间实拍，英文配音，中英双语字幕" : "Beiqiang footwear working-area and production footage with English narration and synchronized captions"}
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
        </video>
        {!started && (
          <button
            type="button"
            className="factory-video-play-overlay"
            onClick={startPlayback}
            aria-label={zh ? "播放泉州工厂实拍导览" : "Play Quanzhou factory tour video"}
          >
            <span className="factory-video-play-circle" aria-hidden="true">▶</span>
            <span className="factory-video-play-label">
              {fullTour ? (zh ? "播放 3 分钟泉州工厂实拍" : "Play 3-Min Quanzhou Factory Tour") : (zh ? "播放 35 秒车间预览" : "Play 35-Sec Workshop Preview")}
            </span>
          </button>
        )}
      </div>
      <figcaption>
        <strong>{zh ? "工厂实拍" : "Quanzhou factory footage"}</strong>
        <span>
          {fullTour
            ? (zh ? "3 分钟泉州工厂实拍导览 · 英文配音 · 中英双语字幕" : "3-minute Quanzhou factory tour · English narration · synchronized EN/ZH captions")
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
          <p>{zh ? "以上为泉州自有车间实拍片段，具体款式的工艺与材料配置将按单款需求确认。" : "Footage from our Quanzhou production floor; exact construction and material specifications are confirmed per style."}</p>
        </details>
      ) : null}
    </figure>
  );
}
