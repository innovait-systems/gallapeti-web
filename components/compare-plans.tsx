import { compareGroups, type Cell } from "@/lib/plan-compare";
import { site } from "@/site.config";

const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const yearly = (plans: readonly { price: number; period: string }[]) => plans.find((p) => p.period === "year");

const columns = [
  { name: "Free", price: "₹0", sub: "forever" },
  { name: "Growth", price: `${rupees(site.growthPlans[0].price)} / month`, sub: `or ${rupees(yearly(site.growthPlans)!.price)} / year` },
  { name: "Pro", price: `${rupees(site.proPlans[0].price)} / month`, sub: `or ${rupees(yearly(site.proPlans)!.price)} / year` },
  { name: "Pro Plus", price: `${rupees(site.proPlusPlans[0].price)} / month`, sub: `or ${rupees(yearly(site.proPlusPlans)!.price)} / year` },
];

function CellView({ value }: { value: Cell }) {
  if (value === true)
    return (
      <span className="text-lg font-bold text-brand-600">
        <span aria-hidden="true">✓</span>
        <span className="sr-only">Included</span>
      </span>
    );
  if (value === false)
    return (
      <span className="text-ink-soft/50">
        <span aria-hidden="true">–</span>
        <span className="sr-only">Not included</span>
      </span>
    );
  return <span className="text-xs text-ink md:text-sm">{value}</span>;
}

/** Every feature, plan by plan. Closed by default under the plan cards; opens without JavaScript. */
export function ComparePlans() {
  return (
    <details className="group mt-8 rounded-2xl border border-ink/10 bg-white">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
        <span>Compare all features</span>
        <span aria-hidden="true" className="text-brand-600 transition-transform group-open:rotate-180">
          ▾
        </span>
      </summary>
      <div className="relative overflow-x-auto border-t border-ink/10">
        <table className="w-full min-w-[580px] table-fixed border-collapse text-left">
          <caption className="sr-only">{site.name} plans compared, feature by feature</caption>
          <thead>
            <tr className="bg-gold-soft">
              <th scope="col" className="sticky left-0 z-10 w-[140px] bg-gold-soft px-3 md:w-[36%] md:px-4 py-4 text-sm font-medium text-ink-soft">
                Feature
              </th>
              {columns.map((c) => (
                <th key={c.name} scope="col" className="px-3 py-4 text-center align-top">
                  <span className="block text-base font-bold text-ink">{c.name}</span>
                  <span className="block text-sm font-semibold text-ink">{c.price}</span>
                  <span className="block text-xs font-normal text-ink-soft">{c.sub}</span>
                  {c.name === "Pro" ? (
                    <span className="mt-1 inline-block rounded-full bg-gold px-2 py-0.5 text-[11px] font-semibold text-ink">14 days free</span>
                  ) : null}
                </th>
              ))}
            </tr>
          </thead>
          {compareGroups.map((g) => (
            <tbody key={g.title}>
              <tr>
                <th colSpan={5} scope="colgroup" className="bg-brand-50 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-brand-800">
                  <span className="sticky left-4">{g.title}</span>
                </th>
              </tr>
              {g.rows.map((r) => (
                <tr key={r.feature} className="border-t border-ink/10">
                  <th scope="row" className="sticky left-0 z-10 bg-white px-3 py-3 text-[13px] leading-snug md:px-4 md:text-[15px] font-normal text-ink-soft">
                    {r.feature}
                  </th>
                  {r.cells.map((v, i) => (
                    <td key={columns[i]!.name} className="px-3 py-3 text-center">
                      <CellView value={v} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
      <p className="border-t border-ink/10 px-6 py-4 text-sm text-ink-soft">
        Prices through Google Play; quarterly plans too. You keep the price you subscribed at.{" "}
        <a href={`${site.helpUrl}/settings/galla-peti-pro`} className="font-medium text-ink underline">
          More about the plans
        </a>
      </p>
    </details>
  );
}
