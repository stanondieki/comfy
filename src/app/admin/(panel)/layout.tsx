import Link from "next/link";
import Image from "next/image";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { logout } from "@/lib/actions";
import { db } from "@/lib/db";

export const metadata = { title: "Admin", robots: { index: false } };

export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  if (!(await isAdmin())) redirect("/admin/login");
  const [o, q, e] = await Promise.all([db.orders(), db.quotes(), db.enquiries()]);
  const nOrders = o.filter((x) => x.status === "pending" || x.status === "paid").length, nQ = q.filter((x) => x.status === "new").length, nE = e.filter((x) => !x.handled).length;
  return (<div className="adm"><aside>
    <div className="brand" style={{ marginBottom: 24 }}><Image src="/brand/logo.png" alt="" width={46} height={46} /><span><b>Comfy Covers</b><small style={{ color: "var(--gold-l)" }}>Admin</small></span></div>
    <Link href="/admin">Dashboard</Link><Link href="/admin/products">Products</Link>
    <Link href="/admin/orders">Orders {nOrders > 0 && <span className="badge pending">{nOrders}</span>}</Link>
    <Link href="/admin/quotes">Quotations {nQ > 0 && <span className="badge new">{nQ}</span>}</Link>
    <Link href="/admin/enquiries">Enquiries {nE > 0 && <span className="badge new">{nE}</span>}</Link>
    <div style={{ marginTop: "auto", display: "grid", gap: 6 }}><Link href="/" target="_blank">View website ↗</Link>
      <form action={logout}><button style={{ padding: "11px 14px", textAlign: "left", width: "100%", color: "inherit" }}>Sign out</button></form></div>
  </aside><main>{children}</main></div>);
}
