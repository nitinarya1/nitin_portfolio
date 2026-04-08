"use client";
import Reveal from "./Reveal";

const experiences = [
  {
    role: "Head Coordinator",
    company: "Green Club MNNIT",
    period: "Dec 2022 – Present",
    description: "Leading the technical and administrative operations for the official campus sustainability platform. Architected and deployed the official web platform using Next.js, and designed secure admin/member dashboards with role-based access control.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "API Routes"],
  },
  {
    role: "Public Relations Lead",
    company: "Culrav Avishkar (Techno-Cultural Fest, MNNIT)",
    period: "2022 – 2023",
    description: "Spearheaded public relations and outreach strategies for MNNIT's flagship techno-cultural festival. Managed communications, coordinated with sponsors, and facilitated digital campaigns to drive participation from across the region.",
    tech: ["Management", "Communication", "Event Planning"],
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative py-28">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <Reveal>
          <div className="text-center mb-16">
            <p className="section-label justify-center mb-4">Experience</p>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-white">
              Where I&apos;ve <span className="gradient-text">Worked</span>
            </h2>
          </div>
        </Reveal>

        <div className="space-y-12 pl-4 lg:pl-0">
          {experiences.map((exp, i) => (
            <Reveal key={i} delay={i * 150}>
              <div className="timeline-item">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-2">
                  <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                  <span className="text-violet-400 text-sm font-medium mt-1 sm:mt-0 tracking-wide">
                    {exp.period}
                  </span>
                </div>
                <h4 className="text-gray-400 font-medium mb-4">{exp.company}</h4>
                <p className="text-gray-400 leading-relaxed text-sm max-w-3xl mb-4">
                  {exp.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((t) => (
                    <span key={t} className="pill text-[10px]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
