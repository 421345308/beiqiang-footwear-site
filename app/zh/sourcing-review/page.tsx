import type { Metadata } from "next";
import ChineseSiteFooter from "../../components/ChineseSiteFooter";
import ChineseSiteHeader from "../../components/ChineseSiteHeader";
import SourcingReviewForm from "../../components/SourcingReviewForm";

export const metadata: Metadata = { title: "鞋款选型与定制咨询｜贝强鞋业", description: "还没选好鞋款？提供销售市场、参考款和大致数量，咨询贝强的选款、定制可行性、样品与报价安排。", alternates: { canonical: "https://www.beiqiang.online/zh/sourcing-review/", languages: { en: "https://www.beiqiang.online/sourcing-review/", "zh-CN": "https://www.beiqiang.online/zh/sourcing-review/", "x-default": "https://www.beiqiang.online/sourcing-review/" } } };

export default function ChineseSourcingReviewPage() { return <main>
  <ChineseSiteHeader englishHref="/sourcing-review/" />
  <section className="finder-hero sourcing-review-hero"><h1>找鞋款或发参考</h1><p>告诉我们卖给谁、想找什么款式，以及大致数量。有参考链接，可以写进需求里。</p><a className="button" href="#sourcing-review-form">填写找款需求</a></section>
  <section className="section sourcing-review-layout">
    <aside><p className="eyebrow">提交后怎么推进</p><h2>我们怎样帮您挑款、改样和核价</h2>
      <ol><li><strong>了解您的要求</strong><span>先按市场、鞋型、尺码和数量筛一遍现款，再和您讨论接近的款式或需要改样的地方。</span></li>
      <li><strong>沟通候选款和修改</strong><span>有合适的现款时，我们会挑出 2 至 4 款供您比较。来图开发会先看鞋底、楦型和用料，再确认打样做法。</span></li>
      <li><strong>确认样品或报价安排</strong><span>一起补齐所需资料，在您决定之前说清费用、时间和下一步。</span></li></ol>
      <small>提交后即可咨询，无需下单，参考图片可在私密询盘页补充。我们会书面确认供货、定制、价格和交期。如图稿需要保密，可先约定保密条款。</small>
    </aside>
    <SourcingReviewForm locale="zh" />
  </section><ChineseSiteFooter />
</main>; }
