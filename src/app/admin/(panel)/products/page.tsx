import Link from "next/link";
import { db } from "@/lib/db";
import { quickStock } from "@/lib/actions";
import { fromPrice, CATS } from "@/lib/catalog";
import { money } from "@/lib/config";
import { ProductArt } from "@/components/Art";
export const dynamic = "force-dynamic";

export default async function Products() {
  const list = await db.products();
  return (<><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><h1>Products ({list.length})</h1><Link className="btn primary" href="/admin/products/new">+ Add product</Link></div>
    <div className="tw"><table className="t"><thead><tr><th></th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th></th></tr></thead><tbody>
      {list.map((p) => <tr key={p.id}>
        <td><div className="thumb">{/* eslint-disable-next-line @next/next/no-img-element */}{p.image ? <img src={p.image} alt="" /> : <ProductArt type={p.art} color={p.colors[0]} />}</div></td>
        <td><b>{p.name}</b></td><td>{CATS.find((c) => c.id === p.cat)?.name}</td>
        <td>{p.por ? "On request" : fromPrice(p) ? money(fromPrice(p)!) : "—"}</td>
        <td><form action={quickStock} className="inline"><input type="hidden" name="id" value={p.id} /><input className="in" name="stock" type="number" min="0" defaultValue={p.stock} style={{ width: 84 }} /><button className="btn ghost sm">Save</button></form></td>
        <td><Link className="link" href={`/admin/products/${p.id}`}>Edit</Link></td></tr>)}
    </tbody></table></div></>);
}
