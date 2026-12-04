import type { Metadata } from "next";
import PrivateLabelConceptStudio from "../../components/PrivateLabelConceptStudio";
import ChineseSiteFooter from "../../components/ChineseSiteFooter";
import ChineseSiteHeader from "../../components/ChineseSiteHeader";

export const metadata: Metadata = {
  title: "品牌贴牌鞋Logo概念工作台｜贝强鞋业",
  description:
    "选择真实鞋款，标记品牌标识位置，整理概念图和询价需求，交由工厂审核。",
  alternates: {
    canonical: "https://www.beiqiang.online/zh/private-label-concept/",
    languages: {
      en: "https://www.beiqiang.online/private-label-concept/",
      "zh-CN": "https://www.beiqiang.online/zh/private-label-concept/",
      "x-default": "https://www.beiqiang.online/private-label-concept/",
    },
  },
};

export default function ChinesePrivateLabelConceptPage() {
  return (
    <main>
      <ChineseSiteHeader englishHref="/private-label-concept/" />
      <section className="concept-hero">
        <p className="eyebrow">品牌贴牌买家工具</p>
        <h1>在鞋款上预览自己的品牌标识</h1>
        <p>
          选一款鞋，加上 Logo 或品牌名，标出想放的位置。把示意图带入询价，我们再一起确认工艺和打样做法。量产规格以双方确认的实物样品为准。
        </p>
      </section>
      <section className="section concept-studio">
        <PrivateLabelConceptStudio locale="zh" />
      </section>
      <section className="concept-process">
        <article>
          <span>01</span>
          <h2>先选一双基础款</h2>
          <p>选择目录中的款号，在对应鞋图上预览标位。</p>
        </article>
        <article>
          <span>02</span>
          <h2>记录买家目标</h2>
          <p>标明图稿版本和 Logo 位置，实际尺寸、材料和工艺在打样时确认。</p>
        </article>
        <article>
          <span>03</span>
          <h2>提交工厂审核</h2>
          <p>
            继续进入询价；需要时，在取得项目查询码后通过受保护项目上传下载的概念图。
          </p>
        </article>
      </section>
      <ChineseSiteFooter />
    </main>
  );
}
