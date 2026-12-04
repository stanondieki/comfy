import { db } from "@/lib/db";
import { money } from "@/lib/config";
import Link from "next/link";
export const dynamic = "force-dynamic";

export default async function Dash() {
  const [p, o, q, e] = await Promise.all([db.products(), db.orders(), db.quotes(), db.enquiries()]);
  const revenue = o.filter((x) => x.payment.state === "paid").reduce((a, x) => a + x.total, 0);
  const low = p.filter((x) => x.stock < 10);
  return (<><h1>Dashboard</h1>
    <div className="stats">
      <div className="stat"><b>{money(revenue)}</b><span>Paid revenue</span></div><div className="stat"><b>{o.length}</b><span>Orders</span></div>
      <div className="stat"><b>{q.filter((x) => x.status === "new").length}</b><span>New quotations</span></div><div className="stat"><b>{e.filter((x) => !x.handled).length}</b><span>Open enquiries</span></div>
    </div>
    <h3 style={{ marginBottom: 12 }}>Low stock</h3>
    {low.length ? <div className="tw"><table className="t"><tbody>{low.map((x) => <tr key={x.id}><td>{x.name}</td><td>{x.stock} left</td><td><Link className="link" href={`/admin/products/${x.id}`}>Update</Link></td></tr>)}</tbody></table></div> : <p className="note">All products well stocked.</p>}
    <h3 style={{ margin: "30px 0 12px" }}>Recent orders</h3>
    <div className="tw"><table className="t"><tbody>{o.slice(0, 6).map((x) => <tr key={x.id}><td>{x.id}</td><td>{x.customer.name}</td><td>{money(x.total)}</td><td><span className={`badge ${x.status}`}>{x.status}</span></td></tr>)}
      {!o.length && <tr><td className="note">No orders yet.</td></tr>}</tbody></table></div></>);
}
