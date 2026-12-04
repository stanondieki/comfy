import type { Metadata } from "next";
import Link from "next/link";
import { Visual } from "@/components/Visual";
import { Reveal } from "@/components/Reveal";
import { I } from "@/components/Icons";

export const metadata: Metadata = { title: "About Us", description: "Comfy Covers Limited is a Kenyan bedding, bath linen and hospitality supplies brand built on quality, comfort and trust." };

export default function About() {
  return (<>
    <section className="phero"><div className="wrap"><div className="eyebrow">Our story</div><h1>Quality you can feel, every night.</h1>
      <p className="lead">Comfy Covers Limited is a Kenyan bedding, bath linen and hospitality supplies brand – serving homes today, and the country&apos;s hospitality industry as it grows.</p></div></section>
    <section className="sec"><div className="wrap split">
      <Reveal className="art"><Visual slot="about-story" kind="bedroom" /></Reveal>
      <Reveal><div style={{ display: "grid", gap: 20 }}>
        <div className="eyebrow">Who we are</div><h2>Comfort, made to feel like a five-star stay.</h2>
        {/* TODO: client to supply the real company story, founding year and team details */}
        <p className="lead">We believe a good night&apos;s sleep and a fresh, beautifully made bed are small luxuries that should be within reach. We source and supply premium duvets, bedsheets, towels and hospitality linen with a focus on quality, consistency and honest value.</p>
        <p className="lead">Whether you are dressing your own bedroom or furnishing a hundred-room hotel, we bring the same standards: carefully chosen fabrics, clean presentation and dependable service.</p>
        <div style={{ display: "flex", gap: 12 }}><Link href="/shop" className="btn primary">Shop Online</Link><Link href="/hospitality" className="btn ghost">Hospitality Supply</Link></div>
      </div></Reveal>
    </div></section>
    <section className="sec alt"><div className="wrap">
      <Reveal className="sec-head center"><div className="eyebrow">Our values</div><h2>What we stand for</h2></Reveal>
      <Reveal className="values">
        {[[I.star(22), "Uncompromising quality", "Every fabric, stitch and finish is chosen to look and feel premium."], [I.shield(22), "Trust & integrity", "Clear pricing, honest specifications and promises we keep."],
          [I.bed(22), "Comfort first", "Products designed around how people actually live and rest."], [I.truck(22), "Reliable service", "On-time delivery and a team that picks up the phone."]].map(([ico, t, d], i) =>
          <div className="val" key={i}><span className="ico">{ico}</span><h4>{t as string}</h4><p>{d as string}</p></div>)}
      </Reveal>
    </div></section>
    <section className="sec"><div className="wrap">
      <Reveal className="sec-head center"><div className="eyebrow">Our markets</div><h2>Serving Kenya today. Growing across the region.</h2>
        <p className="lead">Our ambition is to be a recognised name in bedding, bath linen and hospitality supplies in Kenya – and, in time, across East Africa.</p></Reveal>
      <Reveal className="audiences">
        {[["Homeowners", "Premium everyday bedding and bath linen."], ["Hotels & lodges", "Reliable bulk linen and amenities."], ["Property developers", "Furnishing for apartments and show units."], ["Institutions", "Hospitals, schools and corporate housing."]].map(([t, d]) => <div className="aud" key={t}><h4>{t}</h4><p>{d}</p></div>)}
      </Reveal>
    </div></section>
  </>);
}
