import assert from "node:assert/strict";
import test from "node:test";
import { formatQuotationAmount, quotationChanges, quotationLineAmount, quotationTotal } from "../app/lib/quotation-history.ts";
import { displayedInquiryQuantity, exactPairCount, inquiryQuantity, quotationStartingLines } from "../app/lib/quote-quantities.ts";

function quote(overrides = {}) {
  return { quoteNumber: "BQ-TEST-Q1", version: "1", currency: "USD", tradeTerm: "FOB", validUntil: "2026-09-15", leadTime: "31 days", paymentTerms: "To confirm", packing: "Standard", sampleTerms: "Discuss first", notes: "", lines: [{ code: "BQ001", description: "Black", quantity: "400 pairs", unitPrice: "10.20" }], status: "superseded", issuedAt: "2026-08-20T00:00:00.000Z", buyerDecision: "revision_requested", buyerNote: "", buyerRespondedAt: "", revisionBrief: null, ...overrides };
}

test("calculates a buyer-visible quotation total from issued line values", () => {
  assert.equal(quotationTotal(quote()), 4080);
});

test("buyer-entered ranges, other units and incomplete size runs stay intact", () => {
  const lines = (...quantities) => quantities.map(quantity => ({ quantity }));
  for (const text of ["100–200 pairs", "200 Pieces", "2 pairs EU 42", "12 × 3", "300每色", "1.5"]) {
    assert.equal(exactPairCount(text), null);
    assert.equal(inquiryQuantity("", "", lines(text)), text);
  }
  assert.equal(inquiryQuantity("", "", lines("1,000 pairs", "200 双")), "1200 pairs");
  assert.equal(inquiryQuantity("", "", lines("1")), "1 pair");
  assert.equal(inquiryQuantity("", "", lines("300", "")), "See quantities by style");
  assert.equal(inquiryQuantity("", "", lines("100", "200 Pieces")), "See quantities by style");
  assert.equal(inquiryQuantity("", "2 samples", lines("")), "2 samples");
  assert.equal(inquiryQuantity("500–600 pairs", "2 pairs", lines("300")), "500–600 pairs");
  assert.equal(inquiryQuantity("", "", lines("")), "");
  for (const text of ["1 200 paires","1\u202f200 pares","1200 Paar","1200双"]) assert.equal(exactPairCount(text),1200);
});

test("older auto-summaries use the preserved line text and bulk orders are not duplicated per style", () => {
  const record = {quantity:"100200 pairs across 1 styles",items:[{code:"BQ032",quantity:"100–200 pairs"}]};
  assert.equal(displayedInquiryQuantity(record),"100–200 pairs");
  assert.equal(displayedInquiryQuantity({...record,quantity:"As discussed"}),"As discussed");
  assert.equal(displayedInquiryQuantity({...record,bulkQuantity:"500 pairs total"}),"500 pairs total");
  assert.equal(displayedInquiryQuantity({quantity:"1 styles; quantity to discuss",items:[{quantity:""}],sampleQuantity:"2 samples"}),"2 samples");
  assert.deepEqual(quotationStartingLines({styleCode:"BQ032, BQ052",quantity:"300 pairs"}).map(l=>l.quantity),["",""]);
  assert.equal(quotationStartingLines({styleCode:"BQ032",quantity:"300 pairs"})[0].quantity,"300 pairs");
});

test("financial views calculate only definite whole pairs and a stated unit price", () => {
  const lines = [{quantity:"100",unitPrice:"9.00"},{quantity:"100–200",unitPrice:"9.00"}];
  assert.equal(quotationTotal({lines}), null);
  for (const [quantity,unitPrice] of [["100–200","9"],["2 pieces","9"],["2",""],["2","to confirm"],["2","-8"],["9007199254740999","10"]]) {
    assert.equal(quotationLineAmount({quantity,unitPrice}),null);
  }
  assert.equal(quotationLineAmount({quantity:"3 pairs",unitPrice:"0"}),0);
  assert.equal(quotationTotal({lines:[]}),null);
  assert.equal(quotationTotal({lines:Array(2).fill({quantity:"1 pair",unitPrice:"1.0050"})}),2.02);
  assert.equal(formatQuotationAmount(null,"USD"),"Amount to confirm");
  assert.equal(formatQuotationAmount(null,"USD","zh"),"金额待确认");
  assert.equal(formatQuotationAmount(0,"USD"),"USD 0.00");
});

test("identifies only fields changed between issued quotation versions", () => {
  const next = quote({ quoteNumber: "BQ-TEST-Q2", version: "2", validUntil: "2026-09-30", lines: [{ code: "BQ001", description: "Black", quantity: "800 pairs", unitPrice: "9.80" }] });
  assert.deepEqual(quotationChanges(quote(), next), ["product lines / quantity / unit price", "validity"]);
  assert.deepEqual(quotationChanges(quote(), next, "zh"), ["产品行／数量／单价", "有效期"]);
});
