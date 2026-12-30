"use client";

import { useEffect } from "react";
import InquiryForm from "./InquiryForm";
import { trackEvent } from "../lib/tracking";
import type { Product } from "../data/products";
import { useProductColour } from "./ProductColourOptions";
import ProductAlibabaLink from "./ProductAlibabaLink";

type ProductInquiryProps = {
  product: Product;
  locale?: "en" | "zh";
  code: string;
  label: string;
  productName: string;
  alibabaProductId?: string;
};

export default function ProductInquiry({ product, code, label, productName, alibabaProductId, locale = "en" }: ProductInquiryProps) {
  const { colour } = useProductColour(product);
  const zh = locale === "zh";
  const context = `${code.toLowerCase()}_inquiry`;

  useEffect(() => {
    trackEvent("product_view", { context: "product", styleCode: code });
  }, [code]);

  const brief = `Hello Beiqiang, I am interested in ${code} ${productName}.${colour ? ` Requested colour: ${colour.name}.` : ""} Please share 2-pair sample cost (1-5d dispatch) or 50-100 pair Logo OEM FOB quotation.`;
  const whatsappHref = `https://wa.me/8618959805256?text=${encodeURIComponent(brief)}`;
  const emailHref = `mailto:sales@beiqiang.online?subject=${encodeURIComponent(`${code} sample / OEM quotation request`)}&body=${encodeURIComponent(brief)}`;

  return (
    <div className="product-inquiry-grid">
      <div className="product-inquiry-copy">
        <h2>{zh ? "咨询样品与贴牌报价" : "Samples & OEM quotation"}</h2>
        <p>
          {zh
            ? "留下邮箱或 WhatsApp 及目标数量，泉州厂方 24 小时内直复现款色码、2 双拿样费与 50–100 双加 Logo FOB 报价。"
            : "Leave your email or WhatsApp and order route — our Quanzhou factory replies within 24 hours with ready-stock colours, 2-pair sample cost and 50–100 pair OEM FOB tiers."}
        </p>
        <div className="direct-contact-card" aria-label={zh ? "工厂负责人直联" : "Direct factory contact"}>
          <strong>{zh ? "佘培强 · 工厂负责人" : "She Peiqiang (佘培强) · Factory Owner"}</strong>
          <span>{zh ? "泉州贝强鞋服有限公司 · 中国福建泉州" : "Quanzhou Beiqiang Footwear & Apparel Co., Ltd. · Quanzhou, Fujian, China"}</span>
        </div>
        <div className="contact-links" aria-label={`Contact Beiqiang Footwear about ${code}`}>
          <a className="button button-light" href={whatsappHref} target="_blank" rel="noreferrer" onClick={() => trackEvent("whatsapp_click", { context, styleCode: code })}>
            {zh ? "WhatsApp 直联咨询" : "Chat on WhatsApp"} · {code}
          </a>
          <a className="contact-text-link" href={emailHref} onClick={() => trackEvent("email_click", { context, styleCode: code })}>
            Email sales@beiqiang.online
          </a>
          <ProductAlibabaLink className="contact-trust-note" code={code} productId={alibabaProductId} locale={locale} />
        </div>
      </div>
      <InquiryForm styleCode={code} styleLabel={label} context="product" locale={locale} selectedColour={colour?.name || ""} />
    </div>
  );
}
