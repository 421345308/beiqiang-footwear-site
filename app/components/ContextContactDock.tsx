"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { buildContextContactLinks, shouldShowContextContact } from "../lib/context-contact";
import { parseQuickContact } from "../lib/quick-contact";
import { getInquiryAttribution, trackEvent } from "../lib/tracking";
import { isWholesaleSlug, type PublicLocale } from "../lib/public-locales";

const labels = {
  en: ["Contact Beiqiang", "Need sourcing help?", "Email", "Quick inquiry"],
  zh: ["联系贝强", "需要采购协助？", "邮件", "快速询价"],
  de: ["Kontakt zu Beiqiang", "Fragen zum Einkauf?", "E-Mail", "Schnellanfrage"],
  fr: ["Contacter Beiqiang", "Besoin d’un devis ?", "E-mail", "Devis rapide"],
  es: ["Contactar con Beiqiang", "¿Necesita ayuda?", "Correo", "Consulta rápida"],
} as const;

const modalCopy: Record<PublicLocale, {
  title: string;
  contact: string;
  contactPlaceholder: string;
  brief: string;
  briefDefault: string;
  market: string;
  marketPlaceholder: string;
  consent: string;
  submit: string;
  sending: string;
  saved: string;
  close: string;
  fullQuote: string;
  statusLink: string;
  errorContact: string;
  successNote: (ref: string) => string;
}> = {
  en: {
    title: "Quick factory inquiry",
    contact: "Email or WhatsApp",
    contactPlaceholder: "name@company.com or +1 ...",
    brief: "Styles / quantity (2-pair sample or wholesale)",
    briefDefault: "2-pair sample / FOB price sheet",
    market: "Destination country / company (optional)",
    marketPlaceholder: "e.g. USA · ABC Footwear",
    consent: "I agree that Beiqiang may contact me to confirm pricing and sample availability.",
    submit: "Send quick inquiry",
    sending: "Sending inquiry…",
    saved: "Inquiry saved",
    close: "Close",
    fullQuote: "Full multi-style quote form",
    statusLink: "Check request status →",
    errorContact: "Please enter an email address or WhatsApp number.",
    successNote: (ref) => `Inquiry saved (Ref: ${ref}). Continue on WhatsApp below for a faster reply.`,
  },
  zh: {
    title: "快速工厂询价 / 拿样",
    contact: "邮箱或 WhatsApp",
    contactPlaceholder: "邮箱或带区号的 WhatsApp 号码",
    brief: "意向款式 / 数量（2 双拿样或大货报价）",
    briefDefault: "2 双现货拿样 / 索取 FOB 报价表",
    market: "目标国家 / 公司名（选填）",
    marketPlaceholder: "例如：美国 · 公司名",
    consent: "我同意贝强使用以上联系方式回复报价与样品安排。",
    submit: "立即提交需求",
    sending: "正在提交……",
    saved: "需求已保存",
    close: "关闭",
    fullQuote: "进入完整多款询价单",
    statusLink: "查询进度 →",
    errorContact: "请填写邮箱或 WhatsApp 号码。",
    successNote: (ref) => `需求已保存（编号：${ref}）。您可直接点击下方 WhatsApp 加快确认。`,
  },
  de: {
    title: "Schnellanfrage ans Werk",
    contact: "E-Mail oder WhatsApp",
    contactPlaceholder: "name@firma.de oder +49 ...",
    brief: "Modelle / Paarzahl (2 Musterpaare oder Großhandel)",
    briefDefault: "2 Musterpaare / FOB-Preisliste",
    market: "Zielland / Firma (optional)",
    marketPlaceholder: "z. B. Deutschland · Firma",
    consent: "Ich stimme zu, dass Beiqiang mich zur Angebotsbestätigung kontaktiert.",
    submit: "Schnellanfrage senden",
    sending: "Wird gesendet…",
    saved: "Anfrage gespeichert",
    close: "Schließen",
    fullQuote: "Vollständiges Anfrageformular",
    statusLink: "Anfragestatus prüfen →",
    errorContact: "Bitte geben Sie eine E-Mail-Adresse oder WhatsApp-Nummer an.",
    successNote: (ref) => `Anfrage gespeichert (Ref.: ${ref}). Für schnellere Rückmeldung direkt per WhatsApp melden.`,
  },
  fr: {
    title: "Demande rapide à l’usine",
    contact: "E-mail ou WhatsApp",
    contactPlaceholder: "nom@societe.fr ou +33 ...",
    brief: "Modèles / quantité (2 paires d’essai ou gros)",
    briefDefault: "2 paires d’essai / tarif FOB",
    market: "Pays de destination / société (facultatif)",
    marketPlaceholder: "ex. Belgique · Société",
    consent: "J’accepte que Beiqiang me contacte pour confirmer le devis et les échantillons.",
    submit: "Envoyer la demande",
    sending: "Envoi en cours…",
    saved: "Demande enregistrée",
    close: "Fermer",
    fullQuote: "Formulaire complet",
    statusLink: "Suivre ma demande →",
    errorContact: "Veuillez indiquer un e-mail ou un numéro WhatsApp.",
    successNote: (ref) => `Demande enregistrée (Réf. : ${ref}). Poursuivez sur WhatsApp ci-dessous pour une réponse rapide.`,
  },
  es: {
    title: "Consulta rápida a fábrica",
    contact: "Correo o WhatsApp",
    contactPlaceholder: "nombre@empresa.es o +34 ...",
    brief: "Modelos / cantidad (2 pares de muestra o mayorista)",
    briefDefault: "2 pares de muestra / lista FOB",
    market: "País de destino / empresa (opcional)",
    marketPlaceholder: "p. ej. España · Empresa",
    consent: "Acepto que Beiqiang me contacte para confirmar precios y muestras.",
    submit: "Enviar consulta rápida",
    sending: "Enviando…",
    saved: "Consulta guardada",
    close: "Cerrar",
    fullQuote: "Formulario completo",
    statusLink: "Consultar estado →",
    errorContact: "Indique un correo electrónico o número de WhatsApp.",
    successNote: (ref) => `Consulta guardada (Ref.: ${ref}). Continúe por WhatsApp abajo para respuesta rápida.`,
  },
};

export default function ContextContactDock() {
  const pathname = usePathname() || "/";
  return shouldShowContextContact(pathname) ? <PageContactDock key={pathname} pathname={pathname} /> : null;
}

function detectSourcingProgram(pathname: string): string {
  const match = pathname.match(/\/solutions\/([^/]+)\/?$/);
  if (!match) return "";
  const slug = match[1];
  if (isWholesaleSlug(slug) || ["wholesale-walking-shoes", "private-label-walking-shoes", "oem-knit-shoes"].includes(slug)) {
    return slug;
  }
  return "";
}

function PageContactDock({ pathname }: { pathname: string }) {
  const [contentInView, setContentInView] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const startedAt = useRef(0);

  const links = buildContextContactLinks(pathname);
  const c = modalCopy[links.locale];
  const [contact, setContact] = useState("");
  const [brief, setBrief] = useState(c.briefDefault);
  const [market, setMarket] = useState("");
  const [website, setWebsite] = useState("");
  const [consent, setConsent] = useState(true);
  const [status, setStatus] = useState<{ kind: "idle" | "sending" | "success" | "error"; message: string }>({ kind: "idle", message: "" });
  const [access, setAccess] = useState<{ reference: string; accessCode: string } | null>(null);

  useEffect(() => {
    startedAt.current = Date.now() - 2500;
    const protectedContent = document.querySelectorAll(".factory-evidence-video video, .capability-hero .factory-order-card");
    if (!protectedContent.length || typeof IntersectionObserver === "undefined") return;

    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        });
        setContentInView(visible.size > 0);
      },
      { threshold: 0 },
    );
    protectedContent.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);

  const [label, prompt, emailLabel, inquiry] = labels[links.locale];
  const context = pathname.slice(0, 80);

  async function submitQuickInquiry(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const { email, whatsapp } = parseQuickContact(contact);
    if (!email && !whatsapp) {
      setStatus({ kind: "error", message: c.errorContact });
      return;
    }
    const marketClean = market.trim() || "To confirm";
    const briefClean = brief.trim() || c.briefDefault;
    setStatus({ kind: "sending", message: c.sending });
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: email ? email.split("@")[0].slice(0, 80) || "Website Buyer" : "Website Buyer",
          company: marketClean,
          buyerType: "Importer / wholesaler",
          market: marketClean,
          quantity: briefClean.slice(0, 80),
          email,
          whatsapp,
          website,
          consent,
          preferredResponseLanguage: links.locale,
          styleCode: "CATALOG-2026",
          styleLabel: `Quick inquiry from ${links.context}`,
          context: "quick_dock",
          sourcingProgram: detectSourcingProgram(pathname),
          projectPath: "base_style_adaptation",
          requirements: [
            `Quick dock inquiry from page: ${pathname}`,
            `Styles / quantity: ${briefClean}`,
            market.trim() ? `Destination / company: ${market.trim()}` : "",
          ].filter(Boolean).join("\n"),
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
      trackEvent("form_submit", { context: "quick_dock", reference: details.reference });
    } catch (error) {
      setStatus({
        kind: "error",
        message: error instanceof Error ? error.message : "Could not save inquiry. Please use WhatsApp or email below.",
      });
    }
  }

  return (
    <>
      <aside
        className={`context-contact-dock${contentInView ? " context-contact-dock-media-hidden" : ""}`}
        aria-hidden={contentInView || undefined}
        aria-label={label}
      >
        <span>{prompt}</span>
        <a href={links.whatsappHref} target="_blank" rel="noreferrer" onClick={() => trackEvent("whatsapp_click", { context, linkType: "context_dock" })}>WhatsApp</a>
        <a href={links.emailHref} onClick={() => trackEvent("email_click", { context, linkType: "context_dock" })}>{emailLabel}</a>
        <Link href={links.quoteHref} onClick={event => {
          if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
          const productDialog = document.getElementById("quick-sample");
          if (productDialog instanceof HTMLDialogElement) {
            event.preventDefault();
            productDialog.showModal();
            return;
          }
          if (dialog.current) {
            event.preventDefault();
            if (!startedAt.current) startedAt.current = Date.now() - 2500;
            dialog.current.showModal();
            trackEvent("form_start", { context: "quick_dock" });
          }
        }}>{inquiry}</Link>
      </aside>
      <dialog id="quick-site-inquiry" className="sample-dialog" ref={dialog} aria-labelledby="quick-site-inquiry-title" data-clarity-mask="true">
        <header>
          <h2 id="quick-site-inquiry-title">{c.title}</h2>
          <button type="button" onClick={() => dialog.current?.close()} aria-label={c.close}>×</button>
        </header>
        <form onSubmit={submitQuickInquiry}>
          <label>{c.contact}<input type="text" autoComplete="email" required maxLength={160} placeholder={c.contactPlaceholder} value={contact} onChange={e => setContact(e.target.value)} /></label>
          <label>{c.brief}<input required maxLength={160} value={brief} onChange={e => setBrief(e.target.value)} /></label>
          <label>{c.market}<input type="text" maxLength={160} placeholder={c.marketPlaceholder} value={market} onChange={e => setMarket(e.target.value)} /></label>
          <label className="form-honeypot" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={website} onChange={e => setWebsite(e.target.value)} /></label>
          <label className="form-consent"><input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} required /><span>{c.consent}</span></label>
          <button type="submit" className="button btn-primary" disabled={status.kind === "sending" || status.kind === "success"}>
            {status.kind === "sending" ? c.sending : status.kind === "success" ? c.saved : c.submit}
          </button>
          {status.message && <p className={`form-note form-note-${status.kind}`} aria-live="polite">{status.message}</p>}
          {status.kind === "success" && access && (
            <Link className="studio-text-link" href={links.zh ? "/zh/inquiry-status/" : "/inquiry-status/"}>{c.statusLink}</Link>
          )}
          <a className="button button-secondary" href={links.whatsappHref} target="_blank" rel="noreferrer">WhatsApp ↗</a>
          <div className="sample-dialog-links">
            <a href={links.emailHref}>{emailLabel}</a>
            <Link href={links.quoteHref} onClick={() => dialog.current?.close()}>{c.fullQuote}</Link>
          </div>
        </form>
      </dialog>
    </>
  );
}
