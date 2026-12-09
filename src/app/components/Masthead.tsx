"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Moon, Sun, Menu, X, Check } from "lucide-react";
import { profile } from "../data";

const nav = [
  { href: "#work", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Powers" },
  { href: "#education", label: "Origin" },
  { href: "#contact", label: "Contact" },
];

// The three suits. `suit` is the body colour, `trim` the second colour, `mark` the spider emblem.
const suits = [
  { id: "classic", name: "Classic", note: "Red & blue, the original", suit: "#e2231a", trim: "#1d4ed8", mark: "#111318" },
  { id: "miles", name: "Miles", note: "Black suit, red web", suit: "#16161c", trim: "#e0141f", mark: "#e0141f" },
  { id: "gwen", name: "Ghost-Spider", note: "White hood, pink & teal", suit: "#ffffff", trim: "#ff2e88", mark: "#13b6c0" },
  { id: "venom", name: "Venom", note: "Symbiote black, white spider", suit: "#0a0a0c", trim: "#5a5a66", mark: "#f5f5f7" },
] as const;

// Writes the choice onto <html> (the CSS reads it) and remembers it for next visit.
function applyChoice(attr: "theme" | "ink", value: string) {
  document.documentElement.dataset[attr] = value;
  try {
    localStorage.setItem(`na-${attr}`, value);
  } catch {}
}

/** Spider emblem: head, chest, tapered abdomen and eight bent legs. */
function SpiderMark({ size = 22, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <g stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M10.7 9.4 L6.6 5.6 L5.6 1.2" /><path d="M13.3 9.4 L17.4 5.6 L18.4 1.2" />
        <path d="M10.2 11 L4.6 9.6 L1.8 5.4" /><path d="M13.8 11 L19.4 9.6 L22.2 5.4" />
        <path d="M10.2 12.6 L4.8 14.8 L2.4 19.6" /><path d="M13.8 12.6 L19.2 14.8 L21.6 19.6" />
        <path d="M10.9 14.2 L7.4 18.6 L6.8 22.8" /><path d="M13.1 14.2 L16.6 18.6 L17.2 22.8" />
      </g>
      <g fill={color}>
        <ellipse cx="12" cy="7.4" rx="1.7" ry="1.9" />
        <ellipse cx="12" cy="11.6" rx="2.3" ry="2.9" />
        <path d="M12 13.6 C13.6 13.6 13.9 16.4 13.3 19.2 C12.9 21 12.4 22.4 12 22.8 C11.6 22.4 11.1 21 10.7 19.2 C10.1 16.4 10.4 13.6 12 13.6 Z" />
      </g>
    </svg>
  );
}

function SuitBadge({ s, size = 34 }: { s: (typeof suits)[number]; size?: number }) {
  return (
    <span
      className="grid place-items-center rounded-full shrink-0"
      style={{
        width: size,
        height: size,
        border: "2.5px solid #111318",
        background: `linear-gradient(135deg, ${s.suit} 0 55%, ${s.trim} 55% 100%)`,
      }}
    >
      <SpiderMark size={size * 0.62} color={s.mark} />
    </span>
  );
}

function SuitPicker({ ink, onPick }: { ink: string; onPick: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={box} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Choose a Spider-suit theme"
        title="Change suit"
        className="spider-btn w-10 h-10 grid place-items-center cursor-pointer"
      >
        <SpiderMark size={24} />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Spider-suit themes"
          className="fixed left-4 right-4 top-[76px] p-3 z-50 sm:absolute sm:left-auto sm:right-0 sm:top-full sm:mt-3 sm:w-[264px]"
          style={{ background: "var(--panel)", border: "3px solid var(--line)", boxShadow: "var(--shadow)", animation: "popIn .16s ease-out" }}
        >
          <p className="caps text-[0.78rem] faint px-1 pb-2">Suit up</p>
          <div className="flex flex-col gap-2">
            {suits.map((s) => {
              const on = ink === s.id;
              return (
                <button
                  key={s.id}
                  role="menuitemradio"
                  aria-checked={on}
                  onClick={() => {
                    onPick(s.id);
                    setOpen(false);
                  }}
                  className="suit-opt flex items-center gap-3 text-left p-2 cursor-pointer"
                  style={{
                    border: "2.5px solid var(--line)",
                    background: on ? "var(--panel-2)" : "var(--panel)",
                    boxShadow: on ? "inset 0 0 0 2px var(--primary)" : "none",
                    color: "var(--ink)",
                  }}
                >
                  <SuitBadge s={s} />
                  <span className="flex-1 leading-tight">
                    <span className="caps block text-[0.95rem]">{s.name}</span>
                    <span className="block text-[0.78rem] faint">{s.note}</span>
                  </span>
                  {on && <Check size={18} className="primary" aria-hidden />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Masthead() {
  const [theme, setTheme] = useState("day");
  const [ink, setInk] = useState("classic");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Sync the buttons with whatever the pre-paint script in layout.tsx chose.
    const root = document.documentElement;
    const t = setTimeout(() => {
      setTheme(root.dataset.theme || "day");
      setInk(root.dataset.ink || "classic");
    });
    return () => clearTimeout(t);
  }, []);

  const toggleTheme = () => {
    const next = theme === "day" ? "night" : "day";
    applyChoice("theme", next);
    setTheme(next);
  };
  const pickSuit = (id: string) => {
    applyChoice("ink", id);
    setInk(id);
  };

  return (
    <header className="sticky top-0 z-40" style={{ background: "var(--bg)", borderBottom: "3px solid var(--line)" }}>
      <div className="wrap flex items-center justify-between gap-4 h-[66px]">
        <a href="#top" className="no-underline flex items-center gap-2" aria-label={`${profile.name}, back to top`}>
          <span
            className="block w-[46px] h-[46px] rounded-full overflow-hidden"
            style={{ border: "3px solid var(--line)", boxShadow: "3px 3px 0 var(--primary)", background: "var(--primary)" }}
          >
            <Image src="/nitin-avatar.jpg" alt={profile.name} width={46} height={46} priority className="w-full h-full object-cover" />
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-6" aria-label="Sections">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="caps text-[0.98rem] no-underline hover:text-[var(--primary)]">
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <SuitPicker ink={ink} onPick={pickSuit} />
          <button
            onClick={toggleTheme}
            className="w-10 h-10 grid place-items-center cursor-pointer"
            style={{ border: "3px solid var(--line)", background: "var(--panel)", boxShadow: "3px 3px 0 var(--line)" }}
            aria-label={theme === "day" ? "Switch to night patrol" : "Switch to day mode"}
            title={theme === "day" ? "Night patrol" : "Day mode"}
          >
            {theme === "day" ? <Moon size={17} /> : <Sun size={17} />}
          </button>
          <a href={profile.links.resume} target="_blank" rel="noreferrer" className="btn btn-yellow hidden sm:inline-flex !py-1.5 !px-3 !text-[0.85rem]">
            Résumé
          </a>
          <button
            className="md:hidden w-10 h-10 grid place-items-center cursor-pointer"
            style={{ border: "3px solid var(--line)", background: "var(--panel)" }}
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label="Menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden" style={{ borderTop: "3px solid var(--line)", background: "var(--panel)" }}>
          <nav className="wrap py-4 flex flex-col gap-3" aria-label="Sections">
            {nav.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="caps text-[1.15rem] no-underline">
                {n.label}
              </a>
            ))}
            <a href={profile.links.resume} target="_blank" rel="noreferrer" className="btn btn-yellow self-start !py-1.5 !px-3 !text-[0.85rem] sm:hidden">
              Résumé
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
