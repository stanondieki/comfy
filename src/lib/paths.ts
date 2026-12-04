import path from "path";
import os from "os";

/**
 * Where runtime data (orders, quotes, uploads) is written.
 * Vercel's filesystem is read-only except /tmp, which is EPHEMERAL – fine for a client demo,
 * NOT for production. Replace src/lib/db.ts with a real database before taking real orders.
 */
export const DATA_DIR = process.env.VERCEL ? path.join(os.tmpdir(), "comfy-data") : path.join(process.cwd(), ".data");
