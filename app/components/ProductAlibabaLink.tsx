"use client";

import type { PublicLocale } from "../lib/public-locales";

const trustCopy: Record<PublicLocale, string> = {
  en: "Trade Assurance & bilateral contract supported for formal orders",
  zh: "正式大货订单支持阿里国际站信保交易或双边正式购销合同",
  de: "Trade Assurance und bilateraler Kaufvertrag für formelle Bestellungen unterstützt",
  fr: "Trade Assurance et contrat bilatéral pris en charge pour les commandes formelles",
  es: "Trade Assurance y contrato bilateral disponibles para pedidos formales",
};

export default function ProductAlibabaLink({
  locale,
  className,
}: {
  code: string;
  productId?: string;
  locale: PublicLocale;
  className: string;
}) {
  return (
    <span className={`${className} trade-assurance-badge`} data-trade-assurance="true">
      <span aria-hidden="true">✓</span> {trustCopy[locale]}
    </span>
  );
}
