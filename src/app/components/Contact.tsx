"use client";
import { useState } from "react";
import { Copy, Check, ArrowUpRight, Mail } from "lucide-react";
import { profile } from "../data";
import SectionHead from "./SectionHead";
import { CornerWeb } from "./WebArt";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const links = [
    { label: "GitHub", href: profile.links.github },
    { label: "LinkedIn", href: profile.links.linkedin },
    { label: "LeetCode", href: profile.links.leetcode },
    { label: "Résumé (PDF)", href: profile.links.resume },
  ];

  return (
    <section id="contact" className="section pb-0">
      <div className="wrap">
        <SectionHead num="05" title="Send a Signal" />

        <div className="panel relative overflow-hidden p-6 sm:p-10 text-center reveal" style={{ background: "var(--secondary)" }}>
          <CornerWeb size={240} className="absolute top-0 left-0 pointer-events-none" style={{ color: "#ffffff", opacity: 0.25 }} />
          <CornerWeb size={240} className="absolute bottom-0 right-0 pointer-events-none" style={{ color: "#ffffff", opacity: 0.25, transform: "rotate(180deg)" }} />

          <div className="relative">
            <span className="caption">Hiring? Need something automated?</span>
            <h3 className="title-pop mt-6" style={{ fontSize: "clamp(2.6rem, 8vw, 5rem)", color: "var(--yellow)", textShadow: "5px 5px 0 var(--line)" }}>
              Let&apos;s build it.
            </h3>
            <p className="mt-4 max-w-[52ch] mx-auto font-medium" style={{ color: "#ffffff" }}>
              Open to full-time roles in software engineering, automation and AI ops. I usually reply within a day.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <a href={`mailto:${profile.email}`} className="btn btn-yellow"><Mail size={16} /> Email me</a>
              <button onClick={copy} className="btn" aria-live="polite">
                {copied ? <Check size={16} /> : <Copy size={16} />}
                <span className={copied ? "" : "normal-case tracking-normal"}>{copied ? "Copied!" : profile.email}</span>
              </button>
            </div>

            <ul className="flex flex-wrap justify-center gap-3 mt-8">
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noreferrer" className="btn !py-1.5 !px-3 !text-[0.82rem]">
                    {l.label} <ArrowUpRight size={14} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <footer className="mt-16" style={{ borderTop: "3px solid var(--line)", background: "var(--panel)" }}>
        <div className="wrap flex flex-wrap justify-between gap-2 py-5 caps text-[0.82rem] faint">
          <span>© {new Date().getFullYear()} Nitin Arya · {profile.location}</span>
          <span>No robots were harmed in the making of this site.</span>
        </div>
      </footer>
    </section>
  );
}
