import type { Metadata } from "next";
import PrivateLabelConceptStudio from "../../components/PrivateLabelConceptStudio";
import ChineseSiteFooter from "../../components/ChineseSiteFooter";
import ChineseSiteHeader from "../../components/ChineseSiteHeader";

export const metadata: Metadata = {
  title: "鞋类私标与定制标识工作台｜贝强鞋业",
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
        <p className="eyebrow">私标买家工具</p>
        <h1>把一款真实鞋型变成更清楚的品牌需求。</h1>
        <p>
          选择基础鞋款，加入 Logo 或品牌文字，标记期望位置。把鞋款、标识和包装要求带入询价，供工厂评估打样工艺。量产规格以双方确认的实物样品为准。
        </p>
      </section>
      <section className="section concept-studio">
        <PrivateLabelConceptStudio locale="zh" />
      </section>
      <section className="concept-process">
        <article>
          <span>01</span>
          <h2>选择真实依据</h2>
          <p>从当前已整理的产品款号开始，不使用无法识别的空泛参考。</p>
        </article>
        <article>
          <span>02</span>
          <h2>记录买家目标</h2>
          <p>说明图稿状态、期望位置和备注，但不把目标写成已经可生产。</p>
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
