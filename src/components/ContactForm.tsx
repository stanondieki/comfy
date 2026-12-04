"use client";
import { useState } from "react";
export function ContactForm() {
  const [s, setS] = useState<"idle" | "sending" | "done" | "err">("idle"); const [err, setErr] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setS("sending");
    const body = Object.fromEntries(new FormData(e.currentTarget));
    const r = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).then((x) => x.json()).catch(() => ({ ok: false, error: "Network error." }));
    if (r.ok) setS("done"); else { setErr(r.error); setS("err"); }
  }
  if (s === "done") return <div className="panel"><h3>Message sent</h3><p className="lead">Thank you – we&apos;ll get back to you shortly.</p></div>;
  return (
    <form className="panel form" onSubmit={submit}>
      <h3>Send us a message</h3>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" style={{ position: "absolute", left: "-9999px" }} aria-hidden="true" />
      <div className="cols"><div className="f"><label htmlFor="n">Name *</label><input className="in" id="n" name="name" required /></div>
        <div className="f"><label htmlFor="p">Phone</label><input className="in" id="p" name="phone" type="tel" /></div></div>
      <div className="f"><label htmlFor="e">Email</label><input className="in" id="e" name="email" type="email" /></div>
      <div className="f"><label htmlFor="m">Message *</label><textarea className="in" id="m" name="message" rows={5} required /></div>
      {s === "err" && <div className="alert err" role="alert">{err}</div>}
      <div><button className="btn primary" disabled={s === "sending"}>{s === "sending" ? "Sending…" : "Send Message"}</button></div>
    </form>
  );
}
