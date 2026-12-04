// Central business settings. Replace the TODO values with the client's real details.
export const SITE = {
  name: "Comfy Covers Limited",
  short: "Comfy Covers",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  phone: "+254 700 000 000", // TODO
  wa: "254700000000", // TODO: WhatsApp number, international format, no "+"
  email: "sales@comfycovers.co.ke", // TODO
  address: "Nairobi, Kenya", // TODO
  hours: "Mon – Sat · 8:00 am – 6:00 pm",
  mapQuery: "Nairobi, Kenya", // TODO: exact address for Google Maps
  social: { instagram: "#", facebook: "#", tiktok: "#" }, // TODO
  mpesaTill: process.env.NEXT_PUBLIC_MPESA_TILL ?? "000000", // TODO: client's Till No.
  bank: { bank: "Bank name", account: "Comfy Covers Limited · 0000000000", branch: "Branch" }, // TODO
  delivery: { nairobi: 350, nationwide: 700, freeOver: 15000 },
};

export const waLink = (text = "Hello Comfy Covers, I would like to enquire about…") =>
  `https://wa.me/${SITE.wa}?text=${encodeURIComponent(text)}`;

export const money = (n: number) => "KES " + Math.round(n).toLocaleString("en-KE");
