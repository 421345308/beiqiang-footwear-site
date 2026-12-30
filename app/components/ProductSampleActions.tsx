"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import type { Product } from "../data/products";
import { colorZh } from "../data/products-zh";
import { productColour } from "../data/europe-products";
import { localizedPath, type PublicLocale } from "../lib/public-locales";
import { getInquiryAttribution, trackEvent } from "../lib/tracking";
import { parseQuickContact } from "../lib/quick-contact";
import { useProductColour } from "./ProductColourOptions";

const copy = {
  en: {
    order: "Order 2-Pair Sample / Get Logo Quote",
    short: "Sample / Quote",
    routes: [
      { id: "sample", label: "2-Pair Sample (1–5d)", qty: "2 pairs sample" },
      { id: "logo", label: "50–100 Logo OEM", qty: "50–100 pairs custom logo OEM" },
      { id: "color", label: "300+ Custom Color", qty: "300 pairs/colour custom colorway" },
    ],
    model: "Style & colourway",
    contact: "Email or WhatsApp *",
    contactPlaceholder: "name@company.com or +1 ...",
    sizes: "Quantity / EU sizes / branding note",
    initial: "2 pairs sample",
    market: "Target country or China forwarder (optional)",
    marketPlaceholder: "e.g. USA / Amazon FBA / China forwarder",
    choose: "Colour to confirm",
    submit: "Send Request (Reply ≤24h)",
    sending: "Submitting request…",
    saved: "Request saved",
    consent: "I agree that Beiqiang may reply with sample availability and FOB pricing.",
    emailFallback: "Email draft",
    close: "Close",
    quote: "Multi-style quote builder",
    statusLink: "Check request status →",
    message: "Please confirm availability, 1–5d sample dispatch or 50–100 pair Logo OEM pricing for this style.",
    errorContact: "Please enter an email address or WhatsApp number.",
  },
  zh: {
    order: "订 2 双样 / 询 Logo 贴牌价",
    short: "拿样 / 报价",
    routes: [
      { id: "sample", label: "2 双试单（1–5 天）", qty: "2 双现货拿样" },
      { id: "logo", label: "50–100 双 Logo 贴牌", qty: "50–100 双/款加 Logo 贴牌" },
      { id: "color", label: "300 双免底模换色", qty: "300 双/色现款换色" },
    ],
    model: "款号 / 配色",
    contact: "邮箱或 WhatsApp *",
    contactPlaceholder: "邮箱或带区号的 WhatsApp 号码",
    sizes: "数量 / 尺码 / 加标说明",
    initial: "2 双现货拿样",
    market: "目标国家或国内货代仓（选填）",
    marketPlaceholder: "例如：美国 / 亚马逊 FBA / 送国内货代仓",
    choose: "配色待确认",
    submit: "提交需求（24 小时内直复）",
    sending: "正在提交需求……",
    saved: "需求已保存",
    consent: "我同意贝强使用以上联系方式回复拿样安排与 FOB 报价。",
    emailFallback: "打开邮件草稿",
    close: "关闭",
    quote: "进入多款询价单",
    statusLink: "查询进度 →",
    message: "请确认本款 2 双现货寄样（1–5 天发出）或 50–100 双加 Logo 贴牌 FOB 报价。",
    errorContact: "请填写邮箱或 WhatsApp 号码。",
  },
  de: {
    order: "2 Musterpaare / Logo-Angebot",
    short: "Muster / Angebot",
    routes: [
      { id: "sample", label: "2 Musterpaare (1–5 T.)", qty: "2 Musterpaare" },
      { id: "logo", label: "50–100 Logo-OEM", qty: "50–100 Paar Logo-OEM" },
      { id: "color", label: "300+ Wunschfarbe", qty: "300 Paar Wunschfarbe" },
    ],
    model: "Modell / Farbe",
    contact: "E-Mail oder WhatsApp *",
    contactPlaceholder: "name@firma.de oder +49 ...",
    sizes: "Paarzahl / EU-Größen",
    initial: "2 Musterpaare",
    market: "Zielland / Spedition in China (optional)",
    marketPlaceholder: "z. B. Deutschland · Firma",
    choose: "Farbe noch offen",
    submit: "Anfrage senden (Antwort ≤24h)",
    sending: "Anfrage wird gesendet…",
    saved: "Anfrage gespeichert",
    consent: "Ich stimme zu, dass Beiqiang mich zur Angebotsbestätigung kontaktiert.",
    emailFallback: "E-Mail-Entwurf",
    close: "Schließen",
    quote: "Vollständige Anfrage",
    statusLink: "Anfragestatus prüfen →",
    message: "Bitte bestätigen Sie Verfügbarkeit, Musterversand (1–5 Tage) und FOB-Preise für dieses Modell.",
    errorContact: "Bitte geben Sie eine E-Mail-Adresse oder WhatsApp-Nummer an.",
  },
  fr: {
    order: "2 paires d’essai / Devis Logo",
    short: "Essai / Devis",
    routes: [
      { id: "sample", label: "2 paires (1–5 j)", qty: "2 paires d’essai" },
      { id: "logo", label: "50–100 Logo OEM", qty: "50–100 paires logo OEM" },
      { id: "color", label: "300+ Coloris OEM", qty: "300 paires coloris OEM" },
    ],
    model: "Modèle / coloris",
    contact: "E-mail ou WhatsApp *",
    contactPlaceholder: "nom@societe.fr ou +33 ...",
    sizes: "Quantité / pointures EU",
    initial: "2 paires d’essai",
    market: "Pays / transitaire en Chine (facultatif)",
    marketPlaceholder: "ex. France · Société",
    choose: "Coloris à confirmer",
    submit: "Envoyer (Réponse ≤24h)",
    sending: "Envoi en cours…",
    saved: "Demande enregistrée",
    consent: "J’accepte que Beiqiang me contacte pour confirmer le devis et les échantillons.",
    emailFallback: "Préparer un e-mail",
    close: "Fermer",
    quote: "Demande détaillée",
    statusLink: "Suivre ma demande →",
    message: "Merci de confirmer la disponibilité, l’envoi d’échantillons (1–5 j) et vos tarifs FOB.",
    errorContact: "Veuillez indiquer un e-mail ou un numéro WhatsApp.",
  },
  es: {
    order: "Pedir 2 muestras / Cotizar Logo",
    short: "Muestra / Precio",
    routes: [
      { id: "sample", label: "2 muestras (1–5 d)", qty: "2 pares de muestra" },
      { id: "logo", label: "50–100 Logo OEM", qty: "50–100 pares logo OEM" },
      { id: "color", label: "300+ Color OEM", qty: "300 pares color OEM" },
    ],
    model: "Modelo / color",
    contact: "Correo o WhatsApp *",
    contactPlaceholder: "nombre@empresa.es o +34 ...",
    sizes: "Cantidad / tallas EU",
    initial: "2 pares de muestra",
    market: "País o agente en China (opcional)",
    marketPlaceholder: "p. ej. España · Empresa",
    choose: "Color por confirmar",
    submit: "Enviar solicitud (≤24h)",
    sending: "Enviando solicitud…",
    saved: "Solicitud guardada",
    consent: "Acepto que Beiqiang me contacte para confirmar muestras y precios FOB.",
    emailFallback: "Preparar correo",
    close: "Cerrar",
    quote: "Consulta completa",
    statusLink: "Consultar estado →",
    message: "Por favor, confirmen disponibilidad, envío de muestras (1–5 días) y precios FOB.",
    errorContact: "Indique un correo electrónico o número de WhatsApp.",
  },
} as const;

export default function ProductSampleActions({ product, locale, children }: {
  product: Product; locale: PublicLocale; children: ReactNode;
}) {
  const c = copy[locale];
  const { colour, ready } = useProductColour(product);
  const dialog = useRef<HTMLDialogElement>(null);
  const startedAt = useRef(0);
  const [routeId, setRouteId] = useState<string>("sample");
  const [contact, setContact] = useState("");
  const [quantity, setQuantity] = useState<string>(c.initial);
  const [market, setMarket] = useState("");
  const [website, setWebsite] = useState("");
  const [consent, setConsent] = useState(true);
  const [status, setStatus] = useState<{ kind: "idle" | "sending" | "success" | "error"; message: string }>({ kind: "idle", message: "" });
  const [access, setAccess] = useState<{ reference: string; accessCode: string } | null>(null);

  useEffect(() => {
    startedAt.current = Date.now() - 2500;
  }, []);

  const colourLabel = !colour ? c.choose : locale === "en" ? colour.name
    : locale === "zh" ? colorZh(colour.name) : productColour(colour.name, locale);
  const model = product.code + " · " + colourLabel;
  const message = [c.message, model, c.sizes + ": " + quantity, market && `${c.market}: ${market}`, contact && (c.contact + ": " + contact)].filter(Boolean).join("\n");
  const whatsapp = "https://wa.me/8618959805256?text=" + encodeURIComponent(message);
  const mailto = "mailto:sales@beiqiang.online?subject=" + encodeURIComponent(`${product.code} sample / OEM quote`) + "&body=" + encodeURIComponent(message);

  const openSample = () => {
    if (!startedAt.current) startedAt.current = Date.now() - 2500;
    dialog.current?.showModal();
    trackEvent("quick_quote_open", { context: "product_sample_modal", styleCode: product.code });
    trackEvent("form_start", { context: "quick_sample", styleCode: product.code });
  };
  const whatsappClick = () => trackEvent("whatsapp_click", { styleCode: product.code, linkType: "sample" });
  const mobileSlot = ready ? document.getElementById("mobile-product-actions") : null;

  async function submitSample(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const rawContact = contact.trim();
    if (!rawContact) {
      setStatus({ kind: "error", message: c.errorContact });
      return;
    }
    const { email, whatsapp: whatsappVal } = parseQuickContact(rawContact);
    if (!email && !whatsappVal) {
      setStatus({ kind: "error", message: c.errorContact });
      return;
    }
    const marketClean = market.trim() || "To confirm";
    setStatus({ kind: "sending", message: c.sending });
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: email ? email.split("@")[0].slice(0, 80) || "B2B Buyer" : "B2B Buyer",
          company: marketClean,
          buyerType: "Importer / wholesaler",
          market: marketClean,
          quantity: quantity.trim() || c.initial,
          sampleQuantity: routeId === "sample" ? (quantity.trim() || c.initial) : "",
          bulkQuantity: routeId !== "sample" ? (quantity.trim() || c.initial) : "",
          email,
          whatsapp: whatsappVal,
          website,
          consent,
          preferredResponseLanguage: locale,
          styleCode: product.code,
          styleLabel: `${product.code} — ${product.name}`,
          context: routeId === "sample" ? "sample_request" : "quick_inquiry",
          projectPath: "base_style_adaptation",
          requirements: [
            `Quick PDP request (${routeId}) for ${product.code}`,
            `Colour: ${colour?.name || "To confirm"}`,
            `Quantity / sizes / notes: ${quantity.trim() || c.initial}`,
            market.trim() ? `Destination / forwarder: ${market.trim()}` : "",
          ].filter(Boolean).join("\n"),
          formStartedAt: startedAt.current || Date.now() - 3000,
          attribution: getInquiryAttribution(),
          page: window.location.pathname,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) throw new Error(result.message || "Could not save request.");
      const details = { reference: result.reference, accessCode: result.accessCode || "" };
      setAccess(details);
      if (details.accessCode) {
        try { localStorage.setItem("beiqiang_last_inquiry_access", JSON.stringify(details)); } catch { /* ignore */ }
      }
      setStatus({
        kind: "success",
        message: locale === "zh"
          ? `需求已保存（编号：${details.reference}），泉州厂方 24 小时内直复。可直接点下方 WhatsApp 加快核对。`
          : `Request saved (Ref: ${details.reference}). We reply within 24h — or message WhatsApp below for instant confirmation.`,
      });
      trackEvent("quick_quote_submit", { context: "product_sample_modal", styleCode: product.code, reference: details.reference });
      trackEvent("form_submit", { context: "quick_sample", styleCode: product.code, reference: details.reference });
    } catch (error) {
      setStatus({
        kind: "error",
        message: error instanceof Error ? error.message : "Could not save request. Use WhatsApp or email below.",
      });
    }
  }

  return <>
    <button className="button btn-primary" type="button" onClick={openSample}>{c.order}</button>
    {children}
    <dialog id="quick-sample" className="sample-dialog" ref={dialog} aria-labelledby="sample-dialog-title" data-clarity-mask="true">
      <header><h2 id="sample-dialog-title">{c.order}</h2><button type="button" onClick={() => dialog.current?.close()} aria-label={c.close}>×</button></header>
      <form onSubmit={submitSample}>
        <div className="sample-route-pills" role="group" aria-label="Order tier">
          {c.routes.map(route => (
            <button
              key={route.id}
              type="button"
              className={routeId === route.id ? "is-active" : ""}
              aria-pressed={routeId === route.id}
              onClick={() => { setRouteId(route.id); setQuantity(route.qty); }}
            >
              {route.label}
            </button>
          ))}
        </div>
        <label>{c.model}<input readOnly value={model} /></label>
        <label>{c.contact}<input type="text" autoComplete="email" required maxLength={160} placeholder={c.contactPlaceholder} value={contact} onChange={e => setContact(e.target.value)} /></label>
        <label>{c.sizes}<input required maxLength={160} value={quantity} onChange={e => setQuantity(e.target.value)} /></label>
        <label>{c.market}<input type="text" maxLength={160} placeholder={c.marketPlaceholder} value={market} onChange={e => setMarket(e.target.value)} /></label>
        <label className="form-honeypot" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={website} onChange={e => setWebsite(e.target.value)} /></label>
        <label className="form-consent"><input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} required /><span>{c.consent}</span></label>
        <button type="submit" className="button btn-primary" disabled={status.kind === "sending" || status.kind === "success"}>
          {status.kind === "sending" ? c.sending : status.kind === "success" ? c.saved : c.submit}
        </button>
        {status.message && <p className={`form-note form-note-${status.kind}`} aria-live="polite">{status.message}</p>}
        {status.kind === "success" && access && (
          <Link className="studio-text-link" href={locale === "zh" ? "/zh/inquiry-status/" : "/inquiry-status/"}>{c.statusLink}</Link>
        )}
        <a className="button button-secondary" href={whatsapp} onClick={whatsappClick} target="_blank" rel="noreferrer">WhatsApp ↗</a>
        <div className="sample-dialog-links">
          <a href={mailto} onClick={() => trackEvent("email_click", { styleCode: product.code, linkType: "sample_fallback" })}>{c.emailFallback}</a>
          <a href={localizedPath("/request-quote", locale)}>{c.quote}</a>
        </div>
      </form>
    </dialog>
    {mobileSlot && createPortal(<nav className="mobile-product-bar" aria-label={c.quote}>
      <a href={whatsapp} onClick={whatsappClick} target="_blank" rel="noreferrer">WhatsApp</a>
      <button type="button" className="btn-primary" onClick={openSample} aria-label={c.order}>{c.short}</button>
      <div>{children}</div>
    </nav>, mobileSlot)}
  </>;
}
