"use client";
import Reveal from "./Reveal";
import CountUp from "./CountUp";

const stats = [
  { value: 14, label: "Projects Shipped", suffix: "+" },
  { value: 100, label: "Delivery Rate", suffix: "%" },
  { value: 99, label: "Client Satisfaction", suffix: "%" },
  { value: 2, label: "Years Experience", suffix: "+" },
];

export default function HireMeSection() {
  return (
    <section id="hire" className="relative py-28 overflow-hidden bg-[#0d0d14]">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text & CTA */}
          <Reveal direction="left">
            <div>
              <p className="section-label mb-4">Hire Me</p>
              <h2 className="font-serif text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                Looking for a <br className="hidden lg:block"/>
                <span className="gradient-text">Solo Developer</span> <br className="hidden lg:block"/>
                who can actually deliver?
              </h2>
              <p className="text-gray-400 text-base leading-relaxed mb-8 max-w-lg">
                I don&apos;t just write code; I build products. From system architecture to polished frontend experiences, I handle the entire lifecycle. Whether you need a SaaS MVP, a high-performance landing page, or a complex backend service, I get it done.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#contact" className="btn-primary">
                  Start a Project
                </a>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  className="btn-outline"
                >
                  View Resume
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right: Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <Reveal key={i} delay={i * 100} direction="scale">
                <div className="stat-card glass-card rounded-2xl">
                  <div className="stat-number mb-2">
                    <CountUp end={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-gray-400 font-medium tracking-wide text-sm uppercase">
                    {stat.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
