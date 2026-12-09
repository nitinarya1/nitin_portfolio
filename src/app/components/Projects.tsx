"use client";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects, profile, type Project } from "../data";
import SectionHead from "./SectionHead";
import { CornerWeb } from "./WebArt";

const filters = ["All", "Full-Stack", "Automation & ML", "Frontend"] as const;

function Links({ p }: { p: Project }) {
  return (
    <div className="flex flex-wrap gap-3">
      {p.live && (
        <a href={p.live} target="_blank" rel="noreferrer" className="btn btn-primary !py-1.5 !px-3 !text-[0.82rem]">
          Live <ArrowUpRight size={14} />
        </a>
      )}
      {p.code && (
        <a href={p.code} target="_blank" rel="noreferrer" className="btn !py-1.5 !px-3 !text-[0.82rem]">
          Code <ArrowUpRight size={14} />
        </a>
      )}
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured && (filter === "All" || p.category === filter));

  return (
    <section id="projects" className="section">
      <div className="wrap">
        <SectionHead num="02" title="Side Missions" kicker="Built after hours" />

        <div className="grid md:grid-cols-2 gap-8">
          {featured.map((p, k) => (
            <article
              key={p.name}
              className="panel panel-hover relative overflow-hidden flex flex-col reveal"
              style={{ transitionDelay: `${k * 90}ms`, transform: `rotate(${k % 2 ? 0.6 : -0.6}deg)` }}
            >
              <CornerWeb size={150} className="absolute top-0 right-0 faint opacity-40 pointer-events-none" style={{ transform: "scaleX(-1)" }} />
              <div className="px-6 pt-5 pb-4 relative" style={{ borderBottom: "3px solid var(--line)", background: k % 2 ? "var(--secondary)" : "var(--primary)" }}>
                <span className="caps text-[0.78rem]" style={{ color: "#fff", opacity: 0.9 }}>Featured · #{String(k + 1).padStart(2, "0")}</span>
                <h3 className="comic text-[2.4rem] leading-none mt-1" style={{ color: "#fff", textShadow: "3px 3px 0 var(--line)" }}>{p.name}</h3>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="caps text-[0.92rem]">{p.tagline}</p>
                  {p.period && <span className="mono text-[0.72rem] faint">{p.period}</span>}
                </div>
                <p className="mt-3">{p.description}</p>
                <ul className="mt-3 space-y-2 text-[0.96rem] muted">
                  {p.points?.map((pt) => (
                    <li key={pt} className="flex gap-2.5">
                      <span className="primary font-bold" aria-hidden>»</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 mt-5">
                  {p.tags.map((t) => <span key={t} className="chip">{t}</span>)}
                </div>
                <div className="mt-auto pt-6"><Links p={p} /></div>
              </div>
            </article>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 mt-16 mb-7 reveal">
          <h3 className="comic text-[2.2rem]">More from the archive</h3>
          <div className="flex flex-wrap gap-3" role="group" aria-label="Filter projects">
            {filters.map((f) => (
              <button key={f} className="tab" aria-pressed={filter === f} onClick={() => setFilter(f)}>
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((p) => (
            <article key={p.name} className="panel panel-hover p-5 flex flex-col" style={{ animation: "popIn .35s cubic-bezier(.2,1.4,.4,1)" }}>
              <span className="caps text-[0.72rem] self-start px-2 py-0.5" style={{ background: "var(--yellow)", color: "#111318", border: "2px solid var(--line)" }}>
                {p.category}
              </span>
              <h4 className="comic text-[1.9rem] leading-none mt-3">{p.name}</h4>
              <p className="caps text-[0.85rem] faint mt-1">{p.tagline}</p>
              <p className="text-[0.96rem] mt-3">{p.description}</p>
              <div className="flex flex-wrap gap-1.5 mt-4">
                {p.tags.map((t) => <span key={t} className="chip">{t}</span>)}
              </div>
              <div className="mt-auto pt-5"><Links p={p} /></div>
            </article>
          ))}
          {rest.length === 0 && <p className="caps faint">Nothing in this pile yet.</p>}
        </div>

        <p className="text-center mt-12 reveal">
          <span className="caps">More on </span>
          <a href={profile.links.github} target="_blank" rel="noreferrer" className="link-pop">github.com/nitinarya1</a>
        </p>
      </div>
    </section>
  );
}
