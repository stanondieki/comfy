import { db } from "@/lib/db";
import { setQuoteStatus } from "@/lib/actions";
import { SITE } from "@/lib/config";
export const dynamic = "force-dynamic";

export default async function Quotes() {
  const list = await db.quotes();
  return (<><h1>Quotation requests</h1>{!list.length && <p className="note">No requests yet.</p>}
    <div style={{ display: "grid", gap: 14 }}>{list.map((q) => <div className="panel" style={{ padding: 24 }} key={q.id}>
      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}><div><b>{q.fields.org}</b> <span className={`badge ${q.status}`}>{q.status}</span><br />
        <span className="note">{q.id} · {new Date(q.createdAt).toLocaleString("en-KE")}</span></div>
        <div style={{ display: "flex", gap: 8 }}>
          <a className="btn wa sm" href={`https://wa.me/${q.fields.phone?.replace(/\D/g, "").replace(/^0/, "254")}?text=${encodeURIComponent(`Hello ${q.fields.contact}, this is ${SITE.short} regarding your quotation request ${q.id}.`)}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          {q.filePath && <a className="btn ghost sm" href={`/api/admin/quote-file/${q.id}`}>Download list</a>}</div></div>
      <table className="t" style={{ margin: "14px 0", fontSize: ".88rem" }}><tbody>{Object.entries(q.fields).map(([k, v]) => <tr key={k}><td style={{ width: 160, color: "var(--muted)", textTransform: "capitalize" }}>{k}</td><td>{v}</td></tr>)}</tbody></table>
      <form action={setQuoteStatus} className="inline"><input type="hidden" name="id" value={q.id} />
        <select className="in" name="status" defaultValue={q.status} style={{ width: "auto" }}>{["new", "contacted", "quoted", "won", "lost"].map((s) => <option key={s}>{s}</option>)}</select><button className="btn ghost sm">Update</button></form></div>)}</div></>);
}
