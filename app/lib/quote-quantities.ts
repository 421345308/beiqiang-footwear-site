type QuantityLine = { quantity?: string };

// The catalogue quantity field is labelled in pairs. Free-text specifications
// and other units remain intact until a buyer and seller agree on a pair count.
export function exactPairCount(text: string): number | null {
  const match = text.trim().match(/^(\d+|\d{1,3}(?:,\d{3})+|\d{1,3}(?:[ \u00a0\u202f]\d{3})+)\s*(?:pairs?|paires?|paare?|par(?:es)?|双|雙)?$/iu);
  if (!match) return null;
  const count = Number(match[1].replace(/[,\s]/g, ""));
  return Number.isSafeInteger(count) && count > 0 ? count : null;
}

export function inquiryQuantity(bulk: string, sample: string, lines: QuantityLine[]): string {
  if (bulk.trim()) return bulk.trim();
  if (!lines.some(line => line.quantity?.trim())) return sample.trim();
  const counts = lines.map(line => exactPairCount(line.quantity || ""));
  if (counts.every((count): count is number => count !== null)) {
    const sum = counts.reduce((total, count) => total + count, 0);
    if (Number.isSafeInteger(sum)) return `${sum} ${sum === 1 ? "pair" : "pairs"}`;
  }
  if (lines.length === 1) return lines[0].quantity?.trim() || "";
  return "See quantities by style";
}

type RecordedQuantity = { quantity?: string; bulkQuantity?: string; sampleQuantity?: string; items?: QuantityLine[] };

export function displayedInquiryQuantity(record: RecordedQuantity): string {
  if (record.bulkQuantity?.trim()) return record.bulkQuantity;
  const original = record.quantity || "";
  const lines = record.items || [];
  const generated = original.match(/^(?:\d+ pairs across (\d+) styles|(\d+) styles; quantity to discuss)$/);
  if (generated && Number(generated[1] || generated[2]) === lines.length) {
    return inquiryQuantity("",record.sampleQuantity || "",lines) || original;
  }
  return original || inquiryQuantity("",record.sampleQuantity || "",lines);
}

type StartingLine = QuantityLine & { code: string; colors?: string; sizes?: string };

export function quotationStartingLines(record: Omit<RecordedQuantity, "items"> & { styleCode: string; items?: StartingLine[] }): StartingLine[] {
  if (record.items?.length) return record.items;
  const codes = record.styleCode.split(",").map(code => code.trim()).filter(Boolean);
  return codes.map(code => ({ code, quantity: codes.length === 1 ? displayedInquiryQuantity(record) : "", colors: "", sizes: "" }));
}
