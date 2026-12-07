"use client";

export type Attribution = {
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmContent: string;
  utmTerm: string;
  landingPage: string;
  referrer: string;
};

const STORAGE_KEY = "beiqiang_first_touch";
const CONSENT_KEY = "beiqiang_analytics_consent";
const emptyAttribution: Attribution = { utmSource: "", utmMedium: "", utmCampaign: "", utmContent: "", utmTerm: "", landingPage: "", referrer: "" };

export function analyticsConsent() {
  if (typeof window === "undefined") return null;
  try { const value = localStorage.getItem(CONSENT_KEY); return value === "yes" ? true : value === "no" ? false : null; } catch { return null; }
}

export function setAnalyticsConsent(value: boolean) {
  try {
    localStorage.setItem(CONSENT_KEY, value ? "yes" : "no");
    if (value) getAttribution();
    else sessionStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new Event("beiqiang-consent-changed"));
  } catch { /* preference storage unavailable */ }
}

function clean(value: string | null, max = 300) {
  return (value ?? "").trim().slice(0, max);
}

export function getAttribution(): Attribution {
  if (typeof window === "undefined" || analyticsConsent() !== true) return { ...emptyAttribution };
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (saved) {
      const previous: Attribution = JSON.parse(saved);
      if (typeof previous?.landingPage === "string" && previous.landingPage.startsWith("/")) {
        return previous;
      }
    }
  } catch { /* A new valid entry can replace an unreadable one. */ }
  const path = window.location.pathname;
  if (/^\/(?:[a-z]{2}\/)?(?:admin|buyer-workspace|inquiry-status)(?:\/|$)/.test(path)) return { ...emptyAttribution };
  let referrer = "";
  try {
    const referringPage = new URL(document.referrer);
    if (referringPage.origin !== window.location.origin && ["http:", "https:"].includes(referringPage.protocol)) {
      referrer = clean(referringPage.origin);
    }
  } catch { /* A direct visit may have no referrer. */ }

  const params = new URLSearchParams(window.location.search);
  const current: Attribution = {
    utmSource: clean(params.get("utm_source"), 100),
    utmMedium: clean(params.get("utm_medium"), 100),
    utmCampaign: clean(params.get("utm_campaign"), 150),
    utmContent: clean(params.get("utm_content"), 150),
    utmTerm: clean(params.get("utm_term"), 150),
    landingPage: clean(path),
    referrer,
  };

  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(current));
  } catch { /* Storage may be unavailable. */ }
  return current;
}

const LEAD_EVENTS = new Set(["form_submit", "quote_request_submit", "line_sheet_request"]);
const FORWARD_GA_EVENTS = new Set(["whatsapp_click", "email_click", "alibaba_click", "quote_list_add", "form_start"]);

type GtagWindow = Window & {
  gtag?: (...args: unknown[]) => void;
  __bqAdsSendTo?: string;
};

export function trackEvent(event: string, details: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  if (analyticsConsent() !== true) return;
  const w = window as GtagWindow;
  if (typeof w.gtag === "function") {
    const safeParams = {
      page_path: window.location.pathname,
      ...(typeof details.context === "string" ? { event_category: details.context.slice(0, 80) } : {}),
      ...(typeof details.styleCode === "string" ? { item_id: details.styleCode.slice(0, 60) } : {}),
    };
    if (LEAD_EVENTS.has(event)) {
      w.gtag("event", "generate_lead", { ...safeParams, lead_source_event: event });
      if (w.__bqAdsSendTo) {
        w.gtag("event", "conversion", { send_to: w.__bqAdsSendTo });
      }
    } else if (FORWARD_GA_EVENTS.has(event)) {
      w.gtag("event", event, safeParams);
    }
  }
  const body = JSON.stringify({
    event,
    details,
    attribution: getAttribution(),
    page: window.location.pathname,
    occurredAt: new Date().toISOString(),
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
