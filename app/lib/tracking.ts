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
const INQUIRY_UTM_KEY = "beiqiang_inquiry_utm";
const LANDING_SENT_KEY = "beiqiang_landing_telemetry_sent";
const CONSENT_KEY = "beiqiang_analytics_consent";
const PRIVATE_ROUTE_RE = /^\/(?:[a-z]{2}\/)?(?:admin|buyer-workspace|inquiry-status)(?:\/|$)/;
const BOT_UA_RE = /bot|crawl|spider|slurp|headless|lighthouse|pingdom|uptime|monitor/i;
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

function clean(value: string | null | undefined, max = 300) {
  return (value ?? "").trim().slice(0, max);
}

function readExternalReferrer(): string {
  try {
    const referringPage = new URL(document.referrer);
    if (referringPage.origin !== window.location.origin && ["http:", "https:"].includes(referringPage.protocol)) {
      return clean(referringPage.origin);
    }
  } catch { /* Direct visits have no external referrer. */ }
  return "";
}

function readCurrentUrlAttribution(): Attribution {
  const path = window.location.pathname || "/";
  const params = new URLSearchParams(window.location.search);
  return {
    utmSource: clean(params.get("utm_source"), 100),
    utmMedium: clean(params.get("utm_medium"), 100),
    utmCampaign: clean(params.get("utm_campaign"), 150),
    utmContent: clean(params.get("utm_content"), 150),
    utmTerm: clean(params.get("utm_term"), 150),
    landingPage: clean(path),
    referrer: readExternalReferrer(),
  };
}

function postBeacon(body: string) {
  if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
    navigator.sendBeacon("/api/events", new Blob([body], { type: "application/json" }));
    return;
  }
  if (typeof fetch === "function") {
    void fetch("/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    }).catch(() => undefined);
  }
}

function sendLightweightTelemetry(event: string, details: Record<string, unknown>, attribution: Attribution) {
  if (typeof window === "undefined") return;
  if (analyticsConsent() === false) return;
  const path = window.location.pathname || "/";
  if (PRIVATE_ROUTE_RE.test(path)) return;
  const ua = typeof navigator !== "undefined" ? navigator.userAgent || "" : "";
  if (BOT_UA_RE.test(ua)) return;

  const body = JSON.stringify({
    event,
    details,
    attribution,
    page: clean(path),
    occurredAt: new Date().toISOString(),
  });
  postBeacon(body);
}

export function captureSessionUtm(): Attribution {
  if (typeof window === "undefined") return { ...emptyAttribution };
  const path = window.location.pathname || "/";
  if (PRIVATE_ROUTE_RE.test(path)) return { ...emptyAttribution };

  const current = readCurrentUrlAttribution();
  let savedRecord: Attribution | null = null;
  try {
    const saved = sessionStorage.getItem(INQUIRY_UTM_KEY);
    if (saved) {
      const parsed: Attribution = JSON.parse(saved);
      if (typeof parsed?.landingPage === "string" && parsed.landingPage.startsWith("/")) {
        savedRecord = parsed;
      }
    }
  } catch { /* Replace unreadable session attribution. */ }

  let resolved: Attribution;
  if (savedRecord) {
    // Preserve first-touch landing page, but upgrade empty UTM/referrer if a tagged arrival happens in-session.
    const hasNewUtm = Boolean(current.utmSource || current.utmMedium || current.utmCampaign);
    if (hasNewUtm && !savedRecord.utmSource) {
      resolved = {
        ...savedRecord,
        utmSource: current.utmSource || savedRecord.utmSource,
        utmMedium: current.utmMedium || savedRecord.utmMedium,
        utmCampaign: current.utmCampaign || savedRecord.utmCampaign,
        utmContent: current.utmContent || savedRecord.utmContent,
        utmTerm: current.utmTerm || savedRecord.utmTerm,
        referrer: savedRecord.referrer || current.referrer,
      };
      try { sessionStorage.setItem(INQUIRY_UTM_KEY, JSON.stringify(resolved)); } catch { /* Storage unavailable. */ }
    } else {
      resolved = savedRecord;
    }
  } else {
    resolved = current;
    try { sessionStorage.setItem(INQUIRY_UTM_KEY, JSON.stringify(resolved)); } catch { /* Storage unavailable. */ }
  }

  // Send one lightweight non-PII page_landing aggregate event per browser session.
  try {
    if (!sessionStorage.getItem(LANDING_SENT_KEY)) {
      sessionStorage.setItem(LANDING_SENT_KEY, "1");
      sendLightweightTelemetry("page_landing", { context: "session_landing" }, resolved);
    }
  } catch { /* Ignore storage failures in restricted contexts. */ }

  return resolved;
}

// Used exclusively when a buyer actively consents and submits an inquiry form.
export function getInquiryAttribution(): Attribution {
  const consented = getAttribution();
  if (consented.landingPage) return consented;
  return captureSessionUtm();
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
  const path = window.location.pathname || "/";
  if (PRIVATE_ROUTE_RE.test(path)) return { ...emptyAttribution };

  const current = readCurrentUrlAttribution();
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(current));
  } catch { /* Storage may be unavailable. */ }
  return current;
}

const LEAD_EVENTS = new Set(["form_submit", "quote_request_submit", "quick_quote_submit", "line_sheet_request"]);
const FORWARD_GA_EVENTS = new Set(["whatsapp_click", "whatsapp_route_click", "email_click", "alibaba_click", "quote_list_add", "form_start", "quick_quote_open"]);
const LIGHTWEIGHT_FUNNEL_EVENTS = new Set(["page_landing", "whatsapp_click", "whatsapp_route_click", "quick_quote_open", "quick_quote_submit"]);

type GtagWindow = Window & {
  gtag?: (...args: unknown[]) => void;
  __bqAdsSendTo?: string;
};

export function trackEvent(event: string, details: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const consent = analyticsConsent();
  if (consent === false) return;

  if (consent !== true) {
    if (LIGHTWEIGHT_FUNNEL_EVENTS.has(event)) {
      sendLightweightTelemetry(event, details, captureSessionUtm());
    }
    return;
  }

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
  postBeacon(body);
}
