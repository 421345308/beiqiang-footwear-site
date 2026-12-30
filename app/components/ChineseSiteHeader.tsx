import Link from "next/link";
import ChineseMobileNavigation from "./ChineseMobileNavigation";
import QuoteListLink from "./QuoteListLink";
import DesktopBuyerNavigation from "./DesktopBuyerNavigation";

export default function ChineseSiteHeader({ englishHref = "/" }: { englishHref?: string }) {
  return <><div className="top-note"><span>泉州源头鞋厂直供 · 始于 2015 年 · 50–100 双起贴牌 · 24 小时内回复</span><span>2 双现货试单 · 品牌定制 · 跨境快反供货</span></div><header className="site-header"><Link className="brand" href="/zh/" aria-label="贝强鞋业中文首页"><span className="brand-mark">BQ</span><span><strong>BEIQIANG</strong><small>泉州源头鞋厂</small></span></Link><DesktopBuyerNavigation locale="zh" alternateHref={englishHref} /><QuoteListLink locale="zh" /><ChineseMobileNavigation englishHref={englishHref} /></header></>;
}
