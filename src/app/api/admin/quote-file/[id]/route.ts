import { promises as fs } from "fs";
import path from "path";
import { db } from "@/lib/db";
import { isAdmin } from "@/lib/auth";
import { DATA_DIR } from "@/lib/paths";

export async function GET(_: Request, ctx: RouteContext<"/api/admin/quote-file/[id]">) {
  if (!(await isAdmin())) return new Response("Unauthorized", { status: 401 });
  const { id } = await ctx.params;
  const q = (await db.quotes()).find((x) => x.id === id);
  if (!q?.filePath) return new Response("Not found", { status: 404 });
  const buf = await fs.readFile(path.join(DATA_DIR, "uploads", path.basename(q.filePath)));
  return new Response(buf, { headers: { "Content-Disposition": `attachment; filename="${(q.fileName ?? q.filePath).replace(/"/g, "")}"` } });
}
