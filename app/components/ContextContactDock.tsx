"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { buildContextContactLinks, shouldShowContextContact } from "../lib/context-contact";
import { parseQuickContact } from "../lib/quick-contact";
import { getInquiryAttribution, trackEvent } from "../lib/tracking";
import { isWholesaleSlug, type PublicLocale } from "../lib/public-locales";

type DockLocaleCopy = {
  ariaLabel: string;
  trigger: string;
  triggerSub: string;
  close: string;
  tabQuote: string;
  tabWhatsapp: string;
  contactLabel: string;
  contactPlaceholder: string;
  routeLabel: string;
  routes: readonly { id: string; label: string; qty: string }[];
  noteLabel: string;
  notePlaceholder: string;
  submit: string;
  sending: string;
  saved: string;
  consent: string;
  errorContact: string;
  whatsappIntro: string;
  emailLabel: string;
  fullInquiry: string;
  statusLink: string;
  successNote: (ref: string) => string;
};

const dockCopy: Record<PublicLocale, DockLocaleCopy> = {
  en: {
    ariaLabel: "Contact Beiqiang Factory",
    trigger: "Quick Quote · WhatsApp",
    triggerSub: "≤24h Reply",
    close: "Close contact panel",
    tabQuote: "10s Quick Quote",
    tabWhatsapp: "1-Tap WhatsApp",
    contactLabel: "Email or WhatsApp *",
    contactPlaceholder: "name@company.com or +1 ...",
    routeLabel: "Order route",
    routes: [
      { id: "sample", label: "2-Pair Sample", qty: "2-pair ready-stock sample" },
      { id: "logo", label: "50–100 Logo OEM", qty: "50–100 pairs custom logo OEM" },
      { id: "color", label: "300+ Custom Color", qty: "300+ pairs custom colorway" },
      { id: "fba", label: "FBA & Shopify", qty: "Amazon FBA / Shopify prep" },
    ],
    noteLabel: "Styles / qty / country",
    notePlaceholder: "e.g. BQ002, 100 pairs logo OEM, USA",
    submit: "Send 10s Quote Request",
    sending: "Sending…",
    saved: "Saved",
    consent: "Beiqiang may reply with sample & FOB pricing.",
    errorContact: "Enter an email address or WhatsApp number.",
    whatsappIntro: "Tap your volume to message our Quanzhou factory directly with this page attached:",
    emailLabel: "Email",
    fullInquiry: "Full inquiry",
    statusLink: "Check request status →",
    successNote: ref => `Saved (Ref: ${ref}). We reply within 24h — or tap WhatsApp tab for instant chat.`,
  },
  zh: {
    ariaLabel: "联系贝强鞋厂",
    trigger: "快速询价 · WhatsApp",
    triggerSub: "24h 直复",
    close: "关闭联系面板",
    tabQuote: "10 秒快速询价",
    tabWhatsapp: "按规模一键 WhatsApp",
    contactLabel: "邮箱或 WhatsApp *",
    contactPlaceholder: "邮箱或带区号 WhatsApp 号码",
    routeLabel: "合作阶梯",
    routes: [
      { id: "sample", label: "2 双试单", qty: "2 双现货试单" },
      { id: "logo", label: "50–100 贴牌", qty: "50–100 双/款 Logo 贴牌" },
      { id: "color", label: "300+ 换色", qty: "300+ 双现款换色" },
      { id: "fba", label: "跨境 FBA", qty: "Amazon FBA / Shopify 备货" },
    ],
    noteLabel: "款号 / 数量 / 目的地",
    notePlaceholder: "例如：BQ002，100 双加 Logo，送国内货代仓",
    submit: "提交快速询价",
    sending: "正在提交……",
    saved: "已保存",
    consent: "同意贝强联系我回复拿样与 FOB 报价。",
    errorContact: "请填写邮箱或 WhatsApp 号码。",
    whatsappIntro: "选择预计采购规模，一键带当前页链接直连泉州厂方 WhatsApp：",
    emailLabel: "邮件",
    fullInquiry: "完整询价",
    statusLink: "查询进度 →",
    successNote: ref => `已保存（编号：${ref}），24 小时内直复。也可切换 WhatsApp 直接沟通。`,
  },
  de: {
    ariaLabel: "Kontakt zu Beiqiang",
    trigger: "Schnellanfrage · WhatsApp",
    triggerSub: "≤24h",
    close: "Schließen",
    tabQuote: "Schnellanfrage",
    tabWhatsapp: "WhatsApp",
    contactLabel: "E-Mail oder WhatsApp *",
    contactPlaceholder: "name@firma.de oder +49 ...",
    routeLabel: "Bestellstufe",
    routes: [
      { id: "sample", label: "2 Muster", qty: "2 Musterpaare" },
      { id: "logo", label: "50–100 Logo", qty: "50–100 Paar Logo-OEM" },
      { id: "color", label: "300+ Farbe", qty: "300+ Paar Wunschfarbe" },
      { id: "fba", label: "FBA / Shop", qty: "Amazon FBA / Shopify" },
    ],
    noteLabel: "Modelle / Paarzahl / Land",
    notePlaceholder: "z. B. BQ002, 100 Paar, Deutschland",
    submit: "Schnellanfrage senden",
    sending: "Wird gesendet…",
    saved: "Gespeichert",
    consent: "Beiqiang darf mich zum Angebot kontaktieren.",
    errorContact: "Bitte E-Mail oder WhatsApp angeben.",
    whatsappIntro: "Menge wählen für direkten WhatsApp-Kontakt ab Werk:",
    emailLabel: "E-Mail",
    fullInquiry: "Full inquiry",
    statusLink: "Status prüfen →",
    successNote: ref => `Gespeichert (Ref.: ${ref}). Antwort innerhalb von 24h.`,
  },
  fr: {
    ariaLabel: "Contacter Beiqiang",
    trigger: "Devis rapide · WhatsApp",
    triggerSub: "≤24h",
    close: "Fermer",
    tabQuote: "Devis rapide",
    tabWhatsapp: "WhatsApp",
    contactLabel: "E-mail ou WhatsApp *",
    contactPlaceholder: "nom@societe.fr ou +33 ...",
    routeLabel: "Volume",
    routes: [
      { id: "sample", label: "2 paires", qty: "2 paires d’essai" },
      { id: "logo", label: "50–100 Logo", qty: "50–100 paires logo OEM" },
      { id: "color", label: "300+ Coloris", qty: "300+ paires coloris OEM" },
      { id: "fba", label: "FBA / DTC", qty: "Amazon FBA / Shopify" },
    ],
    noteLabel: "Modèles / quantité / pays",
    notePlaceholder: "ex. BQ002, 100 paires, France",
    submit: "Envoyer le devis rapide",
    sending: "Envoi…",
    saved: "Enregistré",
    consent: "Beiqiang peut me répondre pour ce devis.",
    errorContact: "Indiquez un e-mail ou WhatsApp.",
    whatsappIntro: "Choisissez votre volume pour contacter l’usine sur WhatsApp :",
    emailLabel: "E-mail",
    fullInquiry: "Full inquiry",
    statusLink: "Suivre ma demande →",
    successNote: ref => `Enregistré (Réf. : ${ref}). Réponse sous 24h.`,
  },
  es: {
    ariaLabel: "Contactar con Beiqiang",
    trigger: "Consulta rápida · WhatsApp",
    triggerSub: "≤24h",
    close: "Cerrar",
    tabQuote: "Consulta rápida",
    tabWhatsapp: "WhatsApp",
    contactLabel: "Correo o WhatsApp *",
    contactPlaceholder: "nombre@empresa.es o +34 ...",
    routeLabel: "Volumen",
    routes: [
      { id: "sample", label: "2 muestras", qty: "2 pares de muestra" },
      { id: "logo", label: "50–100 Logo", qty: "50–100 pares logo OEM" },
      { id: "color", label: "300+ Color", qty: "300+ pares color OEM" },
      { id: "fba", label: "FBA / DTC", qty: "Amazon FBA / Shopify" },
    ],
    noteLabel: "Modelos / cantidad / país",
    notePlaceholder: "p. ej. BQ002, 100 pares, España",
    submit: "Enviar consulta rápida",
    sending: "Enviando…",
    saved: "Guardado",
    consent: "Beiqiang puede responder con precios FOB.",
    errorContact: "Indique correo o WhatsApp.",
    whatsappIntro: "Elija su volumen para chatear directo con fábrica por WhatsApp:",
    emailLabel: "Correo",
    fullInquiry: "Full inquiry",
    statusLink: "Consultar estado →",
    successNote: ref => `Guardado (Ref.: ${ref}). Respuesta en 24h.`,
  },
};

export default function ContextContactDock() {
  const pathname = usePathname() || "/";
  return shouldShowContextContact(pathname) ? <PageContactDock key={pathname} pathname={pathname} /> : null;
}

function detectSourcingProgram(pathname: string): string {
  const match = pathname.match(/\/solutions\/([^/]+)\/?$/);
  if (!match) return "quick-inquiry";
  const slug = match[1];
  if (isWholesaleSlug(slug) || ["wholesale-walking-shoes", "private-label-walking-shoes", "oem-knit-shoes", "amazon-fba-shopify-shoe-supplier"].includes(slug)) {
    return slug;
  }
  return "quick-inquiry";
}

function PageContactDock({ pathname }: { pathname: string }) {
  const [contentInView, setContentInView] = useState(false);
  const [mobileRevealed, setMobileRevealed] = useState(false);
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<"quote" | "whatsapp">("quote");
  const startedAt = useRef(0);

  const links = buildContextContactLinks(pathname);
  const c = dockCopy[links.locale];
  const [contact, setContact] = useState("");
  const [routeId, setRouteId] = useState(c.routes[1].id);
  const [note, setNote] = useState(links.styleCode ? `${links.styleCode} · ` : "");
  const [website, setWebsite] = useState("");
  const [consent, setConsent] = useState(true);
  const [status, setStatus] = useState<{ kind: "idle" | "sending" | "success" | "error"; message: string }>({ kind: "idle", message: "" });
  const [access, setAccess] = useState<{ reference: string; accessCode: string } | null>(null);

  useEffect(() => {
    startedAt.current = Date.now() - 2500;

    const updateMobileVisibility = () => {
      const heroCover = document.querySelector(".studio-product-cover");
      if (heroCover) {
        const rect = heroCover.getBoundingClientRect();
        const clearedHero = window.scrollY > 360 && rect.bottom <= window.innerHeight - 84;
        setMobileRevealed(clearedHero || window.scrollY > 640);
      } else {
        setMobileRevealed(window.scrollY > 240);
      }
    };
    updateMobileVisibility();
    window.addEventListener("scroll", updateMobileVisibility, { passive: true });
    window.addEventListener("resize", updateMobileVisibility, { passive: true });

    const protectedContent = document.querySelectorAll(".factory-evidence-video video");
    let observer: IntersectionObserver | null = null;
    if (protectedContent.length && typeof IntersectionObserver !== "undefined") {
      const visible = new Set<Element>();
      observer = new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) visible.add(entry.target);
            else visible.delete(entry.target);
          });
          setContentInView(visible.size > 0);
        },
        { threshold: 0.4 },
      );
      protectedContent.forEach(element => observer!.observe(element));
    }

    return () => {
      window.removeEventListener("scroll", updateMobileVisibility);
      window.removeEventListener("resize", updateMobileVisibility);
      observer?.disconnect();
    };
  }, [pathname]);

  function togglePanel(nextOpen?: boolean) {
    const target = nextOpen ?? !open;
    setOpen(target);
    if (target) {
      if (!startedAt.current) startedAt.current = Date.now() - 2500;
      trackEvent("quick_quote_open", { context: "floating_dock", styleCode: links.styleCode || undefined });
    }
  }

  async function submitQuickInquiry(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const { email, whatsapp } = parseQuickContact(contact);
    if (!email && !whatsapp) {
      setStatus({ kind: "error", message: c.errorContact });
      return;
    }
    const chosenRoute = c.routes.find(item => item.id === routeId) ?? c.routes[0];
    const cleanNote = note.trim() || chosenRoute.qty;
    setStatus({ kind: "sending", message: c.sending });
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: email ? email.split("@")[0].slice(0, 80) || "B2B Buyer" : "B2B Buyer",
          company: "To confirm",
          buyerType: routeId === "fba" ? "Amazon / TikTok seller" : "Importer / wholesaler",
          market: "To confirm",
          quantity: chosenRoute.qty,
          email,
          whatsapp,
          website,
          consent,
          preferredResponseLanguage: links.locale,
          styleCode: links.styleCode || "CATALOG-2026",
          styleLabel: links.styleCode ? `${links.styleCode} Quick Dock Inquiry` : `Quick inquiry from ${links.context}`,
          context: "quick_inquiry",
          sourcingProgram: detectSourcingProgram(pathname),
          projectPath: "base_style_adaptation",
          requirements: [
            `Floating quick-quote (${chosenRoute.label}) from: ${pathname}`,
            `Styles / qty / country: ${cleanNote}`,
          ].join("\n"),
          formStartedAt: startedAt.current || Date.now() - 3000,
          attribution: getInquiryAttribution(),
          page: pathname,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) throw new Error(result.message || "Could not save inquiry.");
      const details = { reference: result.reference, accessCode: result.accessCode || "" };
      setAccess(details);
      if (details.accessCode) {
        try { localStorage.setItem("beiqiang_last_inquiry_access", JSON.stringify(details)); } catch { /* ignore */ }
      }
      setStatus({ kind: "success", message: c.successNote(details.reference) });
      trackEvent("quick_quote_submit", { context: "floating_dock", styleCode: links.styleCode || undefined, reference: details.reference });
      trackEvent("form_submit", { context: "quick_inquiry", reference: details.reference });
    } catch (error) {
      setStatus({
        kind: "error",
        message: error instanceof Error ? error.message : "Could not save inquiry. Please use WhatsApp tab.",
      });
    }
  }

  return (
    <aside
      className={`context-contact-dock${contentInView && !open ? " context-contact-dock-media-hidden" : ""}${open ? " is-open" : ""}`}
      data-mobile-await={!mobileRevealed && !open ? "true" : "false"}
      aria-label={c.ariaLabel}
    >
      <div className="dock-popover" data-open={open ? "true" : "false"} hidden={!open}>
        <div className="dock-popover-header">
          <div className="dock-tabs" role="tablist" aria-label={c.ariaLabel}>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "quote"}
              className={tab === "quote" ? "is-active" : ""}
              onClick={() => setTab("quote")}
            >
              {c.tabQuote}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "whatsapp"}
              className={tab === "whatsapp" ? "is-active" : ""}
              onClick={() => setTab("whatsapp")}
            >
              {c.tabWhatsapp}
            </button>
          </div>
          <button type="button" className="dock-close-btn" onClick={() => togglePanel(false)} aria-label={c.close}>×</button>
        </div>

        {tab === "quote" ? (
          <form className="dock-quick-form" onSubmit={submitQuickInquiry} data-clarity-mask="true">
            <label>
              {c.contactLabel}
              <input
                type="text"
                autoComplete="email"
                required
                maxLength={160}
                placeholder={c.contactPlaceholder}
                value={contact}
                onChange={e => setContact(e.target.value)}
              />
            </label>
            <div className="dock-route-group" role="group" aria-label={c.routeLabel}>
              {c.routes.map(route => (
                <button
                  key={route.id}
                  type="button"
                  className={routeId === route.id ? "is-active" : ""}
                  aria-pressed={routeId === route.id}
                  onClick={() => setRouteId(route.id)}
                >
                  {route.label}
                </button>
              ))}
            </div>
            <label>
              {c.noteLabel}
              <input
                type="text"
                maxLength={200}
                placeholder={c.notePlaceholder}
                value={note}
                onChange={e => setNote(e.target.value)}
              />
            </label>
            <label className="form-honeypot" aria-hidden="true">
              Website
              <input tabIndex={-1} autoComplete="off" value={website} onChange={e => setWebsite(e.target.value)} />
            </label>
            <label className="dock-consent">
              <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} required />
              <span>{c.consent}</span>
            </label>
            <button type="submit" className="button btn-primary dock-submit-btn" disabled={status.kind === "sending" || status.kind === "success"}>
              {status.kind === "sending" ? c.sending : status.kind === "success" ? c.saved : c.submit}
            </button>
            {status.message && <p className={`dock-status dock-status-${status.kind}`} aria-live="polite">{status.message}</p>}
            {status.kind === "success" && access && (
              <Link className="dock-status-link" href={links.zh ? "/zh/inquiry-status/" : "/inquiry-status/"} onClick={() => togglePanel(false)}>
                {c.statusLink}
              </Link>
            )}
          </form>
        ) : (
          <div className="dock-whatsapp-panel">
            <p className="dock-whatsapp-intro">{c.whatsappIntro}</p>
            <div className="dock-whatsapp-routes">
              {links.volumeLinks.map(option => (
                <a
                  key={option.id}
                  href={option.href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => {
                    trackEvent("whatsapp_route_click", { context: `dock_${option.id}`, styleCode: links.styleCode || undefined });
                    trackEvent("whatsapp_click", { context: `dock_${option.id}`, linkType: "volume_route" });
                  }}
                >
                  <strong>{option.title}</strong>
                  <span>{option.subtitle}</span>
                </a>
              ))}
            </div>
          </div>
        )}

        <div className="dock-popover-footer">
          <a href={links.emailHref} onClick={() => trackEvent("email_click", { context: pathname.slice(0, 80), linkType: "context_dock" })}>
            {c.emailLabel} · sales@beiqiang.online
          </a>
          <Link href={links.quoteHref} onClick={() => togglePanel(false)}>
            {c.fullInquiry} ↗
          </Link>
        </div>
      </div>

      <button
        type="button"
        className="dock-floating-trigger"
        aria-expanded={open}
        onClick={() => togglePanel()}
      >
        <span className="dock-trigger-dot" aria-hidden="true" />
        <strong>{c.trigger}</strong>
        <small>{c.triggerSub}</small>
      </button>
    </aside>
  );
}
