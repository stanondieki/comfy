import type { Metadata } from "next";
import Link from "next/link";
import type { SceneKind } from "@/components/Art";
import { Visual } from "@/components/Visual";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = { title: "Gallery & Projects", description: "Beautifully styled bedrooms, hotel beds, folded towels and hospitality linen setups from Comfy Covers." };

/* Replace these illustrations with real photography/project case studies over time. */
const SHOTS: [SceneKind, string][] = [["bedroom", "The signature bedroom"], ["hotel", "Neatly dressed hotel bed"], ["linen", "Premium hotel suite"], ["towels", "Towel artistry on crisp white linen"], ["amenities", "Guest amenity presentation"], ["bedroom", "Bright, modern bedroom"]];
const PROJ = [["Boutique hotel fit-out", "Full room linen, towels and robes for a boutique property.", "hotel"], ["Furnished apartments", "Bedding and bath linen across a serviced apartment block.", "bedroom"], ["Guest house amenities", "Ongoing supply of towels and guest amenities.", "amenities"]] as const;

export default function Gallery() {
  return (<>
    <section className="phero"><div className="wrap"><div className="eyebrow">Gallery</div><h1>Linen, beautifully presented.</h1>
      <p className="lead">A look at the styling, finish and presentation we bring to every bed, bath and guest room.</p></div></section>
    <section className="sec"><div className="wrap"><Reveal className="masonry">
      {SHOTS.map(([k, c], i) => <figure key={i} style={{ aspectRatio: i % 3 === 1 ? "4/5" : "4/3" }}><Visual slot={"gallery-" + (i + 1)} kind={k} /><figcaption>{c}</figcaption></figure>)}
    </Reveal></div></section>
    <section className="sec alt"><div className="wrap">
      <Reveal className="sec-head center"><div className="eyebrow">Our projects</div><h2>Hospitality supply portfolio</h2>
        <p className="lead">Completed supply projects will be showcased here as the business grows. The entries below are sample layouts.</p></Reveal>
      <Reveal className="projects">{PROJ.map(([t, d, k], i) => <article className="proj" key={t}><div className="art"><Visual slot={"project-" + (i + 1)} kind={k} /></div><div className="b"><span className="badge">Sample entry</span><h3>{t}</h3><p>{d}</p></div></article>)}</Reveal>
      <div className="center" style={{ marginTop: 44 }}><Link className="btn primary" href="/hospitality#quote">Start your project</Link></div>
    </div></section>
  </>);
}
