"use client";
import Reveal from "./Reveal";

const impactAreas = [
  {
    title: "Regional Tourism Tech",
    description: "Built BharatYatri Stay to bring digital aggregation to tier-2/3 cities, increasing local vendor visibility and offering low-commission alternatives, directly impacting local economies.",
    icon: "🗺️",
  },
  {
    title: "Campus Sustainability",
    description: "Digitized campus greenery initiatives at MNNIT through Green Club, enabling centralized tracking, issue reporting, and actionable analytics for campus administration.",
    icon: "🌱",
  },
  {
    title: "Student Administration",
    description: "Developed the Dean RGIA portal to streamline announcements, MoU structures, and dynamic profiling for thousands of students and faculty members.",
    icon: "🎓",
  },
  {
    title: "Financial Transparency",
    description: "Created SplitMint using advanced NLP specifically to simplify complex group expenses and auto-calculate settlements accurately to prevent monetary disputes among students.",
    icon: "💡",
  },
];

export default function ImpactSection() {
  return (
    <section id="impact" className="relative py-28 bg-[#0d0d14] overflow-hidden">
      {/* Background decoration grid */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <Reveal>
          <div className="text-center mb-16">
            <p className="section-label justify-center mb-4">Impact</p>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-white max-w-2xl mx-auto leading-tight">
              Engineering with <span className="gradient-text">Purpose</span>
            </h2>
            <p className="text-gray-400 mt-4 max-w-xl mx-auto text-base">
              I believe in building software that drives tangible real-world improvements. Here is how my work makes a difference.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6">
          {impactAreas.map((item, i) => (
            <Reveal key={i} delay={i * 100} direction={i % 2 === 0 ? "left" : "scale"}>
              <div className="glass-card rounded-2xl p-8 flex gap-6 items-start h-full group hover:bg-white/[0.04]">
                <div className="text-4xl p-4 bg-white/5 rounded-xl border border-white/10 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-white text-xl font-bold mb-3 font-serif">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
