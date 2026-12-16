"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const PRIVATE_ROUTE_RE = /^\/(?:[a-z]{2}\/)?(?:admin|buyer-workspace|inquiry-status)(?:\/|$)/;
const BOT_UA_RE = /bot|crawl|spider|slurp|headless|lighthouse|pingdom|uptime|monitor/i;

function externalReferrerOrigin(): string {
  try {
    const ref = new URL(document.referrer);
    if (ref.origin !== window.location.origin && (ref.protocol === "https:" || ref.protocol === "http:")) {
      return ref.origin.slice(0, 200);
    }
  } catch { /* Direct visit */ }
  return "";
}

function sendAnonymousBeacon(event: "page_view" | "catalog_pdf_download" | "whatsapp_click", page: string, context: string) {
  const params = new URLSearchParams(window.location.search);
  const body = JSON.stringify({
    event,
    page: page.slice(0, 300),
    occurredAt: new Date().toISOString(),
    details: { context: context.slice(0, 80) },
    attribution: {
      utmSource: (params.get("utm_source") ?? "").trim().slice(0, 100),
      utmMedium: (params.get("utm_medium") ?? "").trim().slice(0, 100),
      utmCampaign: (params.get("utm_campaign") ?? "").trim().slice(0, 150),
      utmContent: (params.get("utm_content") ?? "").trim().slice(0, 150),
      utmTerm: (params.get("utm_term") ?? "").trim().slice(0, 150),
      landingPage: page.slice(0, 300),
      referrer: externalReferrerOrigin(),
    },
  });
  if (navigator.sendBeacon) {
    navigator.sendBeacon("/api/events", new Blob([body], { type: "application/json" }));
    return;
  }
  void fetch("/api/events", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => undefined);
}

/**
 * Strictly anonymous, cookie-free, zero-storage first-party hit counter.
 * Stores no cookies, localStorage, sessionStorage, user IDs, or personal data.
 */
export default function FirstPartyVisitBeacon() {
  const pathname = usePathname();
  const lastSent = useRef("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const ua = navigator.userAgent || "";
    if (BOT_UA_RE.test(ua)) return;
    const path = window.location.pathname || pathname || "/";
    if (PRIVATE_ROUTE_RE.test(path)) return;
    if (lastSent.current !== path) {
      lastSent.current = path;
      const lang = (document.documentElement.lang || navigator.language || "en").slice(0, 16);
      sendAnonymousBeacon("page_view", path, lang);
    }

    function onClick(ev: MouseEvent) {
      const target = ev.target as HTMLElement | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      if (href.startsWith("/downloads/") && href.toLowerCase().endsWith(".pdf")) {
        const filename = href.split("/").pop() || "catalog.pdf";
        sendAnonymousBeacon("catalog_pdf_download", window.location.pathname || path, filename);
      } else if (href.startsWith("https://wa.me/")) {
        sendAnonymousBeacon("whatsapp_click", window.location.pathname || path, "whatsapp_link");
      }
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [pathname]);

  return null;
}
