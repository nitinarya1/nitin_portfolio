"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, FileText } from "lucide-react";
import { profile, stats, terminalLines } from "../data";
import { CornerWeb } from "./WebArt";

function useRotatingRole(roles: string[]) {
  const [i, setI] = useState(0);
  const [text, setText] = useState(roles[0]);
  const [typing, setTyping] = useState(false);
  useEffect(() => {
    const full = roles[i];
    let t: ReturnType<typeof setTimeout>;
    if (!typing && text === full) t = setTimeout(() => setTyping(true), 2200);
    else if (typing && text.length > 0) t = setTimeout(() => setText(text.slice(0, -1)), 35);
    else if (typing && text.length === 0)
      t = setTimeout(() => {
        setTyping(false);
        setI((i + 1) % roles.length);
      }, 250);
    else t = setTimeout(() => setText(full.slice(0, text.length + 1)), 70);
    return () => clearTimeout(t);
  }, [text, typing, i, roles]);
  return text;
}

function RobotLog() {
  const [shown, setShown] = useState(0);
  const [chars, setChars] = useState(0);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let t: ReturnType<typeof setTimeout>;
    if (reduce) {
      if (shown < terminalLines.length) t = setTimeout(() => setShown(terminalLines.length), 0);
    } else if (shown < terminalLines.length) {
      const line = terminalLines[shown].t;
      if (chars < line.length) t = setTimeout(() => setChars(chars + 1), shown === 0 ? 34 : 14);
      else t = setTimeout(() => { setShown(shown + 1); setChars(0); }, 380);
    } else {
      t = setTimeout(() => { setShown(0); setChars(0); }, 5200);
    }
    return () => clearTimeout(t);
  }, [shown, chars]);

  const color = (c: string) =>
    c === "ok" ? "#7ee787" : c === "accent" ? "#ffd23f" : c === "cmd" ? "#ffffff" : "#a9b4d6";

  return (
    <div className="mono text-[0.78rem] leading-[1.7] min-h-[216px]" aria-label="Example robot run log">
      {terminalLines.slice(0, shown).map((l, k) => (
        <div key={k} style={{ color: color(l.c) }}>{l.t}</div>
      ))}
      {shown < terminalLines.length && (
        <div style={{ color: color(terminalLines[shown].c) }}>
          {terminalLines[shown].t.slice(0, chars)}
          <span className="caret" />
        </div>
      )}
      {shown >= terminalLines.length && <span className="caret" />}
    </div>
  );
}

function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / 1300);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return (
    <span ref={ref}>
      {n.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

const burstColors = ["var(--yellow)", "var(--primary)", "var(--secondary)", "var(--yellow)", "var(--primary)"];
const burstText = ["#111318", "var(--on-primary)", "#ffffff", "#111318", "var(--on-primary)"];

export default function Hero() {
  const role = useRotatingRole(profile.roles);

  return (
    <section id="top" className="relative z-[1] overflow-hidden pt-10 pb-6">
      <CornerWeb size={300} className="absolute -top-2 -left-2 faint opacity-60 pointer-events-none" />
      <CornerWeb size={220} className="absolute -top-2 -right-2 faint opacity-50 pointer-events-none" style={{ transform: "scaleX(-1)" }} />

      <div className="wrap relative">
        <div className="grid lg:grid-cols-[1.25fr_1fr] gap-12 items-center">
          <div className="reveal">
            <span className="caption">Meanwhile, in {profile.location}…</span>
            <h1 className="title-pop mt-6" style={{ fontSize: "clamp(4rem, 13vw, 8.6rem)" }}>
              Nitin<br />Arya
            </h1>
            <p className="caps text-[1.05rem] sm:text-[1.2rem] mt-5">
              <span className="primary">Your friendly neighbourhood</span>{" "}
              <span className="mono normal-case tracking-normal text-[0.95em] font-semibold">
                {role}
                <span className="caret !w-[0.45em]" />
              </span>
            </p>

            <div className="bubble mt-8 max-w-[560px]">
              <p className="text-[1.05rem] font-medium leading-relaxed">{profile.tagline}</p>
            </div>

            <div className="flex flex-wrap gap-4 mt-10">
              <a href="#work" className="btn btn-primary">See my work <ArrowDown size={16} /></a>
              <a href={profile.links.resume} target="_blank" rel="noreferrer" className="btn btn-yellow">
                <FileText size={16} /> Résumé
              </a>
              <a href={profile.links.github} target="_blank" rel="noreferrer" className="btn">GitHub</a>
            </div>
          </div>

          <div className="reveal" style={{ transitionDelay: "120ms" }}>
            <div className="panel p-0 rotate-[1.2deg]" style={{ background: "var(--term)", transition: "background-color .35s ease" }}>
              <div className="flex items-center justify-between px-4 py-2" style={{ borderBottom: "3px solid var(--line)", background: "var(--primary)" }}>
                <span className="caps text-[0.85rem]" style={{ color: "var(--on-primary)" }}>The robot room</span>
                <span className="flex gap-1.5">
                  <i className="w-3 h-3 rounded-full border-2 border-black bg-white inline-block" />
                  <i className="w-3 h-3 rounded-full border-2 border-black inline-block" style={{ background: "var(--yellow)" }} />
                  <i className="w-3 h-3 rounded-full border-2 border-black inline-block" style={{ background: "var(--secondary)" }} />
                </span>
              </div>
              <div className="p-4 sm:p-5">
                <RobotLog />
              </div>
            </div>
            <p className="caption mt-5 -rotate-1 !normal-case !tracking-normal !font-semibold">
              A morning run of one of my insurer-portal robots: sign in, crack the CAPTCHA, fetch, reconcile, file.
            </p>
          </div>
        </div>

        {/* stat bursts */}
        <ul className="mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-6 gap-x-3 justify-items-center">
          {stats.map((s, k) => (
            <li key={s.label} className={`flex flex-col items-center text-center reveal ${k === 4 ? "col-span-2 sm:col-span-1" : ""}`} style={{ transitionDelay: `${k * 70}ms` }}>
              <div className="relative w-[136px] h-[136px] sm:w-[150px] sm:h-[150px]" style={{ filter: "drop-shadow(4px 4px 0 var(--line))" }}>
                <div className="burst absolute inset-0" style={{ background: "var(--line)" }} />
                <div className="burst absolute inset-[4px] grid place-items-center" style={{ background: burstColors[k] }}>
                  <span className="comic text-[2.2rem] sm:text-[2.5rem]" style={{ color: burstText[k] }}>
                    <CountUp to={s.value} suffix={s.suffix} />
                  </span>
                </div>
              </div>
              <span className="caps text-[0.82rem] mt-2 max-w-[150px] leading-tight">{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
