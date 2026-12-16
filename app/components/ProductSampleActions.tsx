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
    order: "Order 2-Pair Sample",
    short: "2-pair sample",
    model: "Model / colour",
    contact: "Email or WhatsApp",
    contactPlaceholder: "name@company.com or +1 ...",
    sizes: "Quantity / EU sizes",
    initial: "2 pairs",
    market: "Destination country / company (optional)",
    marketPlaceholder: "e.g. USA · ABC Footwear",
    choose: "Colour to confirm",
    submit: "Submit 2-pair sample request",
    sending: "Submitting sample request…",
    saved: "Sample request saved",
    consent: "I agree that Beiqiang may contact me to confirm sample availability and quotation.",
    emailFallback: "Or open email draft",
    close: "Close",
    quote: "Full inquiry",
    statusLink: "Check request status →",
    message: "Please confirm availability and quote this 2-pair ready-stock sample request (3–5 working days dispatch).",
    errorContact: "Please enter an email address or WhatsApp number.",
  },
  zh: {
    order: "订购 2 双样品",
    short: "订 2 双样品",
    model: "款号 / 配色",
    contact: "邮箱或 WhatsApp",
    contactPlaceholder: "邮箱或带区号的 WhatsApp 号码",
    sizes: "双数 / 欧码",
    initial: "2 双",
    market: "目标国家 / 公司名（选填）",
    marketPlaceholder: "例如：美国 · 公司名",
    choose: "配色待确认",
    submit: "提交 2 双拿样需求",
    sending: "正在提交拿样需求……",
    saved: "拿样需求已保存",
    consent: "我同意贝强使用以上联系方式核实样品可供情况与报价。",
    emailFallback: "或打开邮件草稿",
    close: "关闭",
    quote: "完整询价",
    statusLink: "查询进度 →",
    message: "请确认以下 2 双现货样品的可供色码及报价（3–5 个工作日发出）。",
    errorContact: "请填写邮箱或 WhatsApp 号码。",
  },
  de: {
    order: "2 Musterpaare bestellen",
    short: "2 Musterpaare",
    model: "Modell / Farbe",
    contact: "E-Mail oder WhatsApp",
    contactPlaceholder: "name@firma.de oder +49 ...",
    sizes: "Paarzahl / EU-Größen",
    initial: "2 Paare",
    market: "Zielland / Firma (optional)",
    marketPlaceholder: "z. B. Deutschland · Firma",
    choose: "Farbe noch offen",
    submit: "Musteranfrage senden",
    sending: "Musteranfrage wird gesendet…",
    saved: "Musteranfrage gespeichert",
    consent: "Ich stimme zu, dass Beiqiang mich zur Musterbestätigung kontaktiert.",
    emailFallback: "Oder E-Mail-Entwurf öffnen",
    close: "Schließen",
    quote: "Vollständige Anfrage",
    statusLink: "Anfragestatus prüfen →",
    message: "Bitte bestätigen Sie die Verfügbarkeit und den Preis für diese Musteranfrage.",
    errorContact: "Bitte geben Sie eine E-Mail-Adresse oder WhatsApp-Nummer an.",
  },
  fr: {
    order: "Commander 2 paires d’essai",
    short: "2 paires d’essai",
    model: "Modèle / coloris",
    contact: "E-mail ou WhatsApp",
    contactPlaceholder: "nom@societe.fr ou +33 ...",
    sizes: "Quantité / pointures EU",
    initial: "2 paires",
    market: "Pays de destination / société (facultatif)",
    marketPlaceholder: "ex. France · Société",
    choose: "Coloris à confirmer",
    submit: "Envoyer la demande d’échantillons",
    sending: "Envoi en cours…",
    saved: "Demande enregistrée",
    consent: "J’accepte que Beiqiang me contacte pour confirmer ces échantillons.",
    emailFallback: "Ou préparer un e-mail",
    close: "Fermer",
    quote: "Demande détaillée",
    statusLink: "Suivre ma demande →",
    message: "Merci de confirmer la disponibilité et le prix de ces échantillons.",
    errorContact: "Veuillez indiquer un e-mail ou un numéro WhatsApp.",
  },
  es: {
    order: "Pedir 2 pares de muestra",
    short: "2 pares de muestra",
    model: "Modelo / color",
    contact: "Correo o WhatsApp",
    contactPlaceholder: "nombre@empresa.es o +34 ...",
    sizes: "Cantidad / tallas EU",
    initial: "2 pares",
    market: "País de destino / empresa (opcional)",
    marketPlaceholder: "p. ej. España · Empresa",
    choose: "Color por confirmar",
    submit: "Enviar solicitud de muestras",
    sending: "Enviando solicitud…",
    saved: "Solicitud guardada",
    consent: "Acepto que Beiqiang me contacte para confirmar estas muestras.",
    emailFallback: "O preparar correo",
    close: "Cerrar",
    quote: "Consulta completa",
    statusLink: "Consultar estado →",
    message: "Por favor, confirmen la disponibilidad y el precio de estas muestras.",
    errorContact: "Indique un correo electrónico o número de WhatsApp.",
  },
};

export default function ProductSampleActions({ product, locale, children }: {
  product: Product; locale: PublicLocale; children: ReactNode;
}) {
  const c = copy[locale];
  const { colour, ready } = useProductColour(product);
  const dialog = useRef<HTMLDialogElement>(null);
  const startedAt = useRef(0);
  const [contact, setContact] = useState("");
  const [quantity, setQuantity] = useState(c.initial);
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
  const mailto = "mailto:sales@beiqiang.online?subject=" + encodeURIComponent(c.order + " · " + product.code) + "&body=" + encodeURIComponent(message);
  const openSample = () => {
    if (!startedAt.current) startedAt.current = Date.now() - 2500;
    dialog.current?.showModal();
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
          name: email ? email.split("@")[0].slice(0, 80) || "Sample Buyer" : "Sample Buyer",
          company: marketClean,
          buyerType: "Importer / wholesaler",
          market: marketClean,
          quantity: quantity.trim() || c.initial,
          sampleQuantity: quantity.trim() || c.initial,
          email,
          whatsapp: whatsappVal,
          website,
          consent,
          preferredResponseLanguage: locale,
          styleCode: product.code,
          styleLabel: `${product.code} — ${product.name}`,
          context: "quick_sample",
          projectPath: "base_style_adaptation",
          requirements: [
            `Quick 2-pair sample request for ${product.code}`,
            `Colour: ${colour?.name || "To confirm"}`,
            `Quantity / EU sizes: ${quantity.trim() || c.initial}`,
            market.trim() ? `Destination / company: ${market.trim()}` : "",
          ].filter(Boolean).join("\n"),
          formStartedAt: startedAt.current || Date.now() - 3000,
          attribution: getInquiryAttribution(),
          page: window.location.pathname,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) throw new Error(result.message || "Could not save sample request.");
      const details = { reference: result.reference, accessCode: result.accessCode || "" };
      setAccess(details);
      if (details.accessCode) {
        try { localStorage.setItem("beiqiang_last_inquiry_access", JSON.stringify(details)); } catch { /* ignore */ }
      }
      setStatus({
        kind: "success",
        message: locale === "zh"
          ? `拿样需求已保存（编号：${details.reference}）。您可直接点击下方 WhatsApp 加快确认。`
          : `Sample request saved (Ref: ${details.reference}). Continue on WhatsApp below for faster dispatch check.`,
      });
      trackEvent("form_submit", { context: "quick_sample", styleCode: product.code, reference: details.reference });
    } catch (error) {
      setStatus({
        kind: "error",
        message: error instanceof Error ? error.message : "Could not save sample request. Use WhatsApp or email below.",
      });
    }
  }

  return <>
    <button className="button btn-primary" type="button" disabled={!ready} onClick={openSample}>{c.order}</button>
    {children}
    <dialog id="quick-sample" className="sample-dialog" ref={dialog} aria-labelledby="sample-dialog-title" data-clarity-mask="true">
      <header><h2 id="sample-dialog-title">{c.order}</h2><button type="button" onClick={() => dialog.current?.close()} aria-label={c.close}>×</button></header>
      <form onSubmit={submitSample}>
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
