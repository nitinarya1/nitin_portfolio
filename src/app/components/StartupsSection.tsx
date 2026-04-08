"use client";
import Reveal from "./Reveal";

const startups = [
  {
    id: "bharatyatri",
    name: "BharatYatri Stay",
    tagline: "Regional Hotel Aggregator for Tier-2/3 Cities",
    description:
      "Built a mobile-first hotel aggregator for tier-2 and tier-3 cities, serving religious travelers and students. Features I18n localization, Razorpay payment integration, low-commission vendor onboarding, and a user review system.",
    status: "Live",
    tech: ["Next.js", "Node.js", "MongoDB", "I18n", "Razorpay"],
    role: "Founder & Full-Stack Developer",
    metrics: [
      { label: "Cities Covered", value: "5+" },
      { label: "Vendor Onboarding", value: "Simplified" },
      { label: "Languages", value: "3+" },
    ],
    links: {
      live: "https://bharatyatri-stay.vercel.app",
      code: "https://github.com/nitinarya1/bharatyatri-stay",
    },
    gradient: "from-violet-600 to-blue-600",
    icon: "🏨",
  },
  {
    id: "splitmint",
    name: "SplitMint",
    tagline: "Group Expense Management Platform",
    description:
      "A seamless expense sharing app with secure room creation, user-based settlement tracking. Engineered regex-based NLP to auto-detect and calculate balances, with JWT authentication for real-time balance updates.",
    status: "Shipped",
    tech: ["Next.js", "Node.js", "API Routes", "JWT", "SCSS", "Prisma"],
    role: "Founder & Lead Engineer",
    metrics: [
      { label: "Rooms", value: "Infinite" },
      { label: "Auth", value: "JWT" },
      { label: "NLP", value: "Regex-Based" },
    ],
    links: {
      live: "https://splitmint.vercel.app",
      code: "https://github.com/nitinarya1/splitmint-backend",
    },
    gradient: "from-emerald-500 to-teal-600",
    icon: "💸",
  },
  {
    id: "greenclub",
    name: "Green Club MNNIT",
    tagline: "Official Campus Sustainability Platform",
    description:
      "Developed the official web platform for Green Club MNNIT to digitize campus greenery initiatives. Built a secure admin dashboard enabling verified members to submit and manage visually supported campus issues.",
    status: "Live",
    tech: ["Next.js", "Next.js API Routes", "Tailwind CSS", "TypeScript"],
    role: "Lead Developer",
    metrics: [
      { label: "Campus", value: "MNNIT" },
      { label: "Dashboard", value: "Admin" },
      { label: "Stack", value: "TypeScript" },
    ],
    links: {
      live: "https://greenclub-mnnit.vercel.app",
      code: "https://github.com/nitinarya1/GreenClub_MNNIT",
    },
    gradient: "from-green-500 to-emerald-600",
    icon: "🌱",
  },
];

export default function StartupsSection() {
  return (
    <section id="startups" className="relative py-28 overflow-hidden">
      {/* Background orb */}
      <div
        className="glow-orb"
        style={{
          width: 500,
          height: 500,
          background: "radial-gradient(circle, rgba(124,58,237,0.1), transparent 70%)",
          top: "20%",
          left: "-10%",
        }}
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <Reveal>
          <div className="mb-16">
            <p className="section-label mb-4">Startups</p>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-white leading-tight">
              Things I&apos;ve{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #7c3aed, #2563eb)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Built & Launched
              </span>
            </h2>
            <p className="text-gray-400 mt-4 max-w-xl text-base leading-relaxed">
              From idea to production — real products solving real problems for real people.
            </p>
          </div>
        </Reveal>

        {/* Startup Cards */}
        <div className="space-y-8">
          {startups.map((startup, i) => (
            <Reveal key={startup.id} delay={i * 120}>
              <div className="glass-card rounded-2xl p-8 group relative overflow-hidden">
                {/* Hover gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${startup.gradient} opacity-0 group-hover:opacity-[0.04] transition-opacity duration-500 rounded-2xl`}
                />

                <div className="relative z-10 grid lg:grid-cols-[1fr_auto] gap-6 items-start">
                  {/* Left */}
                  <div className="space-y-5">
                    {/* Title Row */}
                    <div className="flex items-start gap-4">
                      <span className="text-4xl">{startup.icon}</span>
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="text-xl font-bold text-white font-serif">{startup.name}</h3>
                          <span
                            className="pill pill-accent text-[10px] py-0.5 px-3"
                            style={{
                              background:
                                startup.status === "Live"
                                  ? "rgba(74, 222, 128, 0.1)"
                                  : "rgba(124,58,237,0.1)",
                              borderColor:
                                startup.status === "Live"
                                  ? "rgba(74, 222, 128, 0.4)"
                                  : "rgba(124,58,237,0.4)",
                              color:
                                startup.status === "Live" ? "#4ade80" : "#a78bfa",
                            }}
                          >
                            {startup.status}
                          </span>
                        </div>
                        <p className="text-gray-400 text-sm">{startup.tagline}</p>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-400 text-sm leading-relaxed max-w-2xl">
                      {startup.description}
                    </p>

                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-2">
                      {startup.tech.map((t) => (
                        <span key={t} className="pill text-[11px]">{t}</span>
                      ))}
                    </div>

                    {/* Role */}
                    <p className="text-xs text-gray-600">
                      <span className="text-violet-400 font-medium">Role: </span>
                      {startup.role}
                    </p>
                  </div>

                  {/* Right — Metrics + Links */}
                  <div className="flex flex-col items-end gap-4 lg:min-w-[200px]">
                    {/* Metrics */}
                    <div className="grid grid-cols-3 lg:grid-cols-1 gap-3 w-full lg:w-auto">
                      {startup.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="glass-card rounded-xl p-3 text-center"
                          style={{ border: "1px solid rgba(255,255,255,0.06)" }}
                        >
                          <p className="text-white font-bold text-sm">{m.value}</p>
                          <p className="text-gray-600 text-[10px] mt-0.5">{m.label}</p>
                        </div>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex gap-2">
                      <a
                        href={startup.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary text-xs px-4 py-2"
                      >
                        Live ↗
                      </a>
                      <a
                        href={startup.links.code}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline text-xs px-4 py-2"
                      >
                        Code
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
