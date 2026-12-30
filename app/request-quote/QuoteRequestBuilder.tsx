/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { importTierQuote, orderTierLabel } from "../lib/product-order-tier";
import { isWholesaleSlug } from "../lib/public-locales";
import { inquiryQuantity } from "../lib/quote-quantities";
import { parseQuickContact } from "../lib/quick-contact";
import OptionalInquiryDetails from "../components/OptionalInquiryDetails";
import { products } from "../data/products";
import { getInquiryAttribution, trackEvent } from "../lib/tracking";
import {
  readQuoteList,
  saveQuoteList,
  quoteProductHref,
  quoteProductSizeNote,
  quoteUsesOriginalSizeLabels,
  type QuoteLine,
} from "../lib/quote-list";
import InquiryAttachmentUploader from "../components/InquiryAttachmentUploader";
import ContactPreferenceFields, {
  EMPTY_CONTACT_PREFERENCES,
  type ContactPreferences,
} from "../components/ContactPreferenceFields";
import AdaptationBriefFields, { EMPTY_ADAPTATION_BRIEF, type AdaptationBrief } from "../components/AdaptationBriefFields";
import CommercialStartingPoints from "../components/CommercialStartingPoints";
import QuoteListShare from "../components/QuoteListShare";
import { readPrivateLabelConcept } from "../lib/private-label-concept";
import { buyerTypeFromFinder, clearProductFinderBrief, finderBriefLabels, readProductFinderBrief, salesChannelFromFinder, type ProductFinderBrief } from "../lib/product-finder-brief";
import { clearQuoteRequestDraft, readQuoteRequestDraft, saveQuoteRequestDraft, type QuoteRequestDraft } from "../lib/quote-request-draft";
import { mergeSharedQuoteList, parseSharedQuoteCodes, parseSharedQuoteSelection } from "../lib/quote-list-share";
import { sharedImportMessage } from "../lib/quote-share-copy";
import ResourceInquiryContext from "../components/ResourceInquiryContext";
import { buyerResources } from "../data/resources";
import { findInquiryResource, resourceFromProgram } from "../lib/resource-inquiry";

type Status = {
  kind: "idle" | "sending" | "success" | "error";
  message: string;
};

const QUICK_ROUTES = [
  { id: "sample", label: "2-Pair Sample", qty: "2 pairs ready-stock trial (1–5d dispatch)" },
  { id: "logo", label: "50–100 Pairs Logo OEM", qty: "50–100 pairs/style custom logo OEM" },
  { id: "color", label: "300+ Custom Color", qty: "300+ pairs/colour custom colorway (zero sole tooling fee)" },
  { id: "fba", label: "Amazon FBA & Shopify Prep", qty: "Amazon FBA / Shopify DTC prep (25 pairs/ctn polybag)" },
] as const;

export default function QuoteRequestBuilder() {
  const [lines, setLines] = useState<QuoteLine[]>([]);
  const [contact, setContact] = useState("");
  const [selectedRoute, setSelectedRoute] = useState<string>("logo");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [buyerType, setBuyerType] = useState("Importer / wholesaler");
  const [market, setMarket] = useState("");
  const [channel, setChannel] = useState("");
  const [contactPreferences, setContactPreferences] = useState<ContactPreferences>(EMPTY_CONTACT_PREFERENCES);
  const [projectPath, setProjectPath] = useState("base_style_adaptation");
  const [sampleQuantity, setSampleQuantity] = useState("");
  const [bulkQuantity, setBulkQuantity] = useState("");
  const [buyerTargetCost, setBuyerTargetCost] = useState("");
  const [preferredTradeTerm, setPreferredTradeTerm] = useState("not_sure");
  const [deliveryDestination, setDeliveryDestination] = useState("");
  const [deliveryTiming, setDeliveryTiming] = useState("");
  const [existingSole, setExistingSole] = useState("Unsure / discuss first");
  const [changesRequired, setChangesRequired] = useState("");
  const [targetValues, setTargetValues] = useState("");
  const [ndaRequired, setNdaRequired] = useState("No");
  const [requirements, setRequirements] = useState("");
  const [adaptationBrief, setAdaptationBrief] = useState<AdaptationBrief>(EMPTY_ADAPTATION_BRIEF);
  const [sourcingProgram, setSourcingProgram] = useState("");
  const [finderBrief, setFinderBrief] = useState<ProductFinderBrief | null>(null);
  const [website, setWebsite] = useState("");
  const [consent, setConsent] = useState(true);
  const [draftReady, setDraftReady] = useState(false);
  const [shareImportMessage, setShareImportMessage] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle", message: "" });
  const [accessDetails, setAccessDetails] = useState<{ reference: string; accessCode: string } | null>(null);
  const startedAt = useRef(0);

  function applyDraft(draft: QuoteRequestDraft) {
    setName(draft.name);
    setCompany(draft.company);
    setBuyerType(draft.buyerType);
    setMarket(draft.market);
    setChannel(draft.channel);
    const mergedContact = [draft.email, draft.whatsapp].filter(Boolean).join(" / ");
    if (mergedContact) setContact(mergedContact);
    setContactPreferences(draft.contactPreferences);
    setProjectPath(draft.projectPath);
    setSampleQuantity(draft.sampleQuantity);
    setBulkQuantity(draft.bulkQuantity);
    setBuyerTargetCost(draft.buyerTargetCost);
    setPreferredTradeTerm(draft.preferredTradeTerm);
    setDeliveryDestination(draft.deliveryDestination);
    setDeliveryTiming(draft.deliveryTiming);
    setExistingSole(draft.existingSole);
    setChangesRequired(draft.changesRequired);
    setTargetValues(draft.targetValues);
    setNdaRequired(draft.ndaRequired);
    setRequirements(draft.requirements);
    setAdaptationBrief(draft.adaptationBrief);
    setSourcingProgram(draft.sourcingProgram);
  }

  useEffect(() => {
    startedAt.current = Date.now() - 2200;
    trackEvent("quote_builder_view");
    const params = new URLSearchParams(window.location.search);
    const requestedProgram = params.get("program") || "";
    const requestedResource = params.get("resource") || "";
    const requestedPath = params.get("path");
    const requestedConcept = params.get("concept") === "1";
    const sharedShortlist = params.get("shortlist");
    const timer = window.setTimeout(() => {
      const currentLines = readQuoteList();
      const tierQuote = importTierQuote(new URL(window.location.href), currentLines, products, "en");
      if (tierQuote) {
        setLines(tierQuote.lines);
        setShareImportMessage(tierQuote.message);
      } else if (sharedShortlist !== null) {
        const codes = parseSharedQuoteCodes(sharedShortlist, products.map(product => product.code));
        const selections = parseSharedQuoteSelection(window.location.hash, codes);
        const merged = mergeSharedQuoteList(currentLines, codes, products, selections);
        setLines(merged.lines);
        if (merged.imported || merged.updated) saveQuoteList(merged.lines);
        setShareImportMessage(sharedImportMessage("en", codes, merged.imported, currentLines, selections, merged.updated));
        const cleanUrl = new URL(window.location.href);
        cleanUrl.searchParams.delete("shortlist");
        const fragment = new URLSearchParams(cleanUrl.hash.slice(1));
        if (fragment.has("selection")) { fragment.delete("selection"); cleanUrl.hash = fragment.toString(); }
        window.history.replaceState({}, "", `${cleanUrl.pathname}${cleanUrl.search}${cleanUrl.hash}`);
      } else {
        setLines(currentLines);
      }

      const savedDraft = readQuoteRequestDraft();
      if (savedDraft) applyDraft(savedDraft);

      const savedFinderBrief = readProductFinderBrief();
      if (savedFinderBrief?.mode === "matched_shortlist") {
        setFinderBrief(savedFinderBrief);
        setBuyerType(buyerTypeFromFinder(savedFinderBrief.buyerChannel));
        setChannel(current => current || salesChannelFromFinder(savedFinderBrief.buyerChannel));
      }
      if (/^[a-z0-9-]{1,80}$/.test(requestedProgram)) {
        setSourcingProgram(requestedProgram);
        if (requestedProgram === "amazon-fba-shopify-shoe-supplier") setSelectedRoute("fba");
      } else if (findInquiryResource(requestedResource, buyerResources)) {
        setSourcingProgram(`resource-${requestedResource}`);
      }
      if (["base_style_adaptation", "technical_development"].includes(requestedPath || "")) {
        setProjectPath(requestedPath!);
      }
      if (requestedConcept) {
        const concept = readPrivateLabelConcept();
        if (concept) {
          setProjectPath("base_style_adaptation");
          setAdaptationBrief({
            intent: "private_label",
            artworkStatus: concept.artworkStatus,
            brandingPlacement: `${concept.placement}${concept.brandText ? `; brand text: ${concept.brandText}` : ""}`.slice(0, 300),
            colorDirection: "",
            packingLabeling: concept.notes,
          });
          setRequirements(current =>
            current || `Private-label concept for ${concept.styleCode}.${concept.notes ? ` Notes: ${concept.notes}` : ""}`.slice(0, 1000),
          );
        }
      }
      if (isWholesaleSlug(requestedProgram) && params.get("sample") === "2") {
        setSelectedRoute("sample");
        setSampleQuantity("2 pairs");
      }
      setDraftReady(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!draftReady || accessDetails) return;
    const { email, whatsapp } = parseQuickContact(contact);
    const timer = window.setTimeout(() => saveQuoteRequestDraft({
      name, company, buyerType, market, channel, email, whatsapp, contactPreferences, projectPath,
      sampleQuantity, bulkQuantity, buyerTargetCost, preferredTradeTerm, deliveryDestination, deliveryTiming,
      existingSole, changesRequired, targetValues, ndaRequired, requirements, adaptationBrief, sourcingProgram,
    }), 250);
    return () => window.clearTimeout(timer);
  }, [
    draftReady, accessDetails, name, company, buyerType, market, channel, contact, contactPreferences,
    projectPath, sampleQuantity, bulkQuantity, buyerTargetCost, preferredTradeTerm, deliveryDestination,
    deliveryTiming, existingSole, changesRequired, targetValues, ndaRequired, requirements, adaptationBrief, sourcingProgram,
  ]);

  function updateLine(index: number, field: keyof QuoteLine, value: string) {
    const next = lines.map((line, lineIndex) => (lineIndex === index ? { ...line, [field]: value } : line));
    setLines(next);
    saveQuoteList(next);
  }

  function removeLine(code: string) {
    const next = lines.filter(line => line.code !== code);
    setLines(next);
    saveQuoteList(next);
    trackEvent("quote_list_remove", { styleCode: code });
  }

  const technical = projectPath === "technical_development";
  const activeRoute = QUICK_ROUTES.find(r => r.id === selectedRoute) ?? QUICK_ROUTES[1];
  const requestedQuantity = inquiryQuantity(bulkQuantity, sampleQuantity, lines) || activeRoute.qty;

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const { email, whatsapp } = parseQuickContact(contact);
    if (!email && !whatsapp) {
      setStatus({
        kind: "error",
        message: "Please enter an email address or WhatsApp number so our Quanzhou team can reply.",
      });
      return;
    }
    if (preferredTradeTerm === "DDP_request" && !deliveryDestination.trim() && !market.trim()) {
      setStatus({
        kind: "error",
        message: "Add your target country or China forwarder warehouse so we can check freight options.",
      });
      return;
    }

    const resolvedMarket = market.trim() || deliveryDestination.trim() || "To confirm";
    const resolvedName = name.trim() || (email ? email.split("@")[0].slice(0, 80) : "") || "B2B Buyer";
    const resolvedCompany = company.trim() || resolvedMarket;
    const resolvedStyleCode = lines.length ? lines.map(line => line.code).join(", ") : "CATALOG-2026";
    const resolvedStyleLabel = lines.length
      ? lines.map(line => `${line.code} — ${line.name}`).join(" | ")
      : `${activeRoute.label} Inquiry`;
    const combinedRequirements = [
      `Order route: ${activeRoute.label}`,
      requirements.trim(),
    ].filter(Boolean).join("\n");

    setStatus({ kind: "sending", message: "Saving your quote request…" });
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: resolvedName,
          company: resolvedCompany,
          buyerType: selectedRoute === "fba" ? "Amazon / TikTok seller" : buyerType,
          market: `${resolvedMarket}${channel ? ` / ${channel}` : ""}`,
          quantity: requestedQuantity,
          email,
          whatsapp,
          requirements: combinedRequirements,
          website,
          consent,
          ...contactPreferences,
          styleCode: resolvedStyleCode,
          styleLabel: resolvedStyleLabel,
          context: lines.length ? "quote_list" : "quick_inquiry",
          sourcingProgram: sourcingProgram || (selectedRoute === "fba" ? "amazon-fba-shopify-shoe-supplier" : "quick-inquiry"),
          finderBrief,
          page: `${window.location.pathname}${window.location.search}`,
          formStartedAt: startedAt.current || Date.now() - 3000,
          attribution: getInquiryAttribution(),
          projectPath,
          sampleQuantity: sampleQuantity || (selectedRoute === "sample" ? "2 pairs" : ""),
          bulkQuantity: bulkQuantity || (selectedRoute !== "sample" ? activeRoute.qty : ""),
          buyerTargetCost,
          preferredTradeTerm,
          deliveryDestination: deliveryDestination.trim() || resolvedMarket,
          deliveryTiming,
          existingSole: technical ? existingSole : "",
          changesRequired: technical ? changesRequired : "",
          targetValues: technical ? targetValues : "",
          ndaRequired: technical ? ndaRequired : "No",
          adaptationBrief: technical ? EMPTY_ADAPTATION_BRIEF : adaptationBrief,
          items: lines.map(({ code, sourceModel, name: productName, orderTier, quantity: q, colors, sizes, notes }) => ({
            code, sourceModel, name: productName, orderTier, quantity: q, colors, sizes, notes,
          })),
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) throw new Error(result.message || "The quote request could not be saved.");
      const details = { reference: result.reference, accessCode: result.accessCode || "" };
      setAccessDetails(details);
      if (details.accessCode) {
        try { localStorage.setItem("beiqiang_last_inquiry_access", JSON.stringify(details)); } catch { /* ignore */ }
      }
      setStatus({
        kind: "success",
        message: `Quote request saved (Ref: ${result.reference}). Private status code: ${details.accessCode || "sent by email"}. We will reply within 24 hours.`,
      });
      trackEvent("quick_quote_submit", { reference: result.reference, styleCount: lines.length, projectPath });
      trackEvent("quote_request_submit", { reference: result.reference, styleCount: lines.length, projectPath });
      saveQuoteList([]);
      clearQuoteRequestDraft();
      clearProductFinderBrief();
      setFinderBrief(null);
      setLines([]);
    } catch (error) {
      setStatus({
        kind: "error",
        message: error instanceof Error ? error.message : "The quote request could not be saved. Please message us on WhatsApp or email sales@beiqiang.online.",
      });
    }
  }

  return (
    <>
      <section className="quote-builder-hero">
        <p className="eyebrow">DIRECT QUANZHOU FACTORY QUOTE</p>
        <h1>Request samples or FOB pricing in 30 seconds.</h1>
        <p>
          Submit your brief immediately — even if you haven’t shortlisted styles yet. Replies within 24 hours directly from our Quanzhou factory.
        </p>
        <div className="quote-builder-steps">
          <span>01 Choose order route</span>
          <span>02 Share email or WhatsApp</span>
          <span>03 Get FOB quote in ≤24h</span>
        </div>
      </section>
      <section className="section quote-builder-layout">
        <div className="quote-lines">
          <div className="quote-section-heading">
            <div>
              <p className="eyebrow">OPTIONAL STYLE SHORTLIST</p>
              <h2>
                {lines.length
                  ? `${lines.length} shortlisted ${lines.length === 1 ? "style" : "styles"}`
                  : "No styles attached (optional)"}
              </h2>
            </div>
            <Link className="text-link" href="/products/">
              Browse catalogue <span aria-hidden="true">→</span>
            </Link>
          </div>
          {lines.length > 0 && <QuoteListShare lines={lines} importMessage={shareImportMessage} />}
          {lines.length ? (
            lines.map((line, index) => {
              const sizeNote = quoteProductSizeNote(line);
              return (
                <article className="quote-line" key={line.code}>
                  <img src={line.image} alt={`${line.code} ${line.name}`} />
                  <div className="quote-line-copy">
                    <small>{line.code}</small>
                    <h3>{line.name}</h3>
                    {line.orderTier && <p>{orderTierLabel(line.orderTier, "en")}</p>}
                    {sizeNote && <p>{sizeNote}</p>}
                    <Link href={quoteProductHref(line, "en")}>View style specs</Link>
                  </div>
                  <div className="quote-line-fields">
                    <label>
                      Expected pairs
                      <input
                        inputMode="numeric"
                        value={line.quantity}
                        onChange={event => updateLine(index, "quantity", event.target.value)}
                        placeholder="e.g. 100"
                      />
                    </label>
                    <label>
                      Colors
                      <input
                        value={line.colors}
                        onChange={event => updateLine(index, "colors", event.target.value)}
                        placeholder="e.g. black, grey"
                      />
                    </label>
                    <label>
                      Sizes / ratio
                      <input
                        value={line.sizes}
                        onChange={event => updateLine(index, "sizes", event.target.value)}
                        placeholder={quoteUsesOriginalSizeLabels(line) ? "Original size labels" : "e.g. EU 39–46"}
                      />
                    </label>
                    <label>
                      Line note
                      <input
                        value={line.notes}
                        onChange={event => updateLine(index, "notes", event.target.value)}
                        placeholder="Logo or polybag/box note"
                      />
                    </label>
                  </div>
                  <button className="quote-remove" type="button" onClick={() => removeLine(line.code)} aria-label={`Remove ${line.code}`}>
                    Remove
                  </button>
                </article>
              );
            })
          ) : (
            <div className="quote-empty">
              <p>
                <strong>You can submit your quote request right away</strong> without adding product codes — just describe your target category, wide-toe requirement or reference link on the right, or attach specific styles from our catalogue anytime.
              </p>
              <Link className="button button-secondary" href="/products/">
                Optional: add specific styles
              </Link>
            </div>
          )}
        </div>

        <form
          className="quote-request-form quote-request-form-streamlined"
          onSubmit={submit}
          onFocus={() => {
            if (!startedAt.current) startedAt.current = Date.now() - 2200;
          }}
        >
          <div>
            <p className="eyebrow eyebrow-light">FAST FACTORY BRIEF</p>
            <h2>Tell us what you need.</h2>
            {sourcingProgram && !resourceFromProgram(sourcingProgram, buyerResources) && (
              <p className="quote-program-origin">Program: {sourcingProgram.replaceAll("-", " ")}</p>
            )}
          </div>
          <ResourceInquiryContext resource={resourceFromProgram(sourcingProgram, buyerResources)} locale="en" offerReview />
          {finderBrief && (() => {
            const labels = finderBriefLabels(finderBrief);
            return (
              <section className="finder-brief-handoff" aria-label="Imported product finder brief">
                <div><p className="eyebrow">IMPORTED SHORTLIST</p><h3>{finderBrief.styleCodes.join(", ")}</h3></div>
                <dl>
                  <div><dt>Channel</dt><dd>{labels.buyer}</dd></div>
                  <div><dt>Direction</dt><dd>{labels.priority}</dd></div>
                </dl>
                <button type="button" onClick={() => { clearProductFinderBrief(); setFinderBrief(null); }}>Remove</button>
              </section>
            );
          })()}

          <div className="form-grid quote-core-fields">
            <label className="form-full">
              1. Email or WhatsApp *
              <input
                type="text"
                required
                autoComplete="email"
                value={contact}
                onChange={event => setContact(event.target.value)}
                maxLength={180}
                placeholder="name@company.com or +1 ... WhatsApp"
              />
            </label>

            <div className="form-full inquiry-route-selector" role="group" aria-label="Order route">
              <span className="inquiry-route-label">2. Order route</span>
              <div className="inquiry-route-buttons">
                {QUICK_ROUTES.map(route => (
                  <button
                    key={route.id}
                    type="button"
                    className={selectedRoute === route.id ? "is-active" : ""}
                    aria-pressed={selectedRoute === route.id}
                    onClick={() => setSelectedRoute(route.id)}
                  >
                    {route.label}
                  </button>
                ))}
              </div>
            </div>

            <label className="form-full">
              3. Target styles, quantities or brief note
              <textarea
                value={requirements}
                onChange={event => setRequirements(event.target.value)}
                maxLength={3000}
                rows={4}
                placeholder="e.g. BQ002 wide-toe slip-on & BQ-OX01 knit oxford, 2-pair sample first then 100 pairs insole logo, 25-pair OPP polybag cartons…"
              />
            </label>

            <label className="form-full">
              4. Target country or China forwarder warehouse
              <input
                value={market}
                onChange={event => setMarket(event.target.value)}
                maxLength={120}
                placeholder="e.g. USA (Amazon FBA), Germany, UK, or China forwarder warehouse"
              />
            </label>

            <label>
              Your name (optional)
              <input value={name} onChange={event => setName(event.target.value)} autoComplete="name" maxLength={100} placeholder="Your name" />
            </label>
            <label>
              Company / brand (optional)
              <input value={company} onChange={event => setCompany(event.target.value)} autoComplete="organization" maxLength={160} placeholder="Company or store name" />
            </label>
          </div>

          <OptionalInquiryDetails title="Add detailed size ratios, trade terms or tech-pack notes (optional)">
            <fieldset className="form-grid">
              <legend>Order &amp; trade details</legend>
              <label>
                Project path
                <select value={projectPath} onChange={event => setProjectPath(event.target.value)}>
                  <option value="base_style_adaptation">Existing style / Logo OEM / Custom color</option>
                  <option value="technical_development">New last / custom sole tooling / tech pack</option>
                </select>
              </label>
              <label>
                Buyer type
                <select value={buyerType} onChange={event => setBuyerType(event.target.value)}>
                  <option>Importer / wholesaler</option>
                  <option>Amazon / TikTok seller</option>
                  <option>Brand / private label</option>
                  <option>Sourcing agent</option>
                </select>
              </label>
              <label>
                Sales channel
                <input value={channel} onChange={event => setChannel(event.target.value)} maxLength={100} placeholder="Shopify DTC, Amazon FBA, wholesale…" />
              </label>
              <label>
                Sample quantity / EU sizes
                <input value={sampleQuantity} onChange={event => setSampleQuantity(event.target.value)} maxLength={80} placeholder="e.g. 2 pairs, EU 42 & 44" />
              </label>
              <label>
                Estimated bulk quantity
                <input value={bulkQuantity} onChange={event => setBulkQuantity(event.target.value)} maxLength={80} placeholder="e.g. 100 pairs/style or 300 pairs/colour" />
              </label>
              <label>
                Target FOB price (optional)
                <input value={buyerTargetCost} onChange={event => setBuyerTargetCost(event.target.value)} maxLength={120} placeholder="e.g. USD 9.50/pair FOB" />
              </label>
              <label>
                Preferred trade term
                <select value={preferredTradeTerm} onChange={event => setPreferredTradeTerm(event.target.value)}>
                  <option value="not_sure">Not sure — please advise</option>
                  <option value="EXW">EXW Quanzhou</option>
                  <option value="FOB">FOB China port</option>
                  <option value="FCA">FCA China forwarder</option>
                  <option value="DDP_request">China forwarder warehouse / Freight quote by destination</option>
                </select>
              </label>
              <label>
                Delivery destination / forwarder
                <input value={deliveryDestination} onChange={event => setDeliveryDestination(event.target.value)} maxLength={240} placeholder="Destination city/port or China forwarder" />
              </label>
              <label className="form-full">
                Target arrival timing
                <input value={deliveryTiming} onChange={event => setDeliveryTiming(event.target.value)} maxLength={160} placeholder="e.g. Samples this month, bulk next month" />
              </label>
            </fieldset>

            {technical ? (
              <fieldset className="form-grid technical-fields">
                <legend>Technical development / NDA</legend>
                <label>
                  Existing open-mold sole acceptable?
                  <select value={existingSole} onChange={event => setExistingSole(event.target.value)}>
                    <option>Unsure / discuss first</option>
                    <option>Yes, if sample is acceptable</option>
                    <option>No, new tooling may be required</option>
                  </select>
                </label>
                <label>
                  NDA / tech pack required?
                  <select value={ndaRequired} onChange={event => setNdaRequired(event.target.value)}>
                    <option>No</option>
                    <option>Yes</option>
                  </select>
                </label>
                <label className="form-full">
                  Structural or material changes
                  <textarea value={changesRequired} onChange={event => setChangesRequired(event.target.value)} maxLength={1200} rows={3} placeholder="Upper yarn, last width, outsole, branding, packing…" />
                </label>
                <label className="form-full">
                  Target specs / testing notes
                  <textarea value={targetValues} onChange={event => setTargetValues(event.target.value)} maxLength={1600} rows={2} placeholder="Any target weight, hardness or compliance requirements" />
                </label>
              </fieldset>
            ) : (
              <AdaptationBriefFields value={adaptationBrief} onChange={setAdaptationBrief} />
            )}

            <ContactPreferenceFields value={contactPreferences} onChange={setContactPreferences} legend="Response preferences (optional)" />
          </OptionalInquiryDetails>

          <label className="form-honeypot" aria-hidden="true">
            Website
            <input tabIndex={-1} value={website} onChange={event => setWebsite(event.target.value)} />
          </label>
          <label className="quote-consent">
            <input type="checkbox" checked={consent} onChange={event => setConsent(event.target.checked)} required />
            <span>I agree that Beiqiang may reply to me with sample options and FOB pricing.</span>
          </label>
          <button className="button btn-primary quote-submit-primary" type="submit" disabled={status.kind === "sending" || status.kind === "success"}>
            {status.kind === "sending" ? "Sending request…" : status.kind === "success" ? "Request saved" : "Submit Quote Request"}
          </button>
          <p className="quote-friendly-assurance">
            We review every brief personally and reply within 24 hours with sample options, MOQ and FOB quotation.
          </p>
          {status.message && (
            <p className={`quote-status quote-status-${status.kind}`} aria-live="polite">
              {status.message}
            </p>
          )}
          {accessDetails?.accessCode && (
            <>
              <Link className="inquiry-status-link inquiry-status-link-light" href="/inquiry-status/">
                Check this request status →
              </Link>
              <InquiryAttachmentUploader reference={accessDetails.reference} accessCode={accessDetails.accessCode} tone="light" />
            </>
          )}
        </form>
      </section>
      <CommercialStartingPoints />
    </>
  );
}
