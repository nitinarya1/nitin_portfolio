"use client";
import { useState } from "react";
import { experience } from "../data";
import SectionHead from "./SectionHead";

export default function Experience() {
  const [active, setActive] = useState(experience.highlights[0].id);
  const h = experience.highlights.find((x) => x.id === active)!;

  return (
    <section id="work" className="section">
      <div className="wrap">
        <SectionHead num="01" title="The Day Job" kicker="Where the robots get built" />

        <div className="panel reveal">
          {/* panel header strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-4" style={{ borderBottom: "3px solid var(--line)", background: "var(--panel-2)" }}>
            <div>
              <h3 className="comic text-[2.4rem] sm:text-[2.8rem] primary leading-none">{experience.company}</h3>
              <p className="caps text-[0.9rem] mt-1">
                {experience.role} · {experience.location} <span className="faint">· {experience.companyNote}</span>
              </p>
            </div>
            <span className="caption">{experience.period}</span>
          </div>

          <div className="p-5 sm:p-7">
            <p className="muted max-w-[62ch] text-[1.05rem]">{experience.summary}</p>

            <div role="tablist" aria-label="Areas of work" className="flex flex-wrap gap-3 mt-6">
              {experience.highlights.map((x) => (
                <button
                  key={x.id}
                  role="tab"
                  id={`tab-${x.id}`}
                  aria-selected={active === x.id}
                  aria-controls={`panel-${x.id}`}
                  onClick={() => setActive(x.id)}
                  className="tab"
                >
                  {x.label}
                </button>
              ))}
            </div>

            <div
              key={h.id}
              role="tabpanel"
              id={`panel-${h.id}`}
              aria-labelledby={`tab-${h.id}`}
              className="grid md:grid-cols-[1fr_230px] gap-7 mt-8"
              style={{ animation: "popIn .35s cubic-bezier(.2,1.4,.4,1)" }}
            >
              <div>
                <h4 className="comic text-[1.9rem] sm:text-[2.2rem] mb-4">{h.title}</h4>
                <ul className="space-y-3">
                  {h.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-[0.55em] w-2.5 h-2.5 shrink-0 rotate-45" style={{ background: "var(--primary)", border: "2px solid var(--line)" }} aria-hidden />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 mt-6">
                  {h.stack.map((s) => (
                    <span key={s} className="chip">{s}</span>
                  ))}
                </div>
              </div>

              <div className="panel halftone p-5 flex flex-col items-center justify-center text-center rotate-[1.5deg] self-start" style={{ background: "var(--yellow)", color: "#111318" }}>
                <span className="caps text-[0.8rem]">Score</span>
                <span className="comic text-[3.4rem] leading-none mt-1" style={{ color: "#111318" }}>{h.metric.value}</span>
                <span className="caps text-[0.85rem] mt-1">{h.metric.label}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
