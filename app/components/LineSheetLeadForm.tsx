"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { getInquiryAttribution, trackEvent } from "../lib/tracking";
import { parseQuickContact } from "../lib/quick-contact";
import ContactPreferenceFields, { EMPTY_CONTACT_PREFERENCES, type ContactPreferences } from "./ContactPreferenceFields";
import OptionalInquiryDetails from "./OptionalInquiryDetails";
import { versionedCatalogueUrl } from "../lib/catalog-downloads";

const DOWNLOAD_PATH = versionedCatalogueUrl("/downloads/beiqiang-footwear-line-sheet-2026.pdf");

type FormStatus = { kind: "idle" | "sending" | "success" | "error"; message: string };

export default function LineSheetLeadForm() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [buyerType, setBuyerType] = useState("Importer / wholesaler");
  const [market, setMarket] = useState("");
  const [direction, setDirection] = useState("Wide toe box walking shoes");
  const [quantity, setQuantity] = useState("");
  const [contact, setContact] = useState("");
  const [notes, setNotes] = useState("");
  const [contactPreferences, setContactPreferences] = useState<ContactPreferences>(EMPTY_CONTACT_PREFERENCES);
  const [website, setWebsite] = useState("");
  const [consent, setConsent] = useState(true);
  const [status, setStatus] = useState<FormStatus>({
    kind: "idle",
    message: "We review every request personally and reply within 24 hours with ready-stock colours and FOB tiers.",
  });
  const [access, setAccess] = useState<{ reference: string; accessCode: string } | null>(null);
  const startedAt = useRef(0);
  const startedTracked = useRef(false);

  useEffect(() => { startedAt.current = Date.now() - 2200; }, []);

  function markStarted() {
    if (!startedAt.current) startedAt.current = Date.now() - 2200;
    if (startedTracked.current) return;
    startedTracked.current = true;
    trackEvent("line_sheet_form_start", { context: "line_sheet" });
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const { email, whatsapp } = parseQuickContact(contact);
    if (!email && !whatsapp) {
      setStatus({ kind: "error", message: "Please enter an email address or WhatsApp number so our Quanzhou team can reply." });
      return;
    }
    setStatus({ kind: "sending", message: "Saving your line sheet request…" });
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim() || (email ? email.split("@")[0].slice(0, 80) : "") || "Catalogue Buyer",
          company: company.trim() || market.trim() || "To confirm",
          buyerType,
          market: market.trim() || "To confirm",
          quantity: quantity.trim() || "To discuss",
          email,
          whatsapp,
          website,
          consent,
          ...contactPreferences,
          styleCode: "CATALOG-2026",
          styleLabel: "Beiqiang Wholesale Footwear Line Sheet",
          context: "line_sheet",
          projectPath: "base_style_adaptation",
          requirements: `Catalogue interest: ${direction}. ${notes || "Buyer requested FOB tiers and wide-toe/flyknit selection advice."}`,
          formStartedAt: startedAt.current || Date.now() - 3000,
          attribution: getInquiryAttribution(),
          page: window.location.pathname,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) throw new Error(result.message || "The catalogue request could not be saved.");
      const details = { reference: result.reference, accessCode: result.accessCode || "" };
      setAccess(details);
      if (details.accessCode) {
        try { localStorage.setItem("beiqiang_last_inquiry_access", JSON.stringify(details)); } catch { /* ignore */ }
      }
      setStatus({ kind: "success", message: `Request saved (Ref: ${details.reference}). Download the PDF below — we reply within 24 hours.` });
      trackEvent("line_sheet_request", { context: "line_sheet", reference: details.reference });
    } catch (error) {
      setStatus({ kind: "error", message: error instanceof Error ? error.message : "The catalogue request could not be saved." });
    }
  }

  return (
    <form className="line-sheet-form" onSubmit={submit} onFocus={markStarted} aria-label="Request footwear selection advice">
      <div className="line-sheet-form-heading">
        <p className="eyebrow">FACTORY LINE SHEET &amp; FOB TIERS</p>
        <h2>Get FOB tiers &amp; stock advice.</h2>
        <p>15-second brief — unlock the PDF line sheet and receive 2-pair sample &amp; 50–100 pair Logo OEM pricing within 24h.</p>
      </div>
      <div className="line-sheet-form-grid">
        <label className="form-full">
          Email or WhatsApp *
          <input
            type="text"
            required
            value={contact}
            onChange={event => setContact(event.target.value)}
            autoComplete="email"
            maxLength={180}
            placeholder="name@company.com or +1 ... WhatsApp"
          />
        </label>
        <label>
          Product direction
          <select value={direction} onChange={event => setDirection(event.target.value)}>
            <option>Wide toe box walking shoes</option>
            <option>Flyknit slip-ons (50–100 Logo OEM)</option>
            <option>Standing work &amp; knit dress oxfords</option>
            <option>Extended big sizes (EU 46–48)</option>
            <option>Fleece-lined 6E winter styles</option>
            <option>Amazon FBA / Shopify DTC shortlist</option>
          </select>
        </label>
        <label>
          Target country or forwarder (optional)
          <input value={market} onChange={event => setMarket(event.target.value)} maxLength={120} placeholder="USA, EU, or China forwarder" />
        </label>
        <OptionalInquiryDetails title="Add name, company, quantity or custom notes (optional)">
          <label>Contact name<input value={name} onChange={event => setName(event.target.value)} autoComplete="name" maxLength={100} placeholder="Your name" /></label>
          <label>Company / brand<input value={company} onChange={event => setCompany(event.target.value)} autoComplete="organization" maxLength={160} placeholder="Company or brand" /></label>
          <label>
            Buyer type
            <select value={buyerType} onChange={event => setBuyerType(event.target.value)}>
              <option>Importer / wholesaler</option>
              <option>Amazon / TikTok seller</option>
              <option>Brand / private label</option>
              <option>Sourcing agent</option>
            </select>
          </label>
          <label>Estimated quantity<input value={quantity} onChange={event => setQuantity(event.target.value)} maxLength={80} placeholder="e.g. 2-pair sample, 50–100 logo OEM, 300+ custom color" /></label>
          <ContactPreferenceFields value={contactPreferences} onChange={setContactPreferences} />
          <label className="form-full">Short sourcing note<textarea value={notes} onChange={event => setNotes(event.target.value)} maxLength={1200} rows={3} placeholder="Preferred styles, EU sizes, colours or logo placement" /></label>
        </OptionalInquiryDetails>
        <label className="form-honeypot" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={website} onChange={event => setWebsite(event.target.value)} /></label>
        <label className="form-consent">
          <input type="checkbox" checked={consent} onChange={event => setConsent(event.target.checked)} required />
          <span>I agree that Beiqiang may reply with the line sheet, stock availability and FOB quotation.</span>
        </label>
      </div>
      <button className="button btn-primary" type="submit" disabled={status.kind === "sending" || status.kind === "success"}>
        {status.kind === "sending" ? "Saving request…" : status.kind === "success" ? "Unlocked — Download below" : "Get Line Sheet & FOB Tiers"}
      </button>
      <p className={`form-note form-note-${status.kind}`} aria-live="polite">{status.message}</p>
      {status.kind === "success" && access ? (
        <div className="line-sheet-download">
          <a className="button button-light" href={DOWNLOAD_PATH} download onClick={() => trackEvent("line_sheet_download", { context: "line_sheet", reference: access.reference, linkType: "pdf" })}>
            Download the PDF Line Sheet ↓
          </a>
          <p><strong>Private status code:</strong> {access.accessCode || "Sent separately"}</p>
          <Link href="/inquiry-status/">Check follow-up status →</Link>
        </div>
      ) : null}
    </form>
  );
}
