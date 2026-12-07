import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { saveProduct, deleteProduct } from "@/lib/actions";
import { CATS, Product } from "@/lib/catalog";
export const dynamic = "force-dynamic";

const ARTS = ["duvet", "cover", "sheet", "pillow", "protector", "towel", "robe", "blanket", "slippers", "soap", "cap", "lotion", "amenity"];

export default async function Edit({ params }: PageProps<"/admin/products/[id]">) {
  const { id } = await params;
  const p: Partial<Product> | undefined = id === "new" ? { cat: "bedding", art: "duvet", colors: ["White"], stock: 20, specs: [] } : (await db.products()).find((x) => x.id === id);
  if (!p) notFound();
  return (<><h1>{id === "new" ? "Add product" : `Edit: ${p.name}`}</h1>
    <form action={saveProduct} className="panel form" style={{ maxWidth: 820 }}>
      <input type="hidden" name="id" value={id === "new" ? "" : id} />
      <div className="f"><label>Name</label><input className="in" name="name" required defaultValue={p.name} /></div>
      <div className="cols"><div className="f"><label>Category</label><select className="in" name="cat" defaultValue={p.cat}>{CATS.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
        <div className="f"><label>Illustration (if no photo)</label><select className="in" name="art" defaultValue={p.art}>{ARTS.map((a) => <option key={a}>{a}</option>)}</select></div></div>
      <div className="f"><label>Description</label><textarea className="in" name="desc" rows={3} defaultValue={p.desc} /></div>
      <div className="f"><label>Specifications (one per line)</label><textarea className="in" name="specs" rows={3} defaultValue={p.specs?.join("\n")} /></div>
      <div className="f"><label>Colours (comma separated: White, Ivory, Burgundy, Champagne, Charcoal, Sage)</label><input className="in" name="colors" defaultValue={p.colors?.join(", ")} /></div>
      <div className="f"><label>Sizes / grades with prices – one per line as &nbsp;Label | Price &nbsp;(leave empty for a single price)</label>
        <textarea className="in" name="sizes" rows={4} placeholder={"3 × 6 ft | 4200\n4 × 6 ft | 5200"} defaultValue={p.sizes?.map((s) => `${s.l} | ${s.p}`).join("\n")} /></div>
      <div className="cols3"><div className="f"><label>Single price (KES)</label><input className="in" name="price" type="number" min="0" defaultValue={p.price} /></div>
        <div className="f"><label>Stock</label><input className="in" name="stock" type="number" min="0" defaultValue={p.stock} /></div>
        <div className="f"><label>Photo</label><input className="in" name="image" type="file" accept="image/*" /></div></div>
      <div className="checks">
        <label className="chk"><input type="checkbox" name="por" defaultChecked={p.por} /><span>Hide price – “Price on request”</span></label>
        <label className="chk"><input type="checkbox" name="featured" defaultChecked={p.featured} /><span>Feature on homepage</span></label>
        {p.image && <label className="chk"><input type="checkbox" name="removeImage" /><span>Remove current photo</span></label>}</div>
      <div style={{ display: "flex", gap: 12 }}><button className="btn primary">Save product</button></div>
    </form>
    {id !== "new" && <form action={deleteProduct} style={{ marginTop: 18 }}><input type="hidden" name="id" value={id} /><button className="btn ghost sm" style={{ color: "#a02323", borderColor: "#a02323" }}>Delete product</button></form>}</>);
}
