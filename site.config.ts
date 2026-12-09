/**
 * Central site configuration — SEO metadata, header/footer, legal pages and mailto links read from here.
 */
export const site = {
  name: "Galla Peti",
  tagline: "Billing app for every Indian shop",
  slogan: "Traditional Trust + Modern Speed",
  description:
    "Galla Peti is a fast, offline billing app for Indian shops — GST bills, thermal printing, UPI QR, WhatsApp bills, khata (customer credit), items from Excel, and sales & profit reports. Free forever.",
  company: "Innovait Systems",

  url: "https://gallapeti.innovait-systems.com",
  supportEmail: "gallapeti@innovait-systems.com",
  // Support WhatsApp: digits for wa.me links, and how it is shown.
  supportWhatsApp: "919176302970",
  supportWhatsAppDisplay: "+91 91763 02970",
  // Step-by-step guides (separate Docusaurus site: gallapeti/docs).
  helpUrl: "https://help.gallapeti.innovait-systems.com",

  // Android app (Google Play). The package is permanent once published.
  androidPackage: "com.innovait.gallapeti",
  // Live on Google Play since October 2026. Empty → the site falls back to "request early access".
  playStoreUrl: "https://play.google.com/store/apps/details?id=com.innovait.gallapeti",
  // Short intro video on our YouTube channel, embedded on the home page in privacy-enhanced mode.
  introVideoId: "p9cHXHbzd0M",
  introVideoUrl: "https://www.youtube.com/watch?v=p9cHXHbzd0M",

  locationLegal: "Chennai, Tamil Nadu, India",
  lastUpdated: "7 December 2026",

  // Google Play subscriptions. Keep in step with the base plans in Play Console
  // (galla_growth = Growth, galla_pro = Pro).
  growthPlans: [
    { label: "Monthly", price: 149, period: "month" },
    { label: "Quarterly", price: 399, period: "3 months" },
    { label: "Yearly", price: 1299, period: "year" },
  ],
  proPlans: [
    { label: "Monthly", price: 299, period: "month" },
    { label: "Quarterly", price: 799, period: "3 months" },
    { label: "Yearly", price: 2499, period: "year" },
  ],
  proPlusPlans: [
    { label: "Monthly", price: 999, period: "month" },
    { label: "Quarterly", price: 2699, period: "3 months" },
    { label: "Yearly", price: 7999, period: "year" },
  ],
} as const;

/** Where every "Get the app" button goes: straight to Google Play once the listing is live. */
export const getAppHref = site.playStoreUrl || "/#get-app";

export const nav = [
  { label: "Features", href: "/#features" },
  { label: "Screens", href: "/#screens" },
  { label: "For your shop", href: "/#shops" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
  { label: "Help", href: site.helpUrl },
  { label: "Support", href: "/support" },
] as const;
