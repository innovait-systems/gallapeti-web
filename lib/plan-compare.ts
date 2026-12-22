// The "Compare all features" table under the plan cards on the home page.
// Keep in step with the plan cards (app/page.tsx), the app's plans screen and the help site's table
// (docs/settings/galla-peti-pro.mdx). A cell is true (included), false (not included) or a short text.

export type Cell = boolean | string;
export type CompareRow = { feature: string; cells: [Cell, Cell, Cell, Cell] };
export type CompareGroup = { title: string; rows: CompareRow[] };

const all: [Cell, Cell, Cell, Cell] = [true, true, true, true];
const growth: [Cell, Cell, Cell, Cell] = [false, true, true, true];
const pro: [Cell, Cell, Cell, Cell] = [false, false, true, true];
const proPlus: [Cell, Cell, Cell, Cell] = [false, false, false, true];

export const compareGroups: CompareGroup[] = [
  {
    title: "Billing & printing",
    rows: [
      { feature: "Unlimited bills, GST invoices, UPI QR, returns and credit notes", cells: all },
      { feature: "Thermal or any printer, bills in 8 Indian languages, your logo", cells: all },
      { feature: "No “Billed with Galla Peti” line on bills", cells: growth },
    ],
  },
  {
    title: "Fast billing",
    rows: [
      { feature: "Voice search, pick customers from your contacts", cells: growth },
      { feature: "Fast entry with a barcode scanner or item no.", cells: growth },
      { feature: "Offers like 3 for ₹100, applied by themselves", cells: pro },
    ],
  },
  {
    title: "Customers & khata",
    rows: [
      { feature: "Khata (udhaar): credit, part payments, balances", cells: all },
      { feature: "Khata reminders, statements and ageing", cells: growth },
      { feature: "Bill to a business (GSTIN), A4 GST invoice", cells: growth },
      { feature: "Quotations with a UPI payment QR", cells: pro },
    ],
  },
  {
    title: "Items & stock",
    rows: [
      { feature: "Excel import and export of items", cells: all },
      { feature: "Low-stock alerts and an order list for your supplier", cells: growth },
      { feature: "Barcode or QR stickers, address labels, weighed packets", cells: pro },
      { feature: "Stock report: opening, sold, returned and closing", cells: pro },
    ],
  },
  {
    title: "Reports & accounts",
    rows: [
      { feature: "Sales and profit reports", cells: all },
      { feature: "Sales summary, GST and item reports, GSTR-1 Excel", cells: growth },
      { feature: "Share your price list, close the day with a cash count", cells: growth },
      { feature: "Tally export and customer import", cells: pro },
      { feature: "Counter-wise sales: each phone's cash, UPI and card", cells: pro },
      { feature: "Events & sales, customer purchase report", cells: proPlus },
    ],
  },
  {
    title: "Staff & phones",
    rows: [
      { feature: "Phones billing for the shop", cells: ["1", "1 (2 with +1 staff)", "Up to 3", "Up to 10"] },
      { feature: "Staff with their own PIN", cells: [false, "1, with the add-on", "Any number", "Any number"] },
      { feature: "Add-ons", cells: [false, "+1 staff, ₹59 / month", "Counter packs, up to 5 phones", "Counter packs, up to 20 phones"] },
    ],
  },
  {
    title: "Backup & support",
    rows: [
      { feature: "Automatic daily backups kept for", cells: ["1 week", "3 months", "3 months", "3 months"] },
      { feature: "Setup help and priority WhatsApp support", cells: proPlus },
    ],
  },
];
