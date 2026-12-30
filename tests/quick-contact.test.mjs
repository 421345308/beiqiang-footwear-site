import assert from "node:assert/strict";
import test from "node:test";
import { parseQuickContact } from "../app/lib/quick-contact.ts";
import { validateInquiry } from "../edgeone-deploy/cloud-functions/api/inquiries.js";

test("parseQuickContact extracts email, WhatsApp, or both without breaking inquiry validation", () => {
  assert.deepEqual(parseQuickContact("buyer@brand.com"), { email: "buyer@brand.com", whatsapp: "" });
  assert.deepEqual(parseQuickContact("+1 555-867-5309"), { email: "", whatsapp: "+1 555-867-5309" });
  assert.deepEqual(parseQuickContact("John <Buyer@Brand.co.uk> / +44 7700 900123"), {
    email: "buyer@brand.co.uk",
    whatsapp: "John +44 7700 900123",
  });
  assert.deepEqual(parseQuickContact("   "), { email: "", whatsapp: "" });
});

test("validateInquiry accepts quick_dock submissions from breathable-knit-walking-shoes-oem", () => {
  const now = Date.now();
  const parsed = parseQuickContact("sales@acme-shoes.com / +1 415 555 0199");
  const result = validateInquiry({
    name: "sales",
    company: "USA · Acme Shoes",
    buyerType: "Importer / wholesaler",
    market: "USA · Acme Shoes",
    quantity: "2-pair sample / FOB price sheet",
    email: parsed.email,
    whatsapp: parsed.whatsapp,
    consent: true,
    preferredResponseLanguage: "en",
    styleCode: "CATALOG-2026",
    styleLabel: "Quick inquiry from OEM / ODM sourcing program",
    context: "quick_dock",
    sourcingProgram: "breathable-knit-walking-shoes-oem",
    projectPath: "base_style_adaptation",
    formStartedAt: now - 3000,
    page: "/solutions/breathable-knit-walking-shoes-oem/",
  }, now);
  assert.equal("error" in result, false);
  assert.equal(result.inquiry.email, "sales@acme-shoes.com");
  assert.equal(result.inquiry.whatsapp, "+1 415 555 0199");
  assert.equal(result.inquiry.sourcingProgram, "breathable-knit-walking-shoes-oem");
});

test("validateInquiry accepts frictionless 4-field quick_inquiry with 0 shortlisted styles", () => {
  const now = Date.now();
  const parsed = parseQuickContact("founder@comfortdtc.com");
  const result = validateInquiry({
    email: parsed.email,
    whatsapp: parsed.whatsapp,
    consent: true,
    context: "quick_inquiry",
    sourcingProgram: "wide-toe-hero",
    requirements: "50-100 pairs BQ002 with insole logo, 25 pairs/ctn polybag",
    formStartedAt: now - 3500,
    page: "/",
  }, now);
  assert.equal("error" in result, false);
  assert.equal(result.inquiry.styleCode, "CATALOG-2026");
  assert.equal(result.inquiry.sourcingProgram, "wide-toe-hero");
  assert.equal(result.inquiry.email, "founder@comfortdtc.com");
});
