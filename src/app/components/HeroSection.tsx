"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Reveal from "./Reveal";

const roles = [
  "Full-Stack Developer",
  "Startup Builder",
  "Open Source Contributor",
  "Problem Solver",
  "Next.js Engineer",
];

const techStack = [
  "Next.js", "React", "Node.js", "MongoDB", "TypeScript",
  "Tailwind CSS", "Express.js", "PostgreSQL", "Prisma", "JWT",
];

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const role = roles[roleIndex];
    if (typing) {
      if (displayed.length < role.length) {
        const timer = setTimeout(() => {
          setDisplayed(role.slice(0, displayed.length + 1));
        }, 60);
        return () => clearTimeout(timer);
      } else {
        const timer = setTimeout(() => setTyping(false), 1800);
        return () => clearTimeout(timer);
      }
    } else {
      if (displayed.length > 0) {
        const timer = setTimeout(() => {
          setDisplayed(displayed.slice(0, -1));
        }, 35);
        return () => clearTimeout(timer);
      } else {
        setRoleIndex((i) => (i + 1) % roles.length);
        setTyping(true);
      }
    }
  }, [displayed, typing, roleIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden grid-bg"
    >
      {/* Background orbs */}
      <div
        className="glow-orb pulse-glow"
        style={{
          width: 600,
          height: 600,
          background: "radial-gradient(circle, rgba(124,58,237,0.18), transparent 70%)",
          top: "10%",
          right: "-5%",
        }}
      />
      <div
        className="glow-orb pulse-glow"
        style={{
          width: 400,
          height: 400,
          background: "radial-gradient(circle, rgba(37,99,235,0.15), transparent 70%)",
          bottom: "10%",
          left: "5%",
          animationDelay: "1.5s",
        }}
      />

      <div className="max-w-6xl mx-auto px-6 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            {/* Badge */}
            <Reveal delay={0}>
              <div className="flex items-center gap-3">
                <span className="pill pill-accent text-xs py-1.5 px-4">
                  <span
                    className="w-2 h-2 rounded-full mr-2 inline-block"
                    style={{ background: "#4ade80", animation: "pulseGlow 2s ease-in-out infinite" }}
                  />
                  Open to Opportunities
                </span>
              </div>
            </Reveal>

            {/* Name */}
            <Reveal delay={100}>
              <div>
                <p className="text-gray-400 text-sm font-medium tracking-widest uppercase mb-3">
                  Hey there, I&apos;m
                </p>
                <h1 className="font-serif text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight">
                  <span className="text-white">Nitin</span>
                  <br />
                  <span
                    style={{
                      background: "linear-gradient(135deg, #7c3aed, #2563eb)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    Arya.
                  </span>
                </h1>
              </div>
            </Reveal>

            {/* Typewriter */}
            <Reveal delay={200}>
              <div className="flex items-center gap-2 text-xl text-gray-300 font-medium h-8">
                <span>{displayed}</span>
                <span className="typewriter-cursor text-2xl">|</span>
              </div>
            </Reveal>

            {/* Description */}
            <Reveal delay={300}>
              <p className="text-gray-400 text-base leading-relaxed max-w-lg">
                CS undergrad at <span className="text-white font-medium">MNNIT Allahabad</span>, building
                full-stack products that solve real problems. From student platforms to hotel aggregators —
                I ship features fast and build for scale.
              </p>
            </Reveal>

            {/* CTA Buttons */}
            <Reveal delay={400}>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                  className="btn-primary"
                >
                  View My Work
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </button>
                <a
                  href="mailto:aryanitinarya07@gmail.com"
                  className="btn-outline"
                >
                  Hire Me
                </a>
              </div>
            </Reveal>

            {/* Social Links */}
            <Reveal delay={500}>
              <div className="flex items-center gap-5 pt-2">
                {[
                  {
                    label: "GitHub",
                    href: "https://github.com/nitinarya1",
                    icon: (
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                      </svg>
                    ),
                  },
                  {
                    label: "LinkedIn",
                    href: "https://linkedin.com/in/nitinarya",
                    icon: (
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    ),
                  },
                  {
                    label: "Email",
                    href: "mailto:aryanitinarya07@gmail.com",
                    icon: (
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                        <polyline points="22,6 12,13 2,6"/>
                      </svg>
                    ),
                  },
                ].map(({ label, href, icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={label !== "Email" ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="text-gray-500 hover:text-white transition-all duration-300 hover:scale-110 transform"
                    aria-label={label}
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right Column — Photo + Stack */}
          <div className="flex flex-col items-center gap-8">
            <Reveal delay={200} direction="scale">
              <div className="relative">
                {/* Background ring */}
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: "linear-gradient(135deg, rgba(124,58,237,0.4), rgba(37,99,235,0.4))",
                    borderRadius: "50%",
                    transform: "scale(1.08)",
                    filter: "blur(20px)",
                  }}
                />
                {/* Image */}
                <div
                  className="relative w-64 h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden float-anim"
                  style={{
                    border: "2px solid rgba(124,58,237,0.4)",
                    boxShadow: "0 0 60px rgba(124,58,237,0.3)",
                  }}
                >
                  <Image
                    src="/avatar.png"
                    alt="Nitin Arya"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                {/* Floating badge */}
                <div
                  className="absolute -bottom-2 -right-4 glass-card rounded-xl px-4 py-2 flex items-center gap-2"
                  style={{ border: "1px solid rgba(124,58,237,0.3)" }}
                >
                  <span className="text-2xl">🎓</span>
                  <div>
                    <p className="text-white text-xs font-semibold">MNNIT Allahabad</p>
                    <p className="text-gray-400 text-[10px]">B.Tech CSE • 2022–2026</p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Tech Stack */}
            <Reveal delay={400}>
              <div className="w-full max-w-sm">
                <p className="text-center text-gray-500 text-xs uppercase tracking-widest mb-4">
                  Tech Stack
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {techStack.map((tech, i) => (
                    <span
                      key={tech}
                      className="pill"
                      style={{ transitionDelay: `${i * 50}ms` }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="flex justify-center mt-16">
          <div className="flex flex-col items-center gap-2 text-gray-600">
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <div
              className="w-5 h-8 rounded-full border border-gray-700 flex justify-center pt-1.5"
            >
              <div
                className="w-1 h-2 rounded-full bg-violet-500"
                style={{ animation: "float 1.5s ease-in-out infinite" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
