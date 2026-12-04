import Link from "next/link";
import ChineseMobileNavigation from "./ChineseMobileNavigation";
import QuoteListLink from "./QuoteListLink";
import DesktopBuyerNavigation from "./DesktopBuyerNavigation";

export default function ChineseSiteHeader({ englishHref = "/" }: { englishHref?: string }) {
  return <><div className="top-note"><span>泉州源头鞋厂直供 · 始于 2015 年</span><span>OEM / ODM · 品牌定制 · 鞋类批发</span></div><header className="site-header"><Link className="brand" href="/zh/" aria-label="贝强鞋业中文首页"><span className="brand-mark">BQ</span><span><strong>BEIQIANG</strong><small>泉州源头鞋厂</small></span></Link><DesktopBuyerNavigation locale="zh" alternateHref={englishHref} /><QuoteListLink locale="zh" /><ChineseMobileNavigation englishHref={englishHref} /></header></>;
}
