"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { waLink } from "@/lib/config";

const TYPES = ["Hotel", "Resort / Lodge", "Guest house", "Furnished apartments", "Airbnb / short-let", "Hospital / clinic", "School / institution", "Other"];
const PRODUCTS = ["Hotel duvets", "Bedsheets (flat/fitted)", "Pillowcases", "Bath towels", "Bath sheets", "Hand & face towels", "Bathrobes", "Slippers", "Soaps", "Shower caps", "Body lotions", "Mattress protectors", "Hospital bedding package", "Blankets"];
const BEDS = ["Single (3×6)", "Three-quarter (4×6)", "Queen (5×6)", "King (6×6)"];

export function QuoteForm() {
  const sp = useSearchParams();
  const pre = sp.get("product") ?? "";
  const [state, setState] = useState<"idle" | "sending" | "done" | "err">("idle");
  const [err, setErr] = useState("");
  const [summary, setSummary] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState("sending"); setErr("");
    const fd = new FormData(e.currentTarget);
    try {
      const r = await fetch("/api/quote", { method: "POST", body: fd }); const j = await r.json();
      if (!j.ok) throw new Error(j.error);
      setSummary(`Hello Comfy Covers, I've just submitted a quotation request (ref ${j.id}) for ${fd.get("org")} – ${fd.get("type")}${fd.get("rooms") ? `, ${fd.get("rooms")} rooms` : ""}. Please follow up.`);
      setState("done");
    } catch (x) { setErr(x instanceof Error ? x.message : "Something went wrong."); setState("err"); }
  }

  if (state === "done") return (
    <div className="panel center" style={{ display: "grid", gap: 16, justifyItems: "center" }}>
      <h3>Thank you – request received</h3>
      <p className="lead">Our team will review your requirements and send a customised quotation shortly. For a faster response, continue the conversation on WhatsApp.</p>
      <a className="btn wa" href={waLink(summary)} target="_blank" rel="noopener noreferrer">Continue on WhatsApp</a>
    </div>);

  return (
    <form className="panel form" onSubmit={submit} encType="multipart/form-data">
      <div><h3>Request a customised quotation</h3><p className="note">Tell us about your property and what you need. Fields marked * are required.</p></div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" style={{ position: "absolute", left: "-9999px" }} aria-hidden="true" />
      <div className="cols">
        <div className="f"><label htmlFor="org">Company / property name *</label><input className="in" id="org" name="org" required /></div>
        <div className="f"><label htmlFor="type">Type of business *</label><select className="in" id="type" name="type" required defaultValue="">
          <option value="" disabled>Select…</option>{TYPES.map((t) => <option key={t}>{t}</option>)}</select></div>
        <div className="f"><label htmlFor="contact">Contact person *</label><input className="in" id="contact" name="contact" required autoComplete="name" /></div>
        <div className="f"><label htmlFor="phone">Phone / WhatsApp *</label><input className="in" id="phone" name="phone" type="tel" required autoComplete="tel" /></div>
        <div className="f"><label htmlFor="email">Email</label><input className="in" id="email" name="email" type="email" autoComplete="email" /></div>
        <div className="f"><label htmlFor="location">Delivery location *</label><input className="in" id="location" name="location" required placeholder="Town / county" /></div>
      </div>
      <div className="cols3">
        <div className="f"><label htmlFor="rooms">Number of rooms</label><input className="in" id="rooms" name="rooms" type="number" min="0" /></div>
        <div className="f"><label htmlFor="beds">Number of beds</label><input className="in" id="beds" name="beds" type="number" min="0" /></div>
        <div className="f"><label htmlFor="gsm">Preferred towel GSM</label><select className="in" id="gsm" name="gsm" defaultValue="">
          <option value="">Not sure / advise me</option><option>450 – 500 GSM</option><option>600 GSM</option><option>700 GSM</option></select></div>
      </div>
      <fieldset className="f"><legend>Bed sizes</legend><div className="checks">
        {BEDS.map((b) => <label className="chk" key={b}><input type="checkbox" name="bedSizes" value={b} /><span>{b}</span></label>)}</div></fieldset>
      <fieldset className="f"><legend>Products required</legend><div className="checks">
        {PRODUCTS.map((b) => <label className="chk" key={b}><input type="checkbox" name="products" value={b} /><span>{b}</span></label>)}</div></fieldset>
      <div className="f"><label htmlFor="details">Quantities & specifications</label>
        <textarea className="in" id="details" name="details" rows={4} defaultValue={pre ? `Interested in: ${pre}\n` : ""} placeholder="e.g. 40 white duvets (6×6), 120 bath towels at 600 GSM, fabric preferences…" /></div>
      <div className="cols">
        <div className="f"><label htmlFor="supply">Supply type</label><select className="in" id="supply" name="supply"><option>One-time supply</option><option>Ongoing / repeat supply</option><option>Not sure yet</option></select></div>
        <div className="f"><label htmlFor="file">Upload a product list (optional)</label><input className="in" id="file" name="file" type="file" accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.png,.jpg,.jpeg" /></div>
      </div>
      {state === "err" && <div className="alert err" role="alert">{err}</div>}
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
        <button className="btn primary" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Submit Quotation Request"}</button>
        <a className="btn wa" href={waLink("Hello Comfy Covers, I'd like a quotation for my property.")} target="_blank" rel="noopener noreferrer">Or chat on WhatsApp</a>
      </div>
    </form>
  );
}
