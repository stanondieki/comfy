import type { ArtType } from "@/lib/catalog";
import { COLORS } from "@/lib/catalog";

/** Darken (amt<0) or lighten (amt>0) a #hex colour. */
function shade(hex: string, amt: number) {
  const n = parseInt(hex.slice(1), 16);
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(amt < 0 ? v * (1 + amt) : v + (255 - v) * amt)));
  const r = f(n >> 16), g = f((n >> 8) & 255), b = f(n & 255);
  return `rgb(${r},${g},${b})`;
}
const GOLD = "#B8903A";
import { useId } from "react";
const clean = (s: string) => "x" + s.replace(/[^a-zA-Z0-9]/g, "");

/** Elegant illustrated product art (replaced automatically by an uploaded photo when one exists). */
export function ProductArt({ type, color = "White" }: { type: ArtType; color?: string }) {
  const c = COLORS[color] ?? "#fff";
  const d = shade(c, -0.12), dd = shade(c, -0.25), l = shade(c, 0.35);
  const id = clean(useId());
  const body: Record<ArtType, React.ReactNode> = {
    duvet: (<g>
      <rect x="70" y="120" width="260" height="190" rx="22" fill={`url(#${id}g)`} />
      <path d="M70 142 Q200 120 330 142 L330 170 Q200 150 70 170Z" fill={dd} opacity=".18" />
      {[0, 1, 2].map((i) => <path key={i} d={`M${70} ${200 + i * 36} Q200 ${190 + i * 36} 330 ${200 + i * 36}`} stroke={dd} strokeOpacity=".28" fill="none" strokeWidth="2" strokeDasharray="5 5" />)}
      {[1, 2].map((i) => <path key={i} d={`M${70 + i * 87} 130 L${70 + i * 87} 300`} stroke={dd} strokeOpacity=".22" strokeWidth="2" strokeDasharray="5 5" />)}
      <rect x="70" y="120" width="260" height="190" rx="22" fill="none" stroke={GOLD} strokeOpacity=".55" strokeWidth="2" />
    </g>),
    cover: (<g>
      <rect x="70" y="115" width="260" height="195" rx="14" fill={`url(#${id}g)`} />
      <rect x="70" y="115" width="260" height="46" rx="14" fill={d} />
      <rect x="70" y="140" width="260" height="21" fill={d} />
      {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={110 + i * 45} cy="140" r="5" fill={l} stroke={GOLD} strokeWidth="1.5" />)}
      <rect x="86" y="178" width="228" height="116" rx="8" fill="none" stroke={GOLD} strokeOpacity=".7" strokeWidth="1.5" />
    </g>),
    sheet: (<g>
      {[0, 1, 2].map((i) => <g key={i}>
        <rect x={70 + i * 10} y={250 - i * 40} width="250" height="52" rx="10" fill={i % 2 ? d : c} stroke={dd} strokeOpacity=".25" />
        <path d={`M${80 + i * 10} ${262 - i * 40} H${310 + i * 10}`} stroke={GOLD} strokeOpacity=".6" strokeWidth="1.5" />
      </g>)}
      <rect x="90" y="130" width="250" height="52" rx="10" fill={c} stroke={dd} strokeOpacity=".25" />
      <path d="M100 142 H330" stroke={GOLD} strokeOpacity=".7" strokeWidth="1.5" />
    </g>),
    pillow: (<g>
      <path d="M60 220 Q60 140 130 140 H230 Q300 140 300 210 Q310 270 240 285 H130 Q60 285 60 220Z" fill={shade(c, -0.05)} stroke={dd} strokeOpacity=".3" />
      <path d="M110 190 Q200 170 290 200 Q330 250 270 280 H150 Q100 270 110 190Z" fill={`url(#${id}g)`} stroke={dd} strokeOpacity=".3" />
      <path d="M125 205 Q200 190 275 212" stroke={GOLD} strokeOpacity=".7" fill="none" strokeWidth="2" />
    </g>),
    protector: (<g>
      <path d="M60 170 L200 120 L340 170 L340 250 L200 305 L60 250Z" fill={`url(#${id}g)`} stroke={dd} strokeOpacity=".4" />
      <path d="M60 170 L200 220 L340 170 M200 220 V305" stroke={dd} strokeOpacity=".3" fill="none" />
      {[[60, 250], [340, 250], [200, 305]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="6" fill={GOLD} />)}
    </g>),
    towel: (<g>
      <rect x="85" y="235" width="230" height="60" rx="12" fill={d} />
      <rect x="80" y="180" width="240" height="60" rx="12" fill={c} stroke={dd} strokeOpacity=".25" />
      <rect x="80" y="205" width="240" height="8" fill={GOLD} fillOpacity=".75" />
      <rect x="90" y="125" width="220" height="60" rx="12" fill={l === c ? d : c} stroke={dd} strokeOpacity=".25" />
      <rect x="90" y="150" width="220" height="8" fill={GOLD} fillOpacity=".75" />
      <rect x="80" y="258" width="240" height="8" fill={GOLD} fillOpacity=".5" />
    </g>),
    robe: (<g>
      <path d="M130 90 L200 150 L270 90 L350 140 L330 280 L290 280 L290 200 L290 300 H110 V200 L110 280 L70 280 L50 140Z" fill={`url(#${id}g)`} stroke={dd} strokeOpacity=".35" strokeLinejoin="round" />
      <path d="M130 90 L200 190 L270 90 L240 80 L200 120 L160 80Z" fill={d} stroke={dd} strokeOpacity=".3" />
      <rect x="110" y="205" width="180" height="14" rx="7" fill={GOLD} fillOpacity=".8" />
      <path d="M150 230 H190 M150 245 H190" stroke={dd} strokeOpacity=".2" />
    </g>),
    blanket: (<g>
      {[0, 1, 2].map((i) => <g key={i}>
        <rect x={60 + i * 6} y={250 - i * 52} width="280" height="56" rx="12" fill={i % 2 ? d : c} stroke={dd} strokeOpacity=".25" />
        <path d={`M${74 + i * 6} ${262 - i * 52} H${326 + i * 6}`} stroke={GOLD} strokeOpacity=".55" strokeWidth="1.5" strokeDasharray="6 5" />
      </g>)}
      <rect x="76" y="108" width="280" height="56" rx="12" fill={c} stroke={dd} strokeOpacity=".25" />
      <path d="M90 120 H342" stroke={GOLD} strokeOpacity=".7" strokeWidth="2" />
    </g>),
    slippers: (<g>
      {[0, 1].map((i) => <g key={i} transform={`translate(${i * 95} ${i * 14})`}>
        <path d="M80 130 Q80 110 105 110 Q130 110 130 130 L135 250 Q135 285 105 285 Q75 285 75 250Z" fill={`url(#${id}g)`} stroke={dd} strokeOpacity=".35" />
        <path d="M82 150 Q105 175 130 150" stroke={GOLD} strokeOpacity=".8" fill="none" strokeWidth="2" />
      </g>)}
    </g>),
    soap: (<g>
      {[[90, 215], [175, 190], [140, 245]].map(([x, y], i) => <g key={i}>
        <rect x={x} y={y - 50} width="115" height="62" rx="16" fill={i === 1 ? d : c} stroke={dd} strokeOpacity=".3" transform={`rotate(${i * 7 - 7} ${x + 57} ${y})`} />
        <rect x={x + 40} y={y - 50} width="20" height="62" fill="#7A1226" fillOpacity=".85" transform={`rotate(${i * 7 - 7} ${x + 57} ${y})`} />
      </g>)}
    </g>),
    cap: (<g>
      <path d="M85 235 Q85 125 200 125 Q315 125 315 235 Q200 270 85 235Z" fill={`url(#${id}g)`} stroke={dd} strokeOpacity=".35" />
      <path d="M92 235 Q200 275 308 235" stroke={GOLD} strokeOpacity=".8" fill="none" strokeWidth="3" />
      <path d="M130 160 Q200 140 270 160" stroke={l} strokeOpacity=".9" fill="none" strokeWidth="3" />
    </g>),
    lotion: (<g>
      <rect x="150" y="90" width="100" height="40" rx="8" fill="#7A1226" />
      <rect x="140" y="125" width="120" height="175" rx="22" fill={`url(#${id}g)`} stroke={dd} strokeOpacity=".35" />
      <rect x="152" y="185" width="96" height="70" rx="6" fill="none" stroke={GOLD} strokeOpacity=".8" />
      <path d="M170 215 H230 M180 232 H220" stroke="#7A1226" strokeOpacity=".7" strokeWidth="3" strokeLinecap="round" />
    </g>),
    amenity: (<g>
      <rect x="55" y="215" width="290" height="60" rx="14" fill={d} stroke={GOLD} strokeOpacity=".6" />
      <rect x="85" y="165" width="90" height="56" rx="14" fill="#fff" stroke={dd} strokeOpacity=".3" />
      <rect x="120" y="165" width="16" height="56" fill="#7A1226" fillOpacity=".85" />
      <rect x="205" y="110" width="52" height="110" rx="12" fill="#fff" stroke={dd} strokeOpacity=".3" />
      <rect x="215" y="95" width="32" height="20" rx="5" fill="#7A1226" />
      <path d="M285 220 Q285 170 315 170 Q345 170 345 220Z" fill="#fff" stroke={dd} strokeOpacity=".3" />
    </g>),
  };
  return (
    <svg viewBox="0 0 400 400" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id={`${id}bg`} cx=".5" cy=".4" r=".8"><stop offset="0" stopColor="#FFFDF8" /><stop offset="1" stopColor="#EFE6D3" /></radialGradient>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={l} /><stop offset=".55" stopColor={c} /><stop offset="1" stopColor={d} /></linearGradient>
        <filter id={`${id}s`} x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="10" stdDeviation="9" floodColor="#4a1a22" floodOpacity=".16" /></filter>
      </defs>
      <rect width="400" height="400" fill={`url(#${id}bg)`} />
      <ellipse cx="200" cy="322" rx="140" ry="14" fill="#4a1a22" opacity=".08" />
      <g filter={`url(#${id}s)`}>{body[type]}</g>
    </svg>
  );
}

export type SceneKind = "bedroom" | "hotel" | "towels" | "amenities" | "linen";

/** Wide lifestyle illustrations used for the hero, gallery and section backgrounds. */
export function Scene({ kind = "bedroom", className }: { kind?: SceneKind; className?: string }) {
  const id = clean(useId());
  const burg = kind === "hotel" ? "#C9B48A" : "#7A1226";
  const burgD = kind === "hotel" ? "#A8935F" : "#5A0C1B";
  return (
    <svg className={className} viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Elegantly styled linen illustration">
      <defs>
        <linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FBF7EE" /><stop offset="1" stopColor="#EADFC9" /></linearGradient>
        <linearGradient id={`${id}f`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D8C7A6" /><stop offset="1" stopColor="#B9A27B" /></linearGradient>
        <linearGradient id={`${id}d`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#EDE6D6" /></linearGradient>
        <linearGradient id={`${id}h`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={burgD} /><stop offset=".5" stopColor={burg} /><stop offset="1" stopColor={burgD} /></linearGradient>
        <radialGradient id={`${id}l`} cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#FFE9B0" stopOpacity=".85" /><stop offset="1" stopColor="#FFE9B0" stopOpacity="0" /></radialGradient>
        <filter id={`${id}b`}><feGaussianBlur stdDeviation="14" /></filter>
      </defs>
      <rect width="1200" height="800" fill={`url(#${id}w)`} />
      <rect y="590" width="1200" height="210" fill={`url(#${id}f)`} />
      <rect y="585" width="1200" height="8" fill="#fff" opacity=".6" />
      {/* wall panelling */}
      {[80, 330, 880, 1090].map((x, i) => <rect key={i} x={x} y="80" width={i % 2 ? 120 : 160} height="420" fill="none" stroke="#B8903A" strokeOpacity=".22" strokeWidth="2" />)}

      {kind === "towels" || kind === "linen" ? (<g>
        {/* shelving of folded linen */}
        {[230, 400, 570].map((y, r) => <g key={r}>
          <rect x="140" y={y} width="920" height="14" fill="#B8903A" fillOpacity=".7" />
          {Array.from({ length: 6 }).map((_, i) => {
            const x = 175 + i * 150, h = 40 + ((i + r) % 3) * 14, tone = (i + r) % 4 === 2 ? "#7A1226" : (i + r) % 4 === 3 ? "#E0CDA6" : "#fff";
            return <g key={i}>{Array.from({ length: Math.floor(h / 14) + 2 }).map((__, k) =>
              <rect key={k} x={x} y={y - 16 - k * 15} width="125" height="15" rx="4" fill={tone} stroke="#6b4a3a" strokeOpacity=".18" />)}
              <rect x={x} y={y - 16 - 15} width="125" height="3" fill="#B8903A" fillOpacity=".6" /></g>;
          })}
        </g>)}
      </g>) : kind === "amenities" ? (<g>
        <rect x="190" y="470" width="820" height="130" rx="20" fill="#7A1226" />
        <rect x="205" y="480" width="790" height="12" rx="6" fill="#B8903A" opacity=".7" />
        {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${250 + i * 195} 0)`}>
          <rect x="0" y="360" width="150" height="86" rx="18" fill="#fff" /><rect x="58" y="360" width="26" height="86" fill="#7A1226" />
          <rect x="30" y="250" width="60" height="140" rx="14" fill="#fff" stroke="#d9cdb4" /><rect x="40" y="228" width="40" height="26" rx="6" fill="#B8903A" />
          <path d="M100 300 Q100 230 140 230 Q180 230 180 300Z" fill="#F4EDDD" stroke="#d9cdb4" />
        </g>)}
      </g>) : (<g>
        {/* window with sheer curtain + light */}
        <rect x="900" y="110" width="200" height="330" rx="6" fill="#EAF2F5" stroke="#B8903A" strokeWidth="5" />
        <path d="M1000 110V440M900 275H1100" stroke="#B8903A" strokeWidth="3" />
        <path d="M880 100 H1120" stroke="#B8903A" strokeWidth="6" />
        <path d="M885 106 Q930 270 890 520 H975 Q990 270 940 106Z M1115 106 Q1070 270 1110 520 H1025 Q1010 270 1060 106Z" fill="#fff" opacity=".85" />
        <ellipse cx="650" cy="470" rx="560" ry="260" fill={`url(#${id}l)`} opacity=".5" />
        {/* wall art */}
        <rect x="120" y="150" width="170" height="220" fill="#fff" stroke="#B8903A" strokeWidth="5" /><path d="M150 330 Q200 190 262 330Z" fill="#7A1226" opacity=".85" /><circle cx="205" cy="215" r="22" fill="#B8903A" />
        {/* headboard */}
        <path d="M290 330 Q290 205 420 200 H780 Q910 205 910 330 V560 H290Z" fill={`url(#${id}h)`} stroke="#B8903A" strokeWidth="6" />
        {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${352 + i * 83} 215 V555`} stroke="#000" strokeOpacity=".18" strokeWidth="3" />)}
        {Array.from({ length: 7 }).map((_, i) => <circle key={i} cx={352 + i * 83} cy="300" r="5" fill="#B8903A" />)}
        {/* bed body */}
        <rect x="255" y="520" width="690" height="90" rx="16" fill="#fff" stroke="#e1d6bf" />
        <path d="M255 440 Q600 400 945 440 L960 575 Q600 612 240 575Z" fill={`url(#${id}d)`} stroke="#e1d6bf" strokeWidth="2" />
        <path d="M250 520 Q600 478 955 520 L960 575 Q600 612 240 575Z" fill="#F4EDDD" />
        <path d="M250 520 Q600 478 955 520" stroke="#B8903A" strokeWidth="4" fill="none" />
        {/* pillows */}
        <path d="M350 440 Q350 360 420 360 H560 Q620 365 612 440Z" fill="#fff" stroke="#e1d6bf" /><path d="M590 440 Q582 365 640 360 H780 Q850 360 850 440Z" fill="#fff" stroke="#e1d6bf" />
        <rect x="490" y="386" width="220" height="70" rx="18" fill="#7A1226" stroke="#B8903A" strokeWidth="3" />
        <path d="M505 400 H695" stroke="#B8903A" strokeOpacity=".8" />
        {/* throw */}
        <path d="M255 520 Q600 500 945 520 V560 Q600 540 255 560Z" fill="#B8903A" fillOpacity=".92" />
        <path d="M255 560 Q600 540 945 560 V585 Q600 566 255 585Z" fill="#7A1226" />
        {/* bedside tables & lamps */}
        {[150, 1050].map((x, i) => <g key={i}>
          <rect x={x - 70} y="470" width="140" height="130" rx="8" fill="#fff" stroke="#B8903A" strokeWidth="3" /><rect x={x - 60} y="520" width="120" height="3" fill="#B8903A" />
          <rect x={x - 5} y="400" width="10" height="70" fill="#B8903A" /><path d={`M${x - 50} 400 L${x - 28} 330 H${x + 28} L${x + 50} 400Z`} fill="#FBF3DD" stroke="#B8903A" />
          <circle cx={x} cy="370" r="80" fill={`url(#${id}l)`} />
        </g>)}
      </g>)}
      <ellipse cx="600" cy="700" rx="560" ry="40" fill="#4a1a22" opacity=".08" filter={`url(#${id}b)`} />
    </svg>
  );
}
