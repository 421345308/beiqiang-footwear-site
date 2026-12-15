"use client";

import { factoryOrders } from "../data/factory-orders";
import Link from "next/link";
import { useMemo, useState } from "react";
import { buildFactoryReviewPackText } from "../lib/factory-review-pack";
import { printWithBodyClass } from "../lib/print-mode";

export default function FactoryReviewPack({ productCount, locale = "en" }: { productCount: number; locale?: "en" | "zh" }) {
  const zh = locale === "zh";
  const [message, setMessage] = useState("");
  const reviewText = useMemo(() => buildFactoryReviewPackText(productCount, locale), [productCount, locale]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(reviewText);
      setMessage(zh ? "供应商评审简报已复制，可发给采购团队。" : "Supplier-review brief copied for your buying team.");
    } catch {
      setMessage(zh ? "浏览器未允许自动复制；可展开简报后手动选择文字。" : "Copy was blocked. Open the brief and select the text manually.");
    }
  }

  function print() {
    try {
      printWithBodyClass("factory-review-pack-printing");
    } catch {
      setMessage(zh ? "浏览器未能打开打印，请使用复制功能保存简报。" : "Printing was unavailable. Use copy to save the brief instead.");
    }
  }

  const now = zh
    ? ["自有厂房与车间、成品质检与装箱实景", "常备款式的实拍、款号与规格", "寄样、报价、大货生产与发运流程", "邮件、WhatsApp 和阿里巴巴国际站联系方式"]
    : ["Real working-area, footwear handling, checking and packing media", "Current product galleries, source-model references and style-level details", "Sample, quotation, order-preparation and fulfillment collaboration paths", "Email, WhatsApp and Alibaba.com contact routes"];
  const later = zh
    ? ["准确材料、结构、尺码与颜色组合", "样品可行性、范围、费用与时间", "MOQ、价格、包装、交期与贸易条款", "按目标市场核对所需资质和检测文件"]
    : ["Exact materials, construction, size and color matrix", "Sample feasibility, scope, cost and timing", "MOQ, price, packing, lead time and trade terms", "Availability of buyer-named company, compliance or test documents"];
  const checklist = zh
    ? ["目标市场与销售渠道", "参考款、图片或现有网站款号", "预计样品与大货数量", "尺码、颜色、Logo与包装方向", "目的地、目标时间及指定审核文件"]
    : ["Target market and sales channel", "Reference style, image or current website code", "Expected sample and bulk quantity", "Size, color, logo and packing direction", "Destination, target timing and named review documents"];

  return <section className="section factory-review-pack" aria-labelledby={`factory-review-pack-title-${locale}`}>
    <header className="factory-review-pack-heading">
      <div>
        <p className="eyebrow">{zh ? "采购团队资料" : "BUYING-TEAM SUPPLIER REVIEW"}</p>
        <h2 id={`factory-review-pack-title-${locale}`}>{zh ? "给采购团队的工厂简报" : "Bring a checkable factory brief into your sourcing meeting."}</h2>
        <p>{zh ? "把工厂概况、常备鞋款和起订条件一起带回采购会议。选定款式后，我们再逐项核对材料、色码、报价和交期。" : "Review what is visible now, then list what your specific project still needs confirmed. Your team should not have to infer factory capability from a product wall or scattered messages."}</p>
      </div>
      <div className="factory-review-pack-actions">
        <a className="button" href="/downloads/beiqiang-own-factory-knit-widetoe-catalog-2026.pdf" target="_blank" rel="noreferrer">{zh ? "下载 4 页实拍画册 PDF" : "Download 4-page PDF catalog"}</a>
        <button type="button" onClick={() => void copy()}>{zh ? "复制评审简报" : "Copy review brief"}</button>
        <button type="button" onClick={print}>{zh ? "打印 / 保存PDF" : "Print / save PDF"}</button>
      </div>
    </header>

    <div className="factory-review-snapshot">
      <article><small>{zh ? "供应商" : "SUPPLIER"}</small><strong>{zh ? "泉州贝强鞋业服饰有限公司" : "Quanzhou Beiqiang Footwear & Apparel Co., Ltd."}</strong><span>{zh ? "中国福建泉州｜鞋类OEM/ODM与批发" : "Quanzhou, Fujian, China | Footwear OEM/ODM and wholesale"}</span></article>
      <article><small>{zh ? "常备选款目录" : "ONLINE CATALOGUE"}</small><strong>{zh ? "全品类休闲鞋在线选款" : "Curated Casual Footwear Range"}</strong><span>{zh ? "现货持续上新，支持来图来样开发" : "Updated regularly · custom OEM/ODM welcome"}</span></article>
      <article><small>{zh ? "适合的买家" : "BUYER FIT"}</small><strong>{zh ? "进口、批发、电商与品牌团队" : "Import, wholesale, ecommerce and brand teams"}</strong><span>{zh ? "批发选款、现货试单与品牌定制" : "Reviewed project by project"}</span></article>
    </div>

    <div className="factory-review-columns">
      <article><p className="eyebrow eyebrow-light">{zh ? "工厂资料" : "AVAILABLE NOW"}</p><h3>{zh ? "工厂与产品实拍" : "Review visible materials"}</h3><ul>{now.map((item) => <li key={item}>{item}</li>)}</ul></article>
      <article><p className="eyebrow">{zh ? "按项目确认" : "PROJECT CONFIRMATION"}</p><h3>{zh ? "收到需求后逐项核对" : "Confirm after the brief"}</h3><ul>{later.map((item) => <li key={item}>{item}</li>)}</ul></article>
      <article><p className="eyebrow">{zh ? "买家准备清单" : "BUYER CHECKLIST"}</p><h3>{zh ? "首次沟通请带上这些资料" : "Bring these to the first review"}</h3><ul>{checklist.map((item) => <li key={item}>{item}</li>)}</ul></article>
    </div>

    <details className="factory-review-text"><summary>{zh ? "展开可复制的完整简报" : "Open the complete copyable brief"}</summary><pre>{reviewText}</pre></details>
    <div className="factory-review-pack-footer">
      <p>{factoryOrders[locale].confirmation}</p>
      <div className="hero-actions"><Link className="button" href={zh ? "/zh/request-quote/" : "/request-quote/"}>{zh ? "提交采购需求" : "Send a sourcing brief"}</Link><a className="text-link" href="mailto:sales@beiqiang.online">sales@beiqiang.online</a></div>
    </div>
    <p className="factory-review-pack-message" aria-live="polite">{message}</p>
  </section>;
}
