import { promises as fs } from "fs";
import path from "path";
import { DATA_DIR } from "@/lib/paths";

const TYPES: Record<string, string> = { ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp" };
export async function GET(_: Request, ctx: RouteContext<"/api/files/product/[name]">) {
  const name = path.basename((await ctx.params).name); // basename blocks path traversal
  try {
    const buf = await fs.readFile(path.join(DATA_DIR, "uploads", "products", name));
    return new Response(buf, { headers: { "Content-Type": TYPES[path.extname(name)] ?? "application/octet-stream", "Cache-Control": "public, max-age=31536000, immutable" } });
  } catch { return new Response("Not found", { status: 404 }); }
}
