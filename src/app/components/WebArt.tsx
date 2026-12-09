"use client";
import { useEffect, useState } from "react";

/** A corner spider web drawn as radial spokes plus sagging rings. */
export function CornerWeb({ size = 260, className = "", style }: { size?: number; className?: string; style?: React.CSSProperties }) {
  const spokes = 7;
  const rings = [0.22, 0.4, 0.58, 0.76, 0.94];
  const r = size;
  const angle = (k: number) => (Math.PI / 2) * (k / (spokes - 1)); // spread over a quarter circle
  const pt = (k: number, f: number) => [Math.cos(angle(k)) * r * f, Math.sin(angle(k)) * r * f];

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={className}
      style={style}
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
    >
      {Array.from({ length: spokes }, (_, k) => {
        const [x, y] = pt(k, 1);
        return <line key={k} x1={0} y1={0} x2={x} y2={y} strokeWidth={1.6} />;
      })}
      {rings.map((f) => (
        <path
          key={f}
          strokeWidth={1.3}
          d={Array.from({ length: spokes - 1 }, (_, k) => {
            const [x1, y1] = pt(k, f);
            const [x2, y2] = pt(k + 1, f);
            // control point pulled toward the corner so each strand sags
            const [cx, cy] = pt(k + 0.5, f * 0.82);
            return `${k === 0 ? `M${x1},${y1}` : ""} Q${cx},${cy} ${x2},${y2}`;
          }).join(" ")}
        />
      ))}
    </svg>
  );
}

/** A small spider hanging on a thread that lengthens as you scroll down the page. */
export function HangingSpider() {
  const [drop, setDrop] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setDrop(max > 0 ? window.scrollY / max : 0);
    };
    const t = setTimeout(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const thread = 40 + drop * 46; // in vh

  return (
    <div className="fixed top-0 right-3 md:right-6 z-30 pointer-events-none hidden sm:block" aria-hidden>
      <div style={{ width: 2, height: `${thread}vh`, background: "var(--ink)", opacity: 0.55, margin: "0 auto", transition: "height .15s linear" }} />
      <svg width="44" height="44" viewBox="0 0 44 44" className="swing -mt-1" style={{ transformOrigin: "50% 0", animation: "swing 3.2s ease-in-out infinite" }}>
        <g stroke="var(--ink)" strokeWidth="2.2" fill="none" strokeLinecap="round">
          <path d="M16 18 L6 10 L2 16" /><path d="M15 22 L4 20 L1 27" /><path d="M16 26 L6 31 L4 38" /><path d="M18 29 L12 37 L12 43" />
          <path d="M28 18 L38 10 L42 16" /><path d="M29 22 L40 20 L43 27" /><path d="M28 26 L38 31 L40 38" /><path d="M26 29 L32 37 L32 43" />
        </g>
        <ellipse cx="22" cy="24" rx="8" ry="10" fill="var(--primary)" stroke="var(--line)" strokeWidth="2.5" />
        <circle cx="22" cy="12" r="5.5" fill="var(--primary)" stroke="var(--line)" strokeWidth="2.5" />
        <circle cx="20" cy="11.5" r="1.4" fill="#fff" /><circle cx="24" cy="11.5" r="1.4" fill="#fff" />
      </svg>
    </div>
  );
}
