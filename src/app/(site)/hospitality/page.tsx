import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ProductArt } from "@/components/Art";
import { Visual, findImage } from "@/components/Visual";
import { QuoteForm } from "@/components/QuoteForm";
import { Reveal } from "@/components/Reveal";
import { waLink } from "@/lib/config";
import type { ArtType } from "@/lib/catalog";

export const metadata: Metadata = { title: "Hospitality & Bulk Linen Supply Kenya", description: "Hotel linen, towels, bathrobes and guest amenities in bulk for hotels, resorts, guest houses, Airbnbs, hospitals and institutions across Kenya. Request a customised quotation." };

const AUD = [["Hotels & resorts", "Consistent, durable linen for high-occupancy rooms."], ["Guest houses & lodges", "Elegant, cost-effective sets that guests remember."],
  ["Furnished apartments & Airbnb", "Fresh, hotel-style bedding that earns five-star reviews."], ["Hospitals & institutions", "Hard-wearing, easy-care linen supplied reliably."]];
const LINES: [string, string, ArtType, string][] = [
  ["Hotel bedding & linen", "White duvets, sheets and pillowcases", "sheet", "White"], ["Hotel towels & bath sheets", "500 – 700 GSM, commercial-laundry ready", "towel", "White"],
  ["Bathrobes & slippers", "Plush guest-room comfort", "robe", "White"], ["Guest amenities", "Soaps, shower caps and lotions", "amenity", "White"]];

const HOSPITAL: [string, string, ArtType, string][] = [
  ["Hospital bed sheets", "Plain white flat and fitted sheets, usually without decorative patterns.", "sheet", "hospital-sheets"],
  ["Pillowcases & pillows", "Plain white, washable and durable.", "pillow", "hospital-pillows"],
  ["Hospital blankets", "Lightweight, warm, washable blankets.", "blanket", "hospital-blankets"],
  ["Hospital towels", "White bath towels, hand towels and face towels.", "towel", "hospital-towels"],
  ["Mattress protectors", "Waterproof or fluid-resistant protectors for appropriate clinical use.", "protector", "hospital-protectors"],
];
const PKG_QUERY = encodeURIComponent("Hospital bedding & linen package");

export default function Hospitality() {
  return (<>
    <section className="band"><div className="wrap split" style={{ padding: "90px 28px" }}>
      <Reveal><div style={{ display: "grid", gap: 22 }}>
        <div className="eyebrow">Hospitality &amp; Bulk Supply</div>
        <h1>Hotel-grade linen, supplied with care.</h1>
        <p className="lead">A dependable linen partner for hotels, resorts, guest houses, furnished apartments, Airbnb operators and institutions across Kenya – with customised quotations and ongoing supply arrangements.</p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}><a href="#quote" className="btn gold">Request a Quotation</a>
          <a className="btn light" href={waLink("Hello, I'd like to discuss a hospitality supply.")} target="_blank" rel="noopener noreferrer">WhatsApp Us</a></div>
      </div></Reveal>
      <div className="art"><Visual slot="hospitality-hero" kind="hotel" /></div>
    </div></section>

    <section className="sec"><div className="wrap">
      <Reveal className="sec-head center"><div className="eyebrow">Who we supply</div><h2>Built for professional hosts</h2></Reveal>
      <Reveal className="audiences">{AUD.map(([t, d]) => <div className="aud" key={t}><h4>{t}</h4><p>{d}</p></div>)}</Reveal>
    </div></section>

    <section className="sec alt"><div className="wrap">
      <Reveal className="sec-head center"><div className="eyebrow">What we supply</div><h2>Everything for a perfectly dressed room</h2></Reveal>
      <Reveal className="cats">{LINES.map(([t, d, a, c], i) => <Link href="/shop?cat=hospitality" className="cat" key={t}><div className="img">{findImage("hospitality-line-" + (i + 1)) ? <img className="photo" src={findImage("hospitality-line-" + (i + 1))!} alt={t} /> : <ProductArt type={a} color={c} />}</div><div><h4>{t}</h4><p>{d}</p></div></Link>)}</Reveal>
    </div></section>

    <section className="sec" id="hospital"><div className="wrap">
      <Reveal className="split" ><div style={{ display: "grid", gap: 20 }}>
        <div className="eyebrow">Hospitals &amp; clinics</div>
        <h2>Hospital bedding &amp; linen package</h2>
        <p className="lead">One dependable package for wards, clinics and care facilities: plain white, washable and durable linen, supplied by the number of beds you run – with repeat supply arrangements.</p>
        <ul className="ticks"><li>Quoted per bed, ward or facility</li><li>Plain white, easy-care, hospital-laundry ready</li><li>One-time supply or ongoing replenishment</li><li>Delivery across Kenya</li></ul>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Link href={`/hospitality?product=${PKG_QUERY}#quote`} className="btn primary">Request Hospital Package Quote</Link>
          <a className="btn wa" href={waLink("Hello Comfy Covers, I would like a quotation for the hospital bedding & linen package.")} target="_blank" rel="noopener noreferrer">WhatsApp Us</a></div>
      </div><div className="art"><Visual slot="hospital-hero" kind="linen" /></div></Reveal>
      <Reveal className="pkg">
        {HOSPITAL.map(([t, d, a, slot]) => <div className="pkg-item" key={t}><div className="img">{findImage(slot) ? /* eslint-disable-next-line @next/next/no-img-element */ <img className="photo" src={findImage(slot)!} alt={t} /> : <ProductArt type={a} color="White" />}</div><div className="b"><h4>{t}</h4><p>{d}</p></div></div>)}
      </Reveal>
      <Reveal><table className="spec" style={{ marginTop: 36 }}><thead><tr><th>Product</th><th>Suggested specification</th></tr></thead><tbody>
        <tr><td>Bed sheets</td><td>Plain white flat &amp; fitted, cotton-rich, hospital-laundry durable</td></tr>
        <tr><td>Pillowcases &amp; pillows</td><td>Plain white, washable and durable</td></tr>
        <tr><td>Blankets</td><td>Lightweight, warm, washable</td></tr>
        <tr><td>Towels</td><td>White bath, hand and face towels</td></tr>
        <tr><td>Mattress protectors</td><td>Waterproof or fluid-resistant, for appropriate clinical use</td></tr>
      </tbody></table><p className="note" style={{ marginTop: 10 }}>Final specifications, GSM and quantities are confirmed in your quotation.</p></Reveal>
    </div></section>

    <section className="sec alt"><div className="wrap">
      <Reveal className="sec-head center"><div className="eyebrow">How it works</div><h2>From enquiry to delivery</h2></Reveal>
      <Reveal className="steps">
        {[["Tell us your needs", "Rooms, beds, sizes and quality – by form, WhatsApp or upload your list."], ["Receive your quotation", "A customised, itemised quote based on your specifications."],
          ["Approve & order", "Confirm quantities, choose one-time or ongoing supply."], ["Delivered to you", "Reliable dispatch to your property anywhere in Kenya."]].map(([t, d]) => <div className="step" key={t}><h4>{t}</h4><p>{d}</p></div>)}
      </Reveal>
    </div></section>

    <section className="sec" id="quote"><div className="wrap two-col">
      <div style={{ display: "grid", gap: 20, position: "sticky", top: 110 }}>
        <div className="eyebrow">Request a quotation</div><h2>Let&apos;s dress your property.</h2>
        <p className="lead">Share your property details and requirements. Pricing depends on quantity, fabric composition, towel GSM and delivery location – so every quote is tailored.</p>
        <ul className="ticks"><li>Response straight to our sales team</li><li>Upload your own product list</li><li>One-time or ongoing supply</li><li>Follow up instantly on WhatsApp</li></ul>
      </div>
      <Suspense fallback={null}><QuoteForm /></Suspense>
    </div></section>
  </>);
}
