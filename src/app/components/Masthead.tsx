"use client";
import { useEffect, useState } from "react";
import { Moon, Sun, Menu, X } from "lucide-react";
import { profile } from "../data";

const nav = [
  { href: "#work", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Powers" },
  { href: "#education", label: "Origin" },
  { href: "#contact", label: "Contact" },
];

const suits = [
  { id: "crimson", name: "Crimson suit", a: "#e2231a", b: "#1d4ed8" },
  { id: "cobalt", name: "Cobalt suit", a: "#1d4ed8", b: "#e2231a" },
  { id: "noir", name: "Noir suit", a: "#111318", b: "#e2231a" },
];

// Writes the choice onto <html> (the CSS reads it) and remembers it for next visit.
function applyChoice(attr: "theme" | "ink", value: string) {
  document.documentElement.dataset[attr] = value;
  try {
    localStorage.setItem(`na-${attr}`, value);
  } catch {}
}

function SuitSwatch({ a, b }: { a: string; b: string }) {
  return (
    <span className="block w-full h-full rounded-full overflow-hidden" style={{ background: `linear-gradient(135deg, ${a} 50%, ${b} 50%)` }} />
  );
}

export default function Masthead() {
  const [theme, setTheme] = useState("day");
  const [ink, setInk] = useState("crimson");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Sync the buttons with whatever the pre-paint script in layout.tsx chose.
    const root = document.documentElement;
    const t = setTimeout(() => {
      setTheme(root.dataset.theme || "day");
      setInk(root.dataset.ink || "crimson");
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
        <a href="#top" className="no-underline flex items-center gap-2" aria-label="Back to top">
          <span className="comic text-[1.7rem] px-2 pt-1 pb-0.5" style={{ background: "var(--primary)", color: "var(--on-primary)", border: "3px solid var(--line)", boxShadow: "3px 3px 0 var(--line)" }}>
            NA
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
          <div className="hidden sm:flex items-center gap-2" role="group" aria-label="Choose suit colours">
            {suits.map((s) => (
              <button
                key={s.id}
                onClick={() => pickSuit(s.id)}
                aria-pressed={ink === s.id}
                aria-label={s.name}
                title={s.name}
                className="w-[24px] h-[24px] rounded-full cursor-pointer p-0"
                style={{
                  border: "2.5px solid var(--line)",
                  boxShadow: ink === s.id ? "0 0 0 2.5px var(--yellow), 0 0 0 5px var(--line)" : "2px 2px 0 var(--line)",
                }}
              >
                <SuitSwatch a={s.a} b={s.b} />
              </button>
            ))}
          </div>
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
            <div className="flex items-center gap-3 pt-2">
              <span className="caps text-sm faint">Suit:</span>
              {suits.map((s) => (
                <button
                  key={s.id}
                  onClick={() => pickSuit(s.id)}
                  aria-label={s.name}
                  aria-pressed={ink === s.id}
                  className="w-7 h-7 rounded-full p-0"
                  style={{ border: "2.5px solid var(--line)", boxShadow: ink === s.id ? "0 0 0 2.5px var(--yellow)" : "none" }}
                >
                  <SuitSwatch a={s.a} b={s.b} />
                </button>
              ))}
              <a href={profile.links.resume} target="_blank" rel="noreferrer" className="btn btn-yellow ml-auto !py-1.5 !px-3 !text-[0.85rem]">
                Résumé
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
