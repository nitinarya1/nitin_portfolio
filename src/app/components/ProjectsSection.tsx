"use client";
import Reveal from "./Reveal";

const projects = [
  {
    id: "dean-rgia",
    title: "Dean RGIA — Official Web Portal",
    description:
      "Official Next.js & Tailwind CSS web portal for Dean RGIA at MNNIT. Features dynamic announcements, MoUs, profiles, complete CRUD backend, and an auto-healing admin dashboard.",
    tech: ["Next.js", "Node.js", "MongoDB", "Tailwind CSS"],
    category: "Web App",
    links: {
      live: "https://dean-rgia.vercel.app",
      code: "https://github.com/nitinarya1/dean-rgia-mnnit",
    },
    featured: true,
    icon: "🏛️",
  },
  {
    id: "spam-classifier",
    title: "Spam Messages Classifier",
    description:
      "ML-powered spam detection model using NLP techniques. Built with Python, trained on a large SMS dataset with feature engineering, bag-of-words, and TF-IDF vectorization.",
    tech: ["Python", "Scikit-learn", "NLP", "Jupyter", "TF-IDF"],
    category: "ML / AI",
    links: {
      code: "https://github.com/nitinarya1/Spam-Messages-Classification-nitin-arya",
    },
    featured: false,
    icon: "🤖",
  },
  {
    id: "ecommerce",
    title: "E-Commerce Platform",
    description:
      "Full-featured PHP e-commerce website with product management, cart system, user authentication, and admin panel. Built from scratch with MySQL backend.",
    tech: ["PHP", "MySQL", "HTML/CSS", "JavaScript"],
    category: "Full Stack",
    links: {
      code: "https://github.com/nitinarya1/Ecommerce_website",
    },
    featured: false,
    icon: "🛒",
  },
  {
    id: "campus-connect",
    title: "Campus Connect",
    description:
      "College social platform with OTP authentication, real-time chat, student profiles, event listings, and administrative tools for campus management.",
    tech: ["Next.js", "Node.js", "Socket.io", "MongoDB"],
    category: "Social Platform",
    links: {},
    featured: true,
    icon: "🎓",
  },
  {
    id: "green-club-original",
    title: "Green Club — Original Site",
    description:
      "Original web presence for MNNIT Green Club built in pure HTML/CSS/JS. Showcases campus sustainability initiatives, events, and team members.",
    tech: ["HTML", "CSS", "JavaScript"],
    category: "Web",
    links: {
      code: "https://github.com/nitinarya1/green-club",
    },
    featured: false,
    icon: "🌿",
  },
  {
    id: "bitespeed",
    title: "BiteSpeed Identity Service",
    description:
      "TypeScript-based contact identity reconciliation service. Identifies and links contacts across multiple purchase records by email or phone using precedence tracking.",
    tech: ["TypeScript", "Node.js", "Prisma", "PostgreSQL"],
    category: "Backend",
    links: {},
    featured: true,
    icon: "⚡",
  },
];

const categories = ["All", "Web App", "Full Stack", "ML / AI", "Backend", "Web", "Social Platform"];

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative py-28 overflow-hidden">
      <div
        className="glow-orb"
        style={{
          width: 400,
          height: 400,
          background: "radial-gradient(circle, rgba(37,99,235,0.1), transparent 70%)",
          top: "50%",
          right: "-5%",
        }}
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Header */}
        <Reveal>
          <div className="mb-16">
            <p className="section-label mb-4">Projects</p>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-white">
              Shipped &{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #7c3aed, #2563eb)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Delivered
              </span>
            </h2>
            <p className="text-gray-400 mt-4 max-w-xl text-base leading-relaxed">
              Production-grade software ranging from ML models to full-stack web apps.
            </p>
          </div>
        </Reveal>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={i * 80}>
              <div
                className="glass-card rounded-2xl p-6 h-full flex flex-col group relative overflow-hidden"
              >
                {/* Featured label */}
                {project.featured && (
                  <span
                    className="absolute top-4 right-4 text-[10px] px-2 py-0.5 rounded-full font-semibold"
                    style={{
                      background: "rgba(124,58,237,0.2)",
                      color: "#a78bfa",
                      border: "1px solid rgba(124,58,237,0.3)",
                    }}
                  >
                    Featured
                  </span>
                )}

                {/* Icon */}
                <div className="text-3xl mb-4">{project.icon}</div>

                {/* Category */}
                <span className="text-[11px] text-gray-500 font-medium tracking-wider uppercase mb-2">
                  {project.category}
                </span>

                {/* Title */}
                <h3 className="text-white font-semibold text-base mb-3 leading-snug font-serif">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm leading-relaxed flex-1">
                  {project.description}
                </p>

                {/* Tech */}
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {project.tech.map((t) => (
                    <span key={t} className="pill text-[10px] py-0.5">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3 mt-5 pt-4 border-t border-white/5">
                  {project.links.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-violet-400 text-xs font-medium hover:text-white transition-colors flex items-center gap-1"
                    >
                      Live Site ↗
                    </a>
                  )}
                  {project.links.code && (
                    <a
                      href={project.links.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-500 text-xs font-medium hover:text-white transition-colors flex items-center gap-1"
                    >
                      GitHub →
                    </a>
                  )}
                  {!project.links.live && !project.links.code && (
                    <span className="text-gray-600 text-xs">Private Repository</span>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* View All on GitHub */}
        <Reveal delay={200}>
          <div className="text-center mt-12">
            <a
              href="https://github.com/nitinarya1"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline inline-flex"
            >
              View All on GitHub
              <svg className="w-4 h-4 ml-1" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
