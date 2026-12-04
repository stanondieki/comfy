import fs from "fs";
import path from "path";
import { Scene, SceneKind } from "./Art";

const EXT = ["jpg", "jpeg", "webp", "png", "avif"];
/** Looks for public/images/<slot>.<ext>. Drop an image in with the right name and it replaces the illustration. */
export function findImage(slot: string): string | null {
  for (const e of EXT) if (fs.existsSync(path.join(process.cwd(), "public", "images", `${slot}.${e}`))) return `/images/${slot}.${e}`;
  return null;
}

export function Visual({ slot, kind, className }: { slot: string; kind: SceneKind; className?: string }) {
  const src = findImage(slot);
  // eslint-disable-next-line @next/next/no-img-element
  return src ? <img className="photo" src={src} alt="Comfy Covers" loading="lazy" /> : <Scene kind={kind} className={className} />;
}
