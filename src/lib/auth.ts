import "server-only";
import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

const COOKIE = "cc_admin";
const secret = () => process.env.SESSION_SECRET ?? "dev-only-secret-change-me";
const sign = (v: string) => createHmac("sha256", secret()).update(v).digest("hex");

export const adminPassword = () => process.env.ADMIN_PASSWORD ?? "comfy-admin";

export async function startSession() {
  const exp = String(Date.now() + 1000 * 60 * 60 * 12);
  (await cookies()).set(COOKIE, `${exp}.${sign(exp)}`, { httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 12 });
}
export async function endSession() { (await cookies()).delete(COOKIE); }
export async function isAdmin() {
  const v = (await cookies()).get(COOKIE)?.value; if (!v) return false;
  const [exp, sig] = v.split("."); if (!exp || !sig || Number(exp) < Date.now()) return false;
  const good = Buffer.from(sign(exp)); const got = Buffer.from(sig);
  return good.length === got.length && timingSafeEqual(good, got);
}
