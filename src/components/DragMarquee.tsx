"use client";

import { useEffect, useRef, type ReactNode, type PointerEvent } from "react";

/**
 * An endless row that drifts left on its own and can be dragged by hand
 * (mouse or touch). Pass the items once; they are duplicated for the loop.
 * Hovering with a mouse pauses the drift. With reduced motion it only moves when dragged.
 */
export function DragMarquee({
  items,
  speed = 28,
  className = "",
}: {
  items: ReactNode[];
  /** Drift speed in px per second. */
  speed?: number;
  className?: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const x = useRef(0);
  const drag = useRef<{ startX: number; startOffset: number } | null>(null);
  const hovering = useRef(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      const el = track.current;
      if (el) {
        const half = el.scrollWidth / 2;
        if (!drag.current && !hovering.current && !reduce) x.current -= speed * dt;
        // Keep the offset within one copy of the items so the loop never shows a gap.
        if (half > 0) x.current = ((x.current % half) - half) % half;
        el.style.transform = `translate3d(${x.current}px,0,0)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [speed]);

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    drag.current = { startX: e.clientX, startOffset: x.current };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (drag.current) x.current = drag.current.startOffset + (e.clientX - drag.current.startX);
  };
  const onUp = () => { drag.current = null; };

  return (
    <div
      className={`relative overflow-hidden select-none cursor-grab active:cursor-grabbing [touch-action:pan-y] [&_img]:pointer-events-none ${className}`}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") hovering.current = true; }}
      onPointerLeave={() => { hovering.current = false; }}
    >
      <div ref={track} className="flex gap-6 w-max will-change-transform">
        {[...items, ...items].map((item, i) => (
          <div key={i} aria-hidden={i >= items.length ? true : undefined}>{item}</div>
        ))}
      </div>
    </div>
  );
}
