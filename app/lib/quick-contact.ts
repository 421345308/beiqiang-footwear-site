const EMAIL_RE = /[^\s@<>"',;()]+@[^\s@<>"',;()]+\.[^\s@<>"',;()]+/;

export function parseQuickContact(raw: string): { email: string; whatsapp: string } {
  const trimmed = String(raw || "").trim();
  if (!trimmed) return { email: "", whatsapp: "" };
  const match = trimmed.match(EMAIL_RE);
  if (!match) return { email: "", whatsapp: trimmed.slice(0, 80) };
  const email = match[0].toLowerCase().slice(0, 180);
  const remainder = trimmed
    .replace(match[0], "")
    .replace(/[<>()[\]/|,;]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const whatsapp = remainder.replace(/\D/g, "").length >= 6 ? remainder.slice(0, 80) : "";
  return { email, whatsapp };
}
