"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { analyticsConsent } from "../lib/tracking";

type Command = (...args: unknown[]) => void;
type TrackerWindow = Window & {
  dataLayer?: IArguments[];
  gtag?: Command;
  clarity?: Command & { q?: unknown[][] };
};

function loadScript(id: string, src: string) {
  const script = document.createElement("script");
  script.id = id;
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

export default function OptionalAnalytics({ ga, clarity }: { ga?: string; clarity?: string }) {
  const pathname = usePathname();
  useEffect(() => {
    const w = window as TrackerWindow;
    function sync() {
      const allowed = analyticsConsent() === true && !/^\/(?:[a-z]{2}\/)?(?:admin|buyer-workspace|inquiry-status)(?:\/|$)/.test(window.location.pathname);
      if (!allowed) {
        if (document.getElementById("bq-ga4") || document.getElementById("bq-clarity")) {
          w.gtag?.("consent", "update", { analytics_storage: "denied" });
          w.clarity?.("consentv2", { analytics_Storage: "denied", ad_Storage: "denied" });
          window.location.reload();
        }
        return;
      }
      if (ga && !document.getElementById("bq-ga4")) {
        w.dataLayer ??= [];
        // eslint-disable-next-line prefer-rest-params -- Preserve the arguments object used by Google's tag queue.
        w.gtag = function () { w.dataLayer!.push(arguments); };
        w.gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
        w.gtag("js", new Date());
        w.gtag("config", ga, { allow_google_signals: false, page_location: window.location.origin + window.location.pathname });
        loadScript("bq-ga4", "https://www.googletagmanager.com/gtag/js?id=" + ga);
      }
      if (clarity && !document.getElementById("bq-clarity")) {
        const queue: Command & { q?: unknown[][] } = (...args) => { (queue.q ??= []).push(args); };
        w.clarity = queue;
        queue("consentv2", { analytics_Storage: "granted", ad_Storage: "denied" });
        loadScript("bq-clarity", "https://www.clarity.ms/tag/" + clarity);
      }
    }
    sync();
    window.addEventListener("beiqiang-consent-changed", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("beiqiang-consent-changed", sync);
      window.removeEventListener("storage", sync);
    };
  }, [ga, clarity, pathname]);
  return null;
}
