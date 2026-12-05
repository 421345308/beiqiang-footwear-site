"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { buildContextContactLinks, shouldShowContextContact } from "../lib/context-contact";
import { trackEvent } from "../lib/tracking";

const labels = {
  en: ["Contact Beiqiang", "Need sourcing help?", "Email", "Quick inquiry"],
  zh: ["联系贝强", "需要采购协助？", "邮件", "快速询价"],
  de: ["Kontakt zu Beiqiang", "Fragen zum Einkauf?", "E-Mail", "Schnellanfrage"],
  fr: ["Contacter Beiqiang", "Besoin d’un devis ?", "E-mail", "Devis rapide"],
  es: ["Contactar con Beiqiang", "¿Necesita ayuda?", "Correo", "Consulta rápida"],
} as const;

export default function ContextContactDock() {
  const pathname = usePathname() || "/";
  return shouldShowContextContact(pathname) ? <PageContactDock key={pathname} pathname={pathname} /> : null;
}

function PageContactDock({ pathname }: { pathname: string }) {
  const [contentInView, setContentInView] = useState(false);

  useEffect(() => {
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

  const links = buildContextContactLinks(pathname);
  const [label, prompt, email, inquiry] = labels[links.locale];
  const context = pathname.slice(0, 80);
  return (
    <aside
      className={`context-contact-dock${contentInView ? " context-contact-dock-media-hidden" : ""}`}
      aria-hidden={contentInView || undefined}
      aria-label={label}
    >
      <span>{prompt}</span>
      <a href={links.whatsappHref} target="_blank" rel="noreferrer" onClick={() => trackEvent("whatsapp_click", { context, linkType: "context_dock" })}>WhatsApp</a>
      <a href={links.emailHref} onClick={() => trackEvent("email_click", { context, linkType: "context_dock" })}>{email}</a>
      <Link href={links.quoteHref} onClick={event => {
        const dialog = document.getElementById("quick-sample");
        if (dialog instanceof HTMLDialogElement && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
          event.preventDefault();
          dialog.showModal();
        }
      }}>{inquiry}</Link>
    </aside>
  );
}
