import Link from "next/link";
import { db } from "@/lib/db";
import { CATS } from "@/lib/catalog";
import { ProductArt } from "@/components/Art";
import { Visual, findImage } from "@/components/Visual";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { I } from "@/components/Icons";
import { waLink } from "@/lib/config";

export const dynamic = "force-dynamic";

export default async function Home() {
  const products = await db.products();
  const featured = products.filter((p) => p.featured).slice(0, 8);
  const catArt = { bedding: "duvet", bath: "towel", hospitality: "robe", amenities: "amenity" } as const;
  return (<>
    <section className="hero">
      <div className="hero-art"><Visual slot="hero" kind="bedroom" /></div>
      <div className="wrap"><div className="hero-copy">
        <div className="eyebrow fade-in">Premium Linen · Kenya</div>
        <h1 className="fade-in d1">Comfort. Quality. <em>Elegance.</em></h1>
        <p className="lead fade-in d2">Your trusted partner in premium bedding, bath linen and hospitality essentials.</p>
        <div className="hero-cta fade-in d3">
          <Link href="/shop" className="btn primary">Shop Our Collection</Link>
          <Link href="/hospitality" className="btn ghost">Hospitality &amp; Bulk Supplies</Link>
        </div>
        <div className="hero-meta fade-in d3">
          <div><b>Retail &amp; Bulk</b>Homes to hotels</div>
          <div><b>Nationwide</b>Delivery across Kenya</div>
          <div><b>M-Pesa</b>Secure checkout</div>
        </div>
      </div></div>
    </section>

    <section className="sec"><div className="wrap">
      <Reveal className="sec-head center"><div className="eyebrow">Two ways we serve you</div><h2>One brand. Every bedroom.</h2>
        <p className="lead">From a treasured guest room at home to a hundred-room hotel, Comfy Covers supplies the linen that makes people feel cared for.</p></Reveal>
      <Reveal className="segments">
        <Link href="/shop" className="seg"><Visual slot="segment-retail" kind="bedroom" /><div className="seg-body">
          <div className="eyebrow" style={{ color: "var(--gold-l)" }}>Retail</div><h3>Premium Bedding &amp; Bath Linen</h3>
          <p>Duvets, sheets, towels and more – beautifully made for everyday luxury at home. Order online and pay with M-Pesa.</p><span className="btn light">Shop Online</span></div></Link>
        <Link href="/hospitality" className="seg"><Visual slot="segment-hospitality" kind="linen" /><div className="seg-body">
          <div className="eyebrow" style={{ color: "var(--gold-l)" }}>Hospitality &amp; B2B</div><h3>Hospitality Linen &amp; Amenities</h3>
          <p>Hotel-grade linen, towels, robes and amenities in bulk – with custom quotations for hotels, lodges and institutions.</p><span className="btn light">Request a Quote</span></div></Link>
      </Reveal>
    </div></section>

    <section className="sec alt"><div className="wrap">
      <Reveal className="sec-head center"><div className="eyebrow">Collections</div><h2>Shop by category</h2></Reveal>
      <Reveal className="cats">
        {CATS.map((c) => (
          <Link key={c.id} href={`/shop?cat=${c.id}`} className="cat">
            <div className="img">{findImage("category-"+c.id) ? <img className="photo" src={findImage("category-"+c.id)!} alt={c.name} /> : <ProductArt type={catArt[c.id]} color={c.id === "bedding" ? "Burgundy" : c.id === "bath" ? "Champagne" : "White"} />}</div>
            <div><h4>{c.name}</h4><p>{c.blurb}</p></div>
          </Link>))}
      </Reveal>
    </div></section>

    <section className="sec"><div className="wrap">
      <Reveal className="sec-head center"><div className="eyebrow">Favourites</div><h2>Our bestsellers</h2>
        <p className="lead">Hand-picked essentials loved by homes and hosts alike.</p></Reveal>
      <Reveal><div className="grid">{featured.map((p) => <ProductCard key={p.id} p={p} />)}</div></Reveal>
      <div className="center" style={{ marginTop: 50 }}><Link href="/shop" className="btn ghost">View all products</Link></div>
    </div></section>

    <section className="sec band"><div className="wrap split">
      <Reveal className="art"><Visual slot="home-hospitality" kind="hotel" /></Reveal>
      <Reveal><div style={{ display: "grid", gap: 20 }}>
        <div className="eyebrow">Hospitality &amp; Bulk Supply</div>
        <h2>Linen that makes every guest feel at home</h2>
        <p className="lead">We supply hotels, resorts, guest houses, furnished apartments, Airbnb hosts and hospitals with consistent, durable, hotel-grade linen – with custom quotations built around your rooms.</p>
        <ul className="ticks"><li>White hotel duvets, sheets &amp; pillowcases</li><li>Hotel towels in 500 – 700 GSM</li><li>Hospital bedding &amp; linen packages</li><li>Bathrobes, slippers &amp; guest amenities</li><li>Reliable, repeat supply &amp; nationwide delivery</li></ul>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 8 }}>
          <Link href="/hospitality#quote" className="btn gold">Request a Quotation</Link>
          <a href={waLink("Hello, I'd like a hospitality supply quotation.")} className="btn light" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></div>
      </div></Reveal>
    </div></section>

    <section className="sec"><div className="wrap">
      <Reveal className="sec-head center"><div className="eyebrow">Why Comfy Covers</div><h2>Quality you can feel. Service you can trust.</h2></Reveal>
      <Reveal className="values">
        {[[I.star(22), "Premium quality", "Carefully selected fabrics and finishes, built to feel luxurious and last."],
          [I.layers(22), "Retail & wholesale", "One trusted supplier for your home, your property or your whole portfolio."],
          [I.truck(22), "Delivery across Kenya", "Reliable dispatch from Nairobi to every county, with clear timelines."],
          [I.shield(22), "Secure & simple", "Safe M-Pesa checkout, instant confirmations and responsive support."]].map(([ico, t, d], i) => (
          <div className="val" key={i}><span className="ico">{ico}</span><h4>{t as string}</h4><p>{d as string}</p></div>))}
      </Reveal>
    </div></section>

    <section className="cta-band"><div className="wrap">
      <div className="eyebrow" style={{ color: "var(--gold-l)" }}>Let&apos;s talk</div>
      <h2>Furnishing a property? Let&apos;s quote it.</h2>
      <p className="lead">Tell us your rooms, beds and requirements – we&apos;ll prepare a customised quotation.</p>
      <div className="cta-btns"><Link href="/hospitality#quote" className="btn gold">Request a Quotation</Link><Link href="/contact" className="btn light">Contact Us</Link></div>
    </div></section>
  </>);
}
