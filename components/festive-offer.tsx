"use client";

// Temporary: the Christmas, New Year & Pongal offer (Play offer "festive-2026").
// Everything here hides itself after site.festiveOffer.ends. Delete this file, its three uses
// (layout.tsx, page.tsx hero and pricing) and site.festiveOffer once the offer is over.

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/site.config";

const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const offer = site.festiveOffer;
const lowest = Math.min(...offer.prices.map((p) => p.offer));

/** True while the offer runs. The page is built ahead of time, so check the date in the visitor's browser too. */
function useOfferOn() {
  const [on, setOn] = useState(true);
  useEffect(() => setOn(Date.now() <= Date.parse(offer.ends)), []);
  return on;
}

/** Slim bar above the header on every page. */
export function FestiveBar() {
  if (!useOfferOn()) return null;
  return (
    <div className="bg-brand-700 px-4 py-2 text-center text-sm text-white">
      <span aria-hidden="true">🎄 </span>
      <strong>Festive offer:</strong> yearly plans from <strong className="text-gold">{rupees(lowest)}</strong> for the first year, till{" "}
      {offer.endsLabel}.{" "}
      <Link href="/#pricing" className="font-semibold whitespace-nowrap underline underline-offset-2 hover:text-gold">
        See prices →
      </Link>
    </div>
  );
}

/** Gold pill under the hero buttons. */
export function FestiveHeroBadge() {
  if (!useOfferOn()) return null;
  const growth = offer.prices[0];
  return (
    <Link
      href="/#pricing"
      className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold bg-gold-soft px-4 py-1.5 text-sm font-semibold text-ink hover:bg-gold/30"
    >
      <span aria-hidden="true">🎁</span>
      <span>
        Festive offer: <span className="whitespace-nowrap">{growth.plan} {rupees(growth.offer)}</span>{" "}
        <s className="hidden font-normal text-ink-soft sm:inline" aria-label={`instead of ${rupees(growth.normal)}`}>
          {rupees(growth.normal)}
        </s>{" "}
        <span className="whitespace-nowrap">/ first year</span>
      </span>
    </Link>
  );
}

const bulbs = ["#F5B70A", "#E4572E", "#0F766E", "#F5B70A", "#2E86DE", "#E4572E", "#0F766E"];

/** A string of fairy lights and a few gold stars across the top of the hero. Decoration only. */
export function FestiveLights() {
  if (!useOfferOn()) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-24 overflow-hidden">
      <svg className="absolute inset-x-0 top-0 h-10 w-full" viewBox="0 0 1200 40" preserveAspectRatio="none">
        <path d="M0 6 Q 100 34 200 6 T 400 6 T 600 6 T 800 6 T 1000 6 T 1200 6" fill="none" stroke="#7a6a4a" strokeOpacity="0.35" strokeWidth="1.5" />
      </svg>
      <div className="absolute inset-x-0 top-0 flex justify-between px-[2%]">
        {Array.from({ length: 24 }, (_, i) => (
          <span
            key={i}
            className="festive-bulb mt-[var(--y)] block h-2.5 w-2 rounded-full"
            style={{ background: bulbs[i % bulbs.length], color: bulbs[i % bulbs.length], ["--y" as string]: `${i % 2 ? 18 : 8}px`, animationDelay: `${(i % 5) * 0.4}s` }}
          />
        ))}
      </div>
      {[
        ["8%", "52px", "14px"],
        ["46%", "40px", "10px"],
        ["88%", "58px", "16px"],
      ].map(([left, top, size]) => (
        <span key={left} className="absolute text-gold" style={{ left, top, fontSize: size }}>
          ✦
        </span>
      ))}
    </div>
  );
}

/** Banner above the plan cards. */
export function FestiveOffer() {
  if (!useOfferOn()) return null;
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
