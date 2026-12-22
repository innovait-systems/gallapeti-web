"use client";

import { useEffect, useState } from "react";
import { site } from "@/site.config";

const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const offer = site.festiveOffer;
const over = () => Date.now() > Date.parse(offer.ends);

/** Banner above the plan cards while the Play Console yearly offer runs. Hides itself after it ends. */
export function FestiveOffer() {
  // The page is built ahead of time, so check the date again in the visitor's browser.
  const [ended, setEnded] = useState(false);
  useEffect(() => setEnded(over()), []);
  if (ended) return null;

  return (
    <div className="mt-6 rounded-2xl border border-gold bg-gold-soft px-6 py-5">
      <p className="text-lg font-bold text-ink">
        <span aria-hidden="true">🎄 </span>
        {offer.title}: yearly plans for less in your first year
      </p>
      <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2 text-[15px] text-ink">
        {offer.prices.map((p) => (
          <li key={p.plan}>
            <strong>{p.plan}</strong> {rupees(p.offer)}{" "}
            <s className="text-ink-soft" aria-label={`instead of ${rupees(p.normal)}`}>
              {rupees(p.normal)}
            </s>{" "}
            / year
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-ink-soft">
        Subscribe yearly in the app (Settings → Plan) by {offer.endsLabel}. Google Play shows the offer price; it renews at
        the normal price after the first year. Already subscribed? Your price stays as it is.
      </p>
    </div>
  );
}
