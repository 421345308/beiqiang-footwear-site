import type { Metadata } from "next";
import "./globals.css";
import "./studio.css";
import "./europe.css";
import OptionalAnalytics from "./components/OptionalAnalytics";
import FirstPartyVisitBeacon from "./components/FirstPartyVisitBeacon";
import ConsentBanner from "./components/ConsentBanner";
import ContextContactDock from "./components/ContextContactDock";

export function generateMetadata(): Metadata {
  const origin = "https://www.beiqiang.online";
  return {
    metadataBase: new URL(`${origin}/`),
    verification: { google: "XgyFSK5TBQEyEvk9oQYhXO35Wl_W7hznbBXK9J6g_GM" },
    title: "Wide-Toe Flyknit Shoe Factory | 50-Pair Logo MOQ, $8–$15 FOB",
    description: "Quanzhou direct shoe factory (est. 2015): wide-toe & flyknit shoes ($8–$15 FOB), 2-pair sample (1–5d), 50-pair logo MOQ (12–18d), $0 sole mold, 25-pair 17kg FBA carton.",
    alternates: { canonical: "https://www.beiqiang.online/", languages: { en: "https://www.beiqiang.online/", "zh-CN": "https://www.beiqiang.online/zh/", "x-default": "https://www.beiqiang.online/" } },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "48x48" },
        { url: "/favicon.svg", type: "image/svg+xml" },
        { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    },
    openGraph: {
      title: "Wide-Toe Flyknit Shoe Factory | 50-Pair Logo MOQ, $8–$15 FOB",
      description: "Quanzhou direct factory (est. 2015): 2-pair sample (1–5d), 50-pair logo OEM (12–18d), $0 sole mold, 25-pair 17kg (<50 lb) OPP FBA cartons.",
      type: "website",
      images: [{ url: new URL("/og.jpg", origin).toString(), width: 1536, height: 1024, alt: "Beiqiang Footwear factory supply" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Wide-Toe Flyknit Shoe Factory · 50-Pair Logo MOQ | Beiqiang",
      description: "2-pair sample in 1–5d, 50-pair logo OEM in 12–18d, $0 sole mold, 25-pair 17kg FBA carton.",
      images: [new URL("/og.jpg", origin).toString()],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const organizationData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Quanzhou Beiqiang Footwear & Apparel Co., Ltd.",
    legalName: "Quanzhou Beiqiang Footwear & Apparel Co., Ltd.",
    alternateName: ["Beiqiang Footwear", "泉州贝强鞋业服饰有限公司"],
    url: "https://www.beiqiang.online/",
    logo: { "@type": "ImageObject", url: "https://www.beiqiang.online/brand/logo-512.png", contentUrl: "https://www.beiqiang.online/brand/logo-512.png", width: 512, height: 512, caption: "Beiqiang Footwear" },
    image: "https://www.beiqiang.online/brand/logo-512.png",
    email: "sales@beiqiang.online",
    telephone: "+86 189 5980 5256",
    address: { "@type": "PostalAddress", streetAddress: "No. 26, Xitou, Pengshu Village, Majia Town, Luojiang District", addressLocality: "Quanzhou", addressRegion: "Fujian", postalCode: "362014", addressCountry: "CN" },
    contactPoint: [{ "@type": "ContactPoint", contactType: "sales", email: "sales@beiqiang.online", telephone: "+86 189 5980 5256", availableLanguage: ["en", "zh-CN"] }],
    // Layer-1 brand profiles. Append each URL here as the profile goes live so the
    // entity graph stays truthful - never list a profile that does not exist yet.
    sameAs: [
      "https://cn1576227362luzl.m.en.alibaba.com/",
      "https://www.youtube.com/@beiqiangfootwear",
    ],
  };

  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
  const clarityId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID?.trim();
  const rawAdsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim();
  const rawAdsLead = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL?.trim();
  const ga = gaId && /^G-[A-Z0-9]+$/.test(gaId) ? gaId : undefined;
  const clarity = clarityId && /^[a-z0-9]+$/i.test(clarityId) ? clarityId : undefined;
  const adsId = rawAdsId && /^AW-[0-9]+$/.test(rawAdsId) ? rawAdsId : undefined;
  const adsLeadLabel = rawAdsLead && /^[A-Za-z0-9_-]+$/.test(rawAdsLead) ? rawAdsLead : undefined;
  return <html lang="en"><head>
    <link rel="preload" href="/fonts/plus-jakarta-sans-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
    <link rel="preload" href="/fonts/inter-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
  </head><body>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationData) }} />
    {children}
    <div className="contact-stack">
      <ContextContactDock />
      <ConsentBanner providers={[ga && "Google Analytics 4", adsId && "Google Ads", clarity && "Microsoft Clarity"].filter(Boolean).join(" · ")} />
      <div id="mobile-product-actions" />
    </div>
    <FirstPartyVisitBeacon />
    {(ga || clarity || adsId) && <OptionalAnalytics ga={ga} clarity={clarity} adsId={adsId} adsLeadLabel={adsLeadLabel} />}
  </body></html>;
}
