/** Content is ALWAYS visible. The fade-in is a pure-CSS enhancement (see .reveal in globals.css). */
export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string; as?: "div" | "section" }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}
