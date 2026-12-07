export type CatId = "bedding" | "bath" | "hospitality" | "amenities";
export type ArtType =
  | "duvet" | "cover" | "sheet" | "pillow" | "protector" | "towel"
  | "robe" | "blanket" | "slippers" | "soap" | "cap" | "lotion" | "amenity";

export interface Product {
  id: string;
  slug: string;
  name: string;
  cat: CatId;
  art: ArtType;
  desc: string;
  specs: string[];
  sizes?: { l: string; p: number }[];
  colors: string[];
  price?: number; // used when there are no sizes
  por?: boolean; // price on request (hospitality / bulk)
  stock: number;
  featured?: boolean;
  image?: string; // uploaded photo (overrides the illustration)
}

export const COLORS: Record<string, string> = {
  White: "#FFFFFF", Ivory: "#F1E8D4", Burgundy: "#7A1226",
  Champagne: "#DCC79B", Charcoal: "#4B4547", Sage: "#B9C2B0",
};

export const CATS: { id: CatId; name: string; blurb: string }[] = [
  { id: "bedding", name: "Bedding", blurb: "Duvets, sheets, covers & protectors" },
  { id: "bath", name: "Bath Linen", blurb: "Towels, bath sheets & hotel-grade GSM" },
  { id: "hospitality", name: "Hospitality Linen", blurb: "Hotel-spec bedding, robes & slippers" },
  { id: "amenities", name: "Hotel Amenities", blurb: "Soaps, caps, lotions & room essentials" },
];

const DUV = [{ l: "3 × 6 ft", p: 4200 }, { l: "4 × 6 ft", p: 5200 }, { l: "5 × 6 ft", p: 6200 }, { l: "6 × 6 ft", p: 7400 }];
const BED = [{ l: "3 × 6 ft", p: 1800 }, { l: "4 × 6 ft", p: 2200 }, { l: "5 × 6 ft", p: 2600 }, { l: "6 × 6 ft", p: 3000 }];
const off = (a: { l: string; p: number }[], d: number) => a.map((s) => ({ l: s.l, p: s.p + d }));

/** SAMPLE prices & specs – replace through the admin panel once the client supplies the real catalogue. */
export const SEED: Omit<Product, "slug">[] = [
  { id: "p1", name: "Signature Microfibre Duvet", cat: "bedding", art: "duvet", featured: true, sizes: DUV, colors: ["White", "Ivory", "Burgundy", "Champagne"], stock: 40,
    desc: "A plush, hypoallergenic duvet with a cloud-soft hollowfibre fill and double-stitched edges.", specs: ["Fill: hollowfibre 300 gsm", "Shell: brushed microfibre", "Machine washable"] },
  { id: "p2", name: "Cotton-Rich Bedsheet Set", cat: "bedding", art: "sheet", featured: true, sizes: BED, colors: ["White", "Ivory", "Burgundy", "Champagne", "Charcoal"], stock: 55,
    desc: "A crisp, breathable set: one flat sheet, one fitted sheet and two pillowcases.", specs: ["200 thread count", "Cotton blend", "Deep-pocket fitted sheet"] },
  { id: "p3", name: "Flat Sheet", cat: "bedding", art: "sheet", sizes: off(BED, -700), colors: ["White", "Ivory", "Champagne"], stock: 60,
    desc: "Smooth percale flat sheet with a clean, tailored hem.", specs: ["200 thread count", "Cotton blend"] },
  { id: "p4", name: "Fitted Sheet", cat: "bedding", art: "sheet", sizes: off(BED, -600), colors: ["White", "Ivory", "Champagne", "Burgundy"], stock: 60,
    desc: "Elasticated deep-pocket fitted sheet that stays smooth all night.", specs: ["Fits mattresses up to 12\"", "Cotton blend"] },
  { id: "p5", name: "Pillowcases (Pair)", cat: "bedding", art: "pillow", colors: ["White", "Ivory", "Burgundy", "Champagne"], price: 700, stock: 120,
    desc: "Soft envelope-closure pillowcases, sold as a pair.", specs: ["Standard 20 × 30\"", "Cotton blend"] },
  { id: "p6", name: "Luxe Duvet Cover", cat: "bedding", art: "cover", featured: true, sizes: off(DUV, -1500), colors: ["White", "Ivory", "Burgundy", "Charcoal"], stock: 30,
    desc: "A tailored duvet cover with concealed button closure and refined piping.", specs: ["Button closure", "Corner ties", "Easy-care fabric"] },
  { id: "p7", name: "Waterproof Mattress Protector", cat: "bedding", art: "protector", sizes: off(BED, -300), colors: ["White"], stock: 45,
    desc: "Quiet, breathable waterproof protector that guards against spills and wear.", specs: ["Terry-top surface", "Breathable backing"] },
  { id: "p8", name: "Classic Bath Towel", cat: "bath", art: "towel", featured: true, colors: ["White", "Ivory", "Burgundy", "Champagne", "Charcoal"], price: 1500, stock: 80,
    desc: "Thick, absorbent 100% cotton bath towel with a soft, lasting pile.", specs: ["70 × 140 cm", "500 GSM", "100% cotton"] },
  { id: "p9", name: "Oversized Bath Sheet", cat: "bath", art: "towel", colors: ["White", "Ivory", "Burgundy"], price: 2400, stock: 35,
    desc: "A generous bath sheet for a spa-like wrap.", specs: ["90 × 160 cm", "600 GSM", "100% cotton"] },
  { id: "p10", name: "Hand Towel", cat: "bath", art: "towel", colors: ["White", "Ivory", "Burgundy", "Champagne"], price: 650, stock: 100,
    desc: "Everyday hand towel, soft and quick-drying.", specs: ["40 × 70 cm", "500 GSM"] },
  { id: "p11", name: "Face Towel", cat: "bath", art: "towel", colors: ["White", "Ivory", "Burgundy"], price: 350, stock: 150,
    desc: "A gentle face towel, sold individually.", specs: ["30 × 30 cm", "450 GSM"] },
  { id: "p12", name: "Hotel-Grade Towel Range", cat: "bath", art: "towel", featured: true, sizes: [{ l: "500 GSM", p: 1700 }, { l: "600 GSM", p: 2100 }, { l: "700 GSM", p: 2600 }], colors: ["White"], stock: 200,
    desc: "Heavyweight white towels engineered to survive commercial laundering. Choose your GSM.", specs: ["70 × 140 cm", "Combed cotton", "Bulk pricing available"] },
  { id: "p13", name: "Hotel Bedsheet Set", cat: "hospitality", art: "sheet", sizes: off(BED, 400), colors: ["White"], stock: 100,
    desc: "Hotel-spec white percale set, designed for daily laundering.", specs: ["250 TC cotton-rich", "Fade-resistant"] },
  { id: "p14", name: "White Hotel Duvet", cat: "hospitality", art: "duvet", por: true, sizes: DUV, colors: ["White"], stock: 100,
    desc: "Plush white hotel duvet. Pricing depends on specification and quantity.", specs: ["Hollowfibre fill", "Bulk pricing on request"] },
  { id: "p15", name: "Hotel Pillowcases", cat: "hospitality", art: "pillow", por: true, colors: ["White"], stock: 500,
    desc: "Durable hospitality pillowcases for high-turnover rooms.", specs: ["Standard 20 × 30\"", "Bulk pricing on request"] },
  { id: "p16", name: "Hotel Bathrobe", cat: "hospitality", art: "robe", featured: true, sizes: [{ l: "M", p: 3200 }, { l: "L", p: 3200 }, { l: "XL", p: 3400 }], colors: ["White"], stock: 50,
    desc: "Waffle or terry hotel bathrobe with shawl collar and tie belt.", specs: ["100% cotton", "Two pockets", "Branding available on bulk orders"] },
  { id: "p17", name: "Hotel Slippers (Pair)", cat: "hospitality", art: "slippers", por: true, colors: ["White"], stock: 400,
    desc: "Comfortable guest-room slippers, supplied in bulk.", specs: ["One size", "Bulk pricing on request"] },
  { id: "p18", name: "Hotel Soap Bar (30 g)", cat: "amenities", art: "soap", por: true, colors: ["White"], stock: 2000,
    desc: "Individually wrapped guest soaps, supplied by the carton.", specs: ["30 g", "Carton quantities"] },
  { id: "p19", name: "Shower Caps", cat: "amenities", art: "cap", por: true, colors: ["White"], stock: 3000,
    desc: "Individually packed shower caps for guest rooms.", specs: ["Carton quantities"] },
  { id: "p20", name: "Body Lotion (30 ml)", cat: "amenities", art: "lotion", por: true, colors: ["White"], stock: 1500,
    desc: "Travel-size nourishing body lotion for guest rooms.", specs: ["30 ml", "Carton quantities"] },
  { id: "p21", name: "Guest Amenity Set", cat: "amenities", art: "amenity", featured: true, colors: ["White"], price: 450, stock: 300,
    desc: "A complete guest-room set – soap, lotion and shower cap – presented together.", specs: ["Soap · lotion · cap", "Minimum 24 sets for hospitality pricing"] },
  /* ---- Hospital bedding & linen package (spec per client brief; quantities/pricing on request) ---- */
  { id: "h0", name: "Hospital Bedding & Linen Package", cat: "hospitality", art: "sheet", por: true, featured: true, colors: ["White"], stock: 500,
    desc: "A complete, plain-white linen package for hospitals, clinics and care facilities – bed sheets, pillowcases and pillows, blankets, towels and mattress protectors – supplied in the quantities your wards need.",
    specs: ["Bed sheets (flat & fitted)", "Pillowcases & pillows", "Blankets", "Bath, hand & face towels", "Fluid-resistant mattress protectors", "Quotation by number of beds"] },
  { id: "h1", name: "Hospital Bed Sheets", cat: "hospitality", art: "sheet", por: true, sizes: [{ l: "Single (3 × 6 ft)", p: 0 }, { l: "Three-quarter (4 × 6 ft)", p: 0 }, { l: "Double (5 × 6 ft)", p: 0 }], colors: ["White"], stock: 500,
    desc: "Plain white flat and fitted sheets, usually without decorative patterns, made for frequent hospital laundering.", specs: ["Flat & fitted", "Plain white", "Washable & durable"] },
  { id: "h2", name: "Hospital Pillowcases & Pillows", cat: "hospitality", art: "pillow", por: true, colors: ["White"], stock: 500,
    desc: "Plain white, washable and durable pillowcases and pillows.", specs: ["Plain white", "Washable", "Durable"] },
  { id: "h3", name: "Hospital Blankets", cat: "hospitality", art: "blanket", por: true, colors: ["White"], stock: 500,
    desc: "Lightweight, warm, washable blankets for wards and clinics.", specs: ["Lightweight & warm", "Machine washable"] },
  { id: "h4", name: "Hospital Towels", cat: "hospitality", art: "towel", por: true, sizes: [{ l: "Bath towel", p: 0 }, { l: "Hand towel", p: 0 }, { l: "Face towel", p: 0 }], colors: ["White"], stock: 500,
    desc: "White bath towels, hand towels and face towels for patient care.", specs: ["Plain white", "Bath, hand & face sizes"] },
  { id: "h5", name: "Hospital Mattress Protectors", cat: "hospitality", art: "protector", por: true, colors: ["White"], stock: 500,
    desc: "Waterproof or fluid-resistant protectors for appropriate clinical use.", specs: ["Waterproof / fluid-resistant", "Wipe-clean or washable"] },
];

export const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

export const SEED_PRODUCTS: Product[] = SEED.map((p) => ({ ...p, slug: slugify(p.name) }));

export function unitPrice(p: Product, size?: string): number | null {
  if (p.por) return null;
  if (p.sizes?.length) return (p.sizes.find((s) => s.l === size) ?? p.sizes[0]).p;
  return p.price ?? null;
}
export function fromPrice(p: Product): number | null {
  if (p.por) return null;
  if (p.sizes?.length) return Math.min(...p.sizes.map((s) => s.p));
  return p.price ?? null;
}
