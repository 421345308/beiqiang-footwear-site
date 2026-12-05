"use client";

import { useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import type { Product } from "../data/products";
import { colorZh } from "../data/products-zh";
import { productColour } from "../data/europe-products";
import { localizedPath, type PublicLocale } from "../lib/public-locales";
import { trackEvent } from "../lib/tracking";
import { useProductColour } from "./ProductColourOptions";

const copy = {
  en: { order: "Order 2-Pair Sample", short: "2-pair sample", model: "Model / colour", contact: "Email or WhatsApp", sizes: "Quantity / EU sizes", initial: "2 pairs", choose: "Colour to confirm", email: "Open email draft", close: "Close", quote: "Full inquiry", message: "Please confirm availability and quote this sample request." },
  zh: { order: "订购 2 双样品", short: "订 2 双样品", model: "款号 / 配色", contact: "邮箱或 WhatsApp", sizes: "双数 / 欧码", initial: "2 双", choose: "配色待确认", email: "打开询样邮件草稿", close: "关闭", quote: "完整询价", message: "请确认以下鞋样的可供色码及报价。" },
  de: { order: "2 Musterpaare bestellen", short: "2 Musterpaare", model: "Modell / Farbe", contact: "E-Mail oder WhatsApp", sizes: "Paarzahl / EU-Größen", initial: "2 Paare", choose: "Farbe noch offen", email: "E-Mail-Entwurf öffnen", close: "Schließen", quote: "Vollständige Anfrage", message: "Bitte bestätigen Sie die Verfügbarkeit und den Preis für diese Musteranfrage." },
  fr: { order: "Commander 2 paires d’essai", short: "2 paires d’essai", model: "Modèle / coloris", contact: "E-mail ou WhatsApp", sizes: "Quantité / pointures EU", initial: "2 paires", choose: "Coloris à confirmer", email: "Préparer un e-mail", close: "Fermer", quote: "Demande détaillée", message: "Merci de confirmer la disponibilité et le prix de ces échantillons." },
  es: { order: "Pedir 2 pares de muestra", short: "2 pares de muestra", model: "Modelo / color", contact: "Correo o WhatsApp", sizes: "Cantidad / tallas EU", initial: "2 pares", choose: "Color por confirmar", email: "Preparar correo", close: "Cerrar", quote: "Consulta completa", message: "Por favor, confirmen la disponibilidad y el precio de estas muestras." },
};

export default function ProductSampleActions({ product, locale, children }: {
  product: Product; locale: PublicLocale; children: ReactNode;
}) {
  const c = copy[locale];
  const { colour, ready } = useProductColour(product);
  const dialog = useRef<HTMLDialogElement>(null);
  const [contact, setContact] = useState("");
  const [quantity, setQuantity] = useState(c.initial);
  const colourLabel = !colour ? c.choose : locale === "en" ? colour.name
    : locale === "zh" ? colorZh(colour.name) : productColour(colour.name, locale);
  const model = product.code + " · " + colourLabel;
  const message = [c.message, model, c.sizes + ": " + quantity, contact && (c.contact + ": " + contact)].filter(Boolean).join("\n");
  const whatsapp = "https://wa.me/8618959805256?text=" + encodeURIComponent(message);
  const mailto = "mailto:sales@beiqiang.online?subject=" + encodeURIComponent(c.order + " · " + product.code) + "&body=" + encodeURIComponent(message);
  const openSample = () => dialog.current?.showModal();
  const whatsappClick = () => trackEvent("whatsapp_click", { styleCode: product.code, linkType: "sample" });
  const mobileSlot = ready ? document.getElementById("mobile-product-actions") : null;

  return <>
    <button className="button btn-primary" type="button" disabled={!ready} onClick={openSample}>{c.order}</button>
    {children}
    <dialog id="quick-sample" className="sample-dialog" ref={dialog} aria-labelledby="sample-dialog-title" data-clarity-mask="true">
      <header><h2 id="sample-dialog-title">{c.order}</h2><button type="button" onClick={() => dialog.current?.close()} aria-label={c.close}>×</button></header>
      <form onSubmit={event => { event.preventDefault(); window.location.href = mailto; }}>
        <label>{c.model}<input readOnly value={model} /></label>
        <label>{c.contact}<input type="text" autoComplete="off" required maxLength={160} value={contact} onChange={e => setContact(e.target.value)} /></label>
        <label>{c.sizes}<input required maxLength={160} value={quantity} onChange={e => setQuantity(e.target.value)} /></label>
        <button type="submit" className="button btn-primary">{c.email}</button>
        <a className="button button-secondary" href={whatsapp} onClick={whatsappClick} target="_blank" rel="noreferrer">WhatsApp ↗</a>
        <a href={localizedPath("/request-quote", locale)}>{c.quote}</a>
      </form>
    </dialog>
    {mobileSlot && createPortal(<nav className="mobile-product-bar" aria-label={c.quote}>
      <a href={whatsapp} onClick={whatsappClick} target="_blank" rel="noreferrer">WhatsApp</a>
      <button type="button" className="btn-primary" onClick={openSample} aria-label={c.order}>{c.short}</button>
      <div>{children}</div>
    </nav>, mobileSlot)}
  </>;
}
