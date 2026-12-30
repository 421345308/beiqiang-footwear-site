"use client";

import { useState } from "react";
import type { Product } from "../data/products";
import { fobReferencePrices, formatUsd } from "../data/fob-reference-prices";
import { sampleAvailabilityNotice } from "../data/sample-availability";
import { orderTierCopy, orderTiers, tierQuoteHref } from "../lib/product-order-tier";
import type { PublicLocale } from "../lib/public-locales";
import { useProductColour } from "./ProductColourOptions";

export default function ProductOrderEstimator({ product, locale }: { product: Product; locale: PublicLocale }) {
  const [index, setIndex] = useState(0);
  const { id } = useProductColour(product);
  const copy = orderTierCopy[locale];
  const { pairs } = orderTiers[index];
  const price = fobReferencePrices[product.code]?.tiers.filter(tier => tier.minQty <= pairs).at(-1);
  const availability = index === 0 && sampleAvailabilityNotice(product.code, locale);

  return (
    <fieldset className="product-order-estimator">
      <legend>{copy.heading}</legend>
      <div className="order-tier-options">
        {orderTiers.map((tier, i) => (
          <label key={tier.id}>
            <input
              type="radio"
              name="product-order-tier"
              value={tier.id}
              checked={index === i}
              onChange={() => setIndex(i)}
            />
            <span>
              {copy.names[i]} <small>{copy.minimums[i]}</small>
            </span>
          </label>
        ))}
      </div>
      <div className="order-tier-detail" aria-live="polite" aria-atomic="true">
        <p>{availability ? availability.detail : copy.details[index]}</p>
        <p>
          {price && <strong>{copy.base} · FOB {formatUsd(price.priceUsd, locale)}. </strong>}
          {copy.confirm} {copy.schedule}
        </p>
      </div>
      <a className="studio-text-link order-tier-quote-link" href={tierQuoteHref(product.code, index, id, locale)}>
        {copy.quote} ↗
      </a>
    </fieldset>
  );
}
