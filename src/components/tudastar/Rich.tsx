import Link from "next/link";
import type { ReactNode } from "react";

/** Renders text with inline links written as [label](/path) and **bold** (no links inside bold). */
export function Rich({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(m[3] ? <strong key={m.index} className="font-semibold text-cream">{m[3]}</strong> : (
      <Link key={m.index} href={m[2]} className="text-gold underline decoration-gold/40 underline-offset-4 hover:decoration-gold">
        {m[1]}
      </Link>
    ));
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}
