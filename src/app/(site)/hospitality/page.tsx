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

    <section className="sec"><div className="wrap">
      <Reveal className="sec-head center"><div className="eyebrow">How it works</div><h2>From enquiry to delivery</h2></Reveal>
      <Reveal className="steps">
        {[["Tell us your needs", "Rooms, beds, sizes and quality – by form, WhatsApp or upload your list."], ["Receive your quotation", "A customised, itemised quote based on your specifications."],
          ["Approve & order", "Confirm quantities, choose one-time or ongoing supply."], ["Delivered to you", "Reliable dispatch to your property anywhere in Kenya."]].map(([t, d]) => <div className="step" key={t}><h4>{t}</h4><p>{d}</p></div>)}
      </Reveal>
    </div></section>

    <section className="sec alt" id="quote"><div className="wrap two-col">
      <div style={{ display: "grid", gap: 20, position: "sticky", top: 110 }}>
        <div className="eyebrow">Request a quotation</div><h2>Let&apos;s dress your property.</h2>
        <p className="lead">Share your property details and requirements. Pricing depends on quantity, fabric composition, towel GSM and delivery location – so every quote is tailored.</p>
        <ul className="ticks"><li>Response straight to our sales team</li><li>Upload your own product list</li><li>One-time or ongoing supply</li><li>Follow up instantly on WhatsApp</li></ul>
      </div>
      <Suspense fallback={null}><QuoteForm /></Suspense>
    </div></section>
  </>);
}
