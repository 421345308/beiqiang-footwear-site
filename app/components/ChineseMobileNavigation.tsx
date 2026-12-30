"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import CollectionMenu from "./CollectionMenu";
import { createPortal } from "react-dom";
import LanguageSelector from "./LanguageSelector";
import { trackEvent } from "../lib/tracking";

const shopping = [
  ["中文首页", "/zh/"],
  ["全部产品目录", "/zh/products/"],
  ["B2B采购选款助手", "/zh/product-finder/"],
  ["PDF 产品册", "/zh/line-sheet/"],
] as const;

const links = [
  ["亚马逊 FBA 与独立站快反供货", "/zh/solutions/amazon-fba-shopify-shoe-supplier/"],
  ["男士商务飞织牛津鞋批发 OEM", "/zh/solutions/mens-knit-dress-oxford-shoes-wholesale/"],
  ["防泼水久站工作鞋一脚蹬 OEM", "/zh/solutions/water-repellent-standing-work-shoes-oem/"],
  ["成本与起订量指南（50–300 双）", "/zh/resources/china-flyknit-shoe-manufacturing-cost-moq-guide/"],
  ["采购知识与清单", "/zh/resources/"],
  ["步行鞋批发方案", "/zh/solutions/wholesale-walking-shoes/"],
  ["品牌贴牌步行鞋方案", "/zh/solutions/private-label-walking-shoes/"],
  ["Logo概念工作台", "/zh/private-label-concept/"],
  ["OEM针织鞋开发", "/zh/solutions/oem-knit-shoes/"],
  ["工厂实拍", "/zh/factory/"],
  ["检查与包装", "/zh/quality-packing/"],
  ["OEM / ODM", "/zh/oem-odm/"],
  ["样品与订单流程", "/zh/sample-order-process/"],
  ["B2B采购指南", "/zh/buyer-guide/"],
  ["联系我们", "/zh/request-quote/"],
  ["查询项目进度", "/zh/inquiry-status/"],
  ["隐私说明", "/zh/privacy/"],
] as const;

export default function ChineseMobileNavigation({ englishHref = "/" }: { englishHref?: string }) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const trigger = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    function onKeyDown(event: KeyboardEvent) { if (event.key === "Escape") setOpen(false); }
    document.addEventListener("keydown", onKeyDown);
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener("keydown", onKeyDown); trigger?.focus(); };
  }, [open]);
  function follow(label: string) { setOpen(false); trackEvent("mobile_nav_link", { context: "site_header_zh", linkType: label }); }
  return <div className="mobile-navigation"><button ref={triggerRef} className="mobile-menu-trigger" type="button" aria-expanded={open} aria-controls="mobile-buyer-menu-zh" aria-label={open ? "关闭采购菜单" : "打开采购菜单"} onClick={() => { setOpen((value) => !value); if (!open) trackEvent("mobile_nav_open", { context: "site_header_zh" }); }}><span /><span /><span /></button>{open && createPortal(<div className="mobile-menu-layer"><button className="mobile-menu-backdrop" type="button" aria-label="关闭采购菜单" onClick={() => setOpen(false)} /><div ref={dialogRef} id="mobile-buyer-menu-zh" className="mobile-menu-drawer" role="dialog" aria-modal="true" aria-labelledby="mobile-menu-title-zh"><header><div><small>贝强鞋业 B2B</small><h2 id="mobile-menu-title-zh">采购菜单</h2></div><button type="button" aria-label="关闭采购菜单" onClick={() => setOpen(false)}>×</button></header><div className="mobile-menu-scroll"><section className="mobile-language-choice"><LanguageSelector locale="zh" alternateHref={englishHref} /></section><section>
        <h3>产品选款</h3>
        <nav aria-label="中文产品选款">
          {shopping.map(([label, href]) => (
            <Link key={href} href={href} onClick={() => follow(label)}>
              <span>{label}</span><b aria-hidden="true">→</b>
            </Link>
          ))}
        </nav>
      </section>
      <CollectionMenu locale="zh" onSelect={follow} />
      <section><h3>采购与联系</h3><nav aria-label="中文采购导航">{links.map(([label, href]) => <Link key={href} href={href} onClick={() => follow(label)}><span>{label}</span><b aria-hidden="true">→</b></Link>)}</nav></section><section className="mobile-menu-contact"><h3>联系贝强</h3><a href="https://wa.me/8618959805256" target="_blank" rel="noreferrer" onClick={() => follow("whatsapp")}>WhatsApp +86 189 5980 5256</a><a href="mailto:sales@beiqiang.online" onClick={() => follow("email")}>sales@beiqiang.online</a><p>大货订单前逐项确认样品、规格与商业条款。</p></section></div></div></div>, document.body)}</div>;
}
