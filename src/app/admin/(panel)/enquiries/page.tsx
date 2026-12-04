import { db } from "@/lib/db";
import { handleEnquiry } from "@/lib/actions";
export const dynamic = "force-dynamic";

export default async function Enq() {
  const list = await db.enquiries();
  return (<><h1>Customer enquiries</h1>{!list.length && <p className="note">No enquiries yet.</p>}
    <div style={{ display: "grid", gap: 14 }}>{list.map((e) => <div className="panel" style={{ padding: 24, opacity: e.handled ? .6 : 1 }} key={e.id}>
      <b>{e.name}</b> · {e.phone} · {e.email} <span className="note">· {new Date(e.createdAt).toLocaleString("en-KE")}</span>
      <p style={{ margin: "10px 0" }}>{e.message}</p>
      <form action={handleEnquiry}><input type="hidden" name="id" value={e.id} /><button className="btn ghost sm">{e.handled ? "Reopen" : "Mark handled"}</button></form></div>)}</div></>);
}
