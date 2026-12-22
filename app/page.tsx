import Image from "next/image";
import { Button } from "@/components/button";
import { ComparePlans } from "@/components/compare-plans";
import { FestiveHeroBadge, FestiveLights, FestiveOffer } from "@/components/festive-offer";
import { getAppHref, site } from "@/site.config";

function PlayIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l10.6-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z" />
    </svg>
  );
}

const features = [
  { icon: "⚡", title: "Bill in seconds", body: "Tap items on a grid or list, search by item number, scan barcodes, sell loose items by kg, hold a bill and serve the next customer." },
  { icon: "🖨️", title: "Thermal printing", body: "2\", 3\", 4\" or any custom roll, Bluetooth and Wi-Fi printers. Tamil, Hindi and emoji print properly. Token numbers for food counters." },
  { icon: "🧾", title: "GST-ready bills", body: "CGST/SGST or IGST worked out for you, prices with or without GST, HSN codes and GSTIN check." },
  { icon: "🏷️", title: "MRP & discounts", body: "Sell at MRP, your own price, or a % off — like 80% off MRP for crackers. Bills show what the customer saved." },
  { icon: "📒", title: "Khata (udhaar) book", body: "Put all or part of a bill on a customer's khata, take payments in cash or UPI, and see who owes what. Free. Growth adds WhatsApp reminders and statements." },
  { icon: "🔖", title: "Your own barcode stickers", body: "Give loose and home-packed items a barcode and print stickers — bars or a QR code — on your receipt printer or on A4 label sheets, with MRP and your price. Address labels for parcels too. Weighed packets scan at the right weight. (Pro)" },
  { icon: "📉", title: "Low-stock alerts", body: "Know the moment a bill takes an item down to its level, see everything to reorder in one list, and send the order list to your supplier on WhatsApp. (Growth)" },
  { icon: "📲", title: "UPI QR with amount", body: "Customers scan and pay the exact amount. Add backup UPI IDs and swipe to the next one if a payment fails." },
  { icon: "🗣️", title: "Bill in your language", body: "Tamil, Hindi, Telugu, Kannada, Malayalam, Marathi, Gujarati or Bengali — with English alongside if you like. Free for every shop." },
  { icon: "💬", title: "WhatsApp & SMS bills", body: "Send the bill to the customer's WhatsApp or SMS from your own phone, or share a PDF." },
  { icon: "📊", title: "Sales & profit", body: "Today, this week and this month — sales, bills, profit, payments, top items, with a simple chart." },
  { icon: "📥", title: "Items from Excel", body: "Download the template, fill your price list in Excel or Google Sheets, and import hundreds of items at once." },
  { icon: "📴", title: "Works offline", body: "No internet needed to bill. Everything is saved on your phone, with an automatic daily backup and one-tap backup to Drive or WhatsApp." },
];

const billLanguages = [
  { code: "ta", name: "Tamil", native: "தமிழ்", total: "மொத்தம்", thanks: "நன்றி! மீண்டும் வருக." },
  { code: "hi", name: "Hindi", native: "हिन्दी", total: "कुल", thanks: "धन्यवाद! फिर पधारें।" },
  { code: "te", name: "Telugu", native: "తెలుగు", total: "మొత్తం", thanks: "ధన్యవాదాలు! మళ్ళీ రండి." },
  { code: "kn", name: "Kannada", native: "ಕನ್ನಡ", total: "ಒಟ್ಟು", thanks: "ಧನ್ಯವಾದಗಳು! ಮತ್ತೆ ಬನ್ನಿ." },
  { code: "ml", name: "Malayalam", native: "മലയാളം", total: "ആകെ", thanks: "നന്ദി! വീണ്ടും വരിക." },
  { code: "mr", name: "Marathi", native: "मराठी", total: "एकूण", thanks: "धन्यवाद! पुन्हा भेट द्या." },
  { code: "gu", name: "Gujarati", native: "ગુજરાતી", total: "કુલ", thanks: "આભાર! ફરી પધારજો." },
  { code: "bn", name: "Bengali", native: "বাংলা", total: "মোট", thanks: "ধন্যবাদ! আবার আসবেন।" },
];

const screens = [
  { src: "/screenshots/01-home.webp", alt: "Home: today's sales, profit and bills at a glance" },
  { src: "/screenshots/02-new-sale.webp", alt: "New bill: tap items from a grid with MRP savings" },
  { src: "/screenshots/03-upi.webp", alt: "UPI QR with the amount filled in, swipe for another UPI ID" },
  { src: "/screenshots/04-share.webp", alt: "Send the bill on WhatsApp or SMS, print it or share a PDF" },
  { src: "/screenshots/05-receipt.webp", alt: "GST bill ready for a 2-inch thermal printer" },
  { src: "/screenshots/06-reports.webp", alt: "Sales and profit report for the week" },
  { src: "/screenshots/07-item.webp", alt: "Item with MRP, discount and cost price, showing the margin" },
  { src: "/screenshots/08-excel.webp", alt: "Excel import preview with new, updated and rows to fix" },
  { src: "/screenshots/09-khata.webp", alt: "A customer's khata: what they owe, the limit, and every bill and payment" },
  { src: "/screenshots/10-khata-book.webp", alt: "Khata book: total due and who owes you, biggest first" },
  { src: "/screenshots/11-stickers.webp", alt: "Barcode stickers with MRP and your price, printed on a receipt printer" },
];

const shops = [
  { icon: "🧺", name: "Kirana & grocery", body: "Loose items by kg, barcodes, MRP and stock." },
  { icon: "🎆", name: "Crackers", body: "Big % off MRP, gift boxes, fast billing in the Diwali rush." },
  { icon: "👕", name: "Clothing & fashion", body: "Sizes and colours, MRP with discounts, exchanges." },
  { icon: "💍", name: "Fashion jewellery", body: "Sets and pairs, 3% GST, MRP and offers." },
  { icon: "🏪", name: "Any other shop", body: "Simple item + price billing that just works." },
];

const faqs = [
  { q: "Do I need internet to use Galla Peti?", a: "No. Billing, printing, reports and backups work fully offline. Internet is only used when you choose to share a bill on WhatsApp or email, or print to a Wi-Fi printer on your network." },
  { q: "Which printers work?", a: "Most 2-inch (58mm) and 3-inch (80mm) ESC/POS thermal printers over Bluetooth or Wi-Fi, 4-inch and custom widths, and any printer your phone can reach through Android's print screen (A4, inkjet or Save as PDF)." },
  { q: "Where is my data stored?", a: "On your phone. We don't run servers that receive your bills or items. Use Settings → Backup & restore to save a copy to Google Drive, email or your own WhatsApp." },
  { q: "Can I use it on more than one phone?", a: "Yes. With Galla Peti Pro, link up to 2 counter phones to the owner's phone: each counter bills on its own, and all bills, returns and day closings come together on the owner's phone. Items, prices, stock and staff are sent to the counters. The phones sync inside the shop over Wi-Fi or phone to phone — no internet needed — and if they can't connect, a locked file sent by WhatsApp does the same. Big sellers and exhibitions can go up to 10 phones (main + 9 counters) with Galla Peti Pro Plus, and add counter packs for more. On Growth, the +1 staff add-on gives you one counter phone. Cloud sync from anywhere is planned for Galla Peti Business." },
  { q: "Does it work with Tally?", a: "Yes, with Galla Peti Pro. Reports → Export to Tally makes one file of a month's sales, returns and khata payments. Import it in TallyPrime (Alt+O → Transactions): your own bill numbers, the GST split as printed, customers with GSTIN, and cancelled numbers for void bills. Missing ledgers, customers and items are created, and importing again updates the same bills instead of adding them twice. There's also an item-wise Excel for TallyPrime 4.0+ Excel import or your accountant. Already have customers in Tally? Khata → Import customers from Tally brings them in with phone, GSTIN, address and what they owe." },
  { q: "Can customers buy on credit (khata)?", a: "Yes, free. At payment choose Khata, pick the customer and, if they pay part now, enter it — the rest goes on their khata. Take payments later in cash, UPI or card, and see everyone's balance in the khata book. Set a limit per customer if you like. Galla Peti Growth adds a WhatsApp reminder with your UPI ID, a statement to print or share as a PDF, and ageing to see who has owed you longest. With counter phones, the counters can give khata too and the owner's phone keeps the balances." },
  { q: "Is it really free?", a: "Yes. Unlimited bills, GST, printing, WhatsApp bills, khata (customer credit), returns with credit notes, revising paid bills, Excel import, reports and a daily backup are free forever. Free bills end with a small “Billed with Galla Peti” line." },
  { q: "What do Growth, Pro and Pro Plus add, and how do I pay?", a: "Growth adds voice search, picking customers from your contacts, fast barcode-scanner billing, low-stock alerts, khata reminders, statements and ageing, bills to businesses with their GSTIN, A4 GST invoices and credit notes, GST and item-wise reports with Excel for your accountant, a price list to share on WhatsApp or as a PDF, day-end closing with a cash count, up to 3 months of daily backups, and removes the branding line. Pro adds quotations with a UPI payment QR, your own barcode or QR code stickers (receipt printer or A4 label sheets), address labels and weighed packets, staff PINs with permissions and a sign-in history, up to 2 counter phones with all sales on the owner's phone and counter-wise sales, Tally export and customer import, a stock report for any dates, and offers like “any 3 for ₹100” applied by themselves on the bill. Pro Plus is for big sellers and exhibitions: up to 10 phones (main + 9 counters), events with opening, sold, returned and closing stock counter by counter, a customer purchase report in Excel, and setup help with priority support; counter packs add more counters to Pro or Pro Plus if you need them. On Growth you can add one staff member, with a PIN and their own phone if you like, for ₹499 a year or ₹59 a month. Try all of Pro free for 14 days — no payment or card, it just turns off unless you subscribe. Subscribe in the app (Settings → Plan) — monthly, quarterly or yearly through Google Play, with UPI, card or Play balance. Already subscribed? You keep the price you subscribed at, even when our prices change, and a Growth bought before quotes, stickers and labels moved to Pro keeps them. Cancel anytime in Google Play." },
  { q: "Does it work on a computer?", a: "Not yet — Galla Peti runs on Android phones and tablets. An Android tablet gives you a big screen at the counter and works with the same printer. A computer version is planned for Galla Peti Business." },
  { q: "Can bills print in Tamil, Hindi or another language?", a: "Yes, free for every shop. In Settings → Bill language pick Tamil, Hindi, Telugu, Kannada, Malayalam, Marathi, Gujarati or Bengali, and choose whether English shows alongside. It's used on printed bills, WhatsApp and SMS bills, PDFs, A4 invoices, quotations and credit notes. Item names print just as you type them, in any language." },
  { q: "Does it support GST invoices?", a: "Yes — tax invoices with CGST/SGST or IGST, HSN codes, GSTIN on the bill and a GST summary. You remain responsible for the tax rates you set on your items." },
];

export default function Home() {
  const onPlay = Boolean(site.playStoreUrl);
  return (
    <>
      {/* Hero */}
      <section className="bg-glow relative">
        <FestiveLights />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="inline-flex rounded-full bg-gold-soft px-3 py-1 text-xs font-semibold text-ink">
              Free billing app · Made in India
            </p>
            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
              Simple. Fast. <span className="text-brand-600">Built for every shop.</span>
            </h1>
            <p className="mt-5 text-lg text-ink-soft">
              {site.name} turns your phone into a billing counter — GST bills, thermal printing, UPI QR and WhatsApp bills, even
              without internet.
            </p>
            <p className="mt-3 text-base font-semibold text-brand-600">Peti ka Vishwas, Digital ki Raftaar!</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={getAppHref} variant="gold">
                {onPlay ? "Get it on Google Play — free" : <>Get the app — it&rsquo;s free</>}
              </Button>
              <Button href="/#video" variant="outline">
                <PlayIcon className="h-4 w-4 text-[#FF0000]" />
                Watch the video
              </Button>
              <Button href="/#features" variant="ghost">
                See features
              </Button>
            </div>
            <FestiveHeroBadge />
          </div>
          <div className="flex justify-center">
            <Image src="/logo-full.png" alt={`${site.name} — ${site.slogan}`} width={1570} height={421} className="h-auto w-full max-w-lg" priority />
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16">
        <h2 className="text-3xl font-bold tracking-tight text-ink">Everything a shop counter needs</h2>
        <p className="mt-3 max-w-2xl text-ink-soft">Designed with shopkeepers for the busiest hours — big buttons, few taps, no training needed.</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="rounded-2xl border border-ink/10 bg-white p-6">
              <div className="text-2xl" aria-hidden>{f.icon}</div>
              <h3 className="mt-3 text-lg font-semibold text-ink">{f.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bill language */}
      <section id="language" className="scroll-mt-20 border-t border-ink/10 bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-ink">Bills in your customer&rsquo;s language</h2>
            <p className="mt-3 text-ink-soft">
              Print bill titles, totals, payment and thank-you lines in eight Indian languages — with English alongside if you
              like. Works on any 2-inch or 3-inch thermal printer, on WhatsApp and SMS bills, PDFs and A4 invoices. Free for every
              shop.
            </p>
            <p className="mt-3 text-sm text-ink-soft">
              Item names and your shop name print just as you type them. GSTIN, HSN, CGST/SGST and UPI stay in English, as on
              official bills.
            </p>
            <a href={`${site.helpUrl}/settings/bill-language`} className="mt-5 inline-block font-medium text-brand-600 underline">
              How to set it up
            </a>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {billLanguages.map((l) => (
              <div key={l.name} lang={l.code} className="rounded-xl border border-ink/10 bg-cream p-4">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-semibold text-ink">{l.native}</span>
                  <span className="text-xs text-ink-soft">{l.name}</span>
                </div>
                <div className="mt-2 flex justify-between gap-2 font-mono text-sm text-ink">
                  <span>{l.total} / TOTAL</span><span>₹555.00</span>
                </div>
                <div className="mt-1 text-xs text-ink-soft">{l.thanks}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Screens */}
      <section id="screens" className="scroll-mt-20 border-t border-ink/10 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="text-3xl font-bold tracking-tight text-ink">See it in action</h2>
          <p className="mt-3 max-w-2xl text-ink-soft">A real day at a kirana counter — from the first bill to the profit report.</p>
          <div id="video" className="mt-8 scroll-mt-24">
            <div className="mx-auto max-w-3xl overflow-hidden rounded-3xl border border-ink/10 bg-ink shadow-sm">
              <iframe
                className="aspect-video w-full"
                src={`https://www.youtube-nocookie.com/embed/${site.introVideoId}?rel=0`}
                title={`Watch how ${site.name} works`}
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <p className="mt-3 text-center text-sm text-ink-soft">
              Watch how {site.name} works — billing, printing and WhatsApp bills, no ads, works offline.{" "}
              <a href={site.introVideoUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-600 hover:underline">
                Open on YouTube
              </a>
            </p>
          </div>
          <div className="-mx-5 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4">
            {screens.map((sc) => (
              <Image
                key={sc.src}
                src={sc.src}
                alt={sc.alt}
                width={540}
                height={960}
                className="h-auto w-60 shrink-0 snap-start rounded-2xl border border-ink/10 shadow-sm sm:w-64"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Shops */}
      <section id="shops" className="scroll-mt-20 bg-brand-600">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="text-3xl font-bold tracking-tight text-white">Set up for your kind of shop</h2>
          <p className="mt-3 max-w-2xl text-white/90">Pick what you sell and Galla Peti sets units, GST and billing style to match — with sample items to try a bill in seconds.</p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {shops.map((s) => (
              <div key={s.name} className="rounded-2xl bg-white p-5">
                <div className="text-2xl" aria-hidden>{s.icon}</div>
                <h3 className="mt-2 font-semibold text-ink">{s.name}</h3>
                <p className="mt-1 text-sm text-ink-soft">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16">
        <h2 className="text-3xl font-bold tracking-tight text-ink">Free forever. Growth and Pro when you need more.</h2>
        <FestiveOffer />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-2xl border-2 border-brand-600 bg-white p-7">
            <h3 className="text-xl font-bold text-ink">Free</h3>
            <p className="mt-1 text-3xl font-bold text-brand-600">₹0</p>
            <ul className="mt-5 space-y-2 text-[15px] text-ink-soft">
              {["Unlimited bills", "GST invoices", "Thermal & any-printer printing", "Bills in 8 Indian languages", "Shop logo on bills", "UPI QR, WhatsApp & SMS bills", "Excel import/export", "Khata (udhaar) — credit, part payments, balances", "Returns with credit notes", "Revise a paid bill", "Sales & profit reports", "Daily backup (last 7 days)"].map((x) => (
                <li key={x} className="flex gap-2">
                  <span className="text-brand-600">✓</span>
                  {x}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-ink-soft">Bills end with a small &ldquo;Billed with {site.name}&rdquo; line.</p>
          </div>
          {[
            {
              name: "Growth",
              pitch: "For a busy shop on one phone",
              plans: site.growthPlans,
              intro: "Everything in Free, plus:",
              items: [
                "Voice search — say the item, in English or your language",
                "Pick customers from your phone contacts",
                "Fast entry — barcode scanner or item no. + Enter",
                "Low-stock alerts and an order list for your supplier",
                "Khata reminders, statements (PDF) and ageing",
                "Bill to a business: GSTIN, address, IGST",
                "A4 GST invoice PDF",
                "GST & item reports — any month, quarter or year, Excel for GSTR-1",
                "Share your price list on WhatsApp or as a PDF",
                "Close the day — cash count and day-end summary",
                "Daily backups kept up to 3 months",
                "No branding on bills",
                "Add-on: 1 staff with a PIN, on your phone or their own, ₹499 a year or ₹59 a month",
              ],
            },
            {
              name: "Pro",
              pitch: "For shops with staff, an accountant and up to 3 counters",
              plans: site.proPlans,
              intro: "Everything in Growth, plus:",
              items: [
                "Quotations with a UPI payment QR — change or copy them, then turn them into bills",
                "Barcode or QR code stickers on your receipt printer or A4 label sheets, address labels, weighed packets",
                "Staff PINs — any number of staff, each person signs in, permissions, sign-in history",
                "Up to 2 counter phones, with all sales on the owner's phone — no internet needed (up to 4 with counter packs)",
                "Counter-wise sales — each phone's bills, cash, UPI and card side by side",
                "Export to Tally — sales, returns and khata payments with your bill numbers and GST",
                "Import customers from Tally — phone, GSTIN, address and balance",
                "Stock report — opening, sold, returned and closing for any dates",
                "Offers like 3 for ₹100 — any mix of flavours, applied by itself, with an Offers chip and a “one more” hint on New sale",
              ],
            },
            {
              name: "Pro Plus",
              pitch: "For big sellers, exhibitions and festival sales",
              plans: site.proPlusPlans,
              intro: "Everything in Pro, plus:",
              items: [
                "Up to 10 phones — main + 9 counters, each with its own bill series, no internet needed (up to 20 with counter packs)",
                "Events & sales — opening, sold, returned and closing stock, counter by counter",
                "Customer purchases — who bought what, with business name, phone and counter, in Excel",
                "Setup help and priority WhatsApp support",
              ],
            },
          ].map((tier) => {
            // Lowest first: the monthly price leads, then the longer plans with what they save.
            const [first, ...rest] = tier.plans;
            const monthly = tier.plans.find((p) => p.period === "month");
            const months = (period: string) => (period === "year" ? 12 : period === "month" ? 1 : parseInt(period, 10) || 0);
            const save = (p: { price: number; period: string }) => {
              const pct = monthly && months(p.period) > 1 ? Math.round((1 - p.price / (monthly.price * months(p.period))) * 100) : 0;
              return pct > 0 ? ` (save ${pct}%)` : "";
            };
            return (
              <div key={tier.name} className="rounded-2xl border border-ink/10 bg-gold-soft p-7">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-ink">{tier.name}</h3>
                  {tier.name === "Pro" ? <span className="rounded-full bg-gold px-3 py-1 text-xs font-semibold text-ink">14 days free</span> : null}
                </div>
                <p className="text-sm text-ink-soft">{tier.pitch}</p>
                <p className="mt-2 text-3xl font-bold text-ink">
                  ₹{first!.price.toLocaleString("en-IN")}
                  <span className="text-base font-medium text-ink-soft"> / {first!.period}</span>
                </p>
                <p className="mt-1 text-sm text-ink-soft">
                  {rest.map((p) => `₹${p.price.toLocaleString("en-IN")} / ${p.period}${save(p)}`).join(" · ")}
                </p>
                <p className="mt-4 text-sm font-medium text-ink">{tier.intro}</p>
                <ul className="mt-2 space-y-2 text-[15px] text-ink-soft">
                  {tier.items.map((x) => (
                    <li key={x} className="flex gap-2">
                      <span className="text-ink">★</span>
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        <ComparePlans />
        <p className="mt-6 text-[15px] text-ink-soft">
          <strong className="text-ink">Try all of Pro free for 14 days</strong> &mdash; no payment, no card. Then choose Growth or
          Pro in the app (Settings → Plan) through Google Play. Cancel anytime. <strong className="text-ink">Business</strong>{" "}
          &mdash; cloud sync, unlimited phones and a computer version &mdash; is planned.{" "}
          <a href={`${site.helpUrl}/settings/galla-peti-pro`} className="font-medium text-ink underline">
            About the plans
          </a>
        </p>
      </section>

      {/* Privacy */}
      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="rounded-2xl border border-ink/10 bg-white p-8 md:flex md:items-center md:gap-8">
          <div className="text-4xl" aria-hidden>🔒</div>
          <div>
            <h2 className="text-2xl font-bold text-ink">Your shop data stays on your phone</h2>
            <p className="mt-2 text-ink-soft">
              No sign-up and no account — not even for Growth or Pro. Bills, items and customer numbers are stored on your device — we don&rsquo;t collect them.
              Read our <a href="/privacy" className="font-medium text-brand-600 underline">Privacy Policy</a>.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 border-t border-ink/10 bg-white">
        <div className="mx-auto max-w-3xl px-5 py-16">
          <h2 className="text-3xl font-bold tracking-tight text-ink">Questions</h2>
          <div className="mt-8 divide-y divide-ink/10">
            {faqs.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="cursor-pointer list-none font-semibold text-ink marker:hidden">
                  <span className="flex items-center justify-between gap-4">
                    {f.q}
                    <span className="text-brand-600 transition group-open:rotate-45" aria-hidden>+</span>
                  </span>
                </summary>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Get the app */}
      <section id="get-app" className="scroll-mt-20 bg-glow">
        <div className="mx-auto max-w-3xl px-5 py-20 text-center">
          <Image src="/logo.png" alt="" width={96} height={96} className="mx-auto h-24 w-24" />
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-ink">Get {site.name} on Android</h2>
          {onPlay ? (
            <>
              <p className="mt-3 text-ink-soft">Free on Google Play · Android 7 and newer.</p>
              <div className="mt-8">
                <Button href={site.playStoreUrl} variant="gold">Get it on Google Play</Button>
              </div>
              {/* On a computer? Scan with the phone instead of typing the link. */}
              <div className="mt-8 hidden flex-col items-center gap-2 sm:flex">
                <Image src="/play-qr.svg" alt={`QR code to open ${site.name} on Google Play`} width={144} height={144} className="rounded-xl border border-ink/10 bg-white p-2" />
                <p className="text-sm text-ink-soft">On a computer? Scan with your phone&rsquo;s camera.</p>
              </div>
            </>
          ) : (
            <>
              <p className="mt-3 text-ink-soft">
                {site.name} is launching on Google Play soon. Email us to join early testing and we&rsquo;ll send you the link.
              </p>
              <div className="mt-8">
                <Button href={`mailto:${site.supportEmail}?subject=${encodeURIComponent(`${site.name} early access`)}`} variant="gold">
                  Request early access
                </Button>
              </div>
            </>
          )}
          <p className="mt-6 text-sm text-ink-soft">
            A product of <span className="font-semibold text-ink">{site.company}</span>
          </p>
        </div>
      </section>
    </>
  );
}
