"use client";
import Reveal from "./Reveal";

export default function ContactSection() {
  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      {/* Glow orb */}
      <div
        className="glow-orb pulse-glow"
        style={{
          width: 600,
          height: 600,
          background: "radial-gradient(circle, rgba(124,58,237,0.15), transparent 70%)",
          bottom: "-20%",
          right: "-10%",
        }}
      />

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <Reveal>
          <span className="pill pill-accent mb-6">What&apos;s Next?</span>
          <h2 className="font-serif text-5xl lg:text-7xl font-bold text-white mb-8">
            Let&apos;s build something <br />
            <span className="gradient-text">extraordinary.</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed mb-12">
            I am always open to discussing new projects, creative ideas, or opportunities to be part of your visions. Let&apos;s start a conversation.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a
              href="mailto:aryanitinarya07@gmail.com"
              className="btn-primary text-lg px-8 py-4 w-full sm:w-auto justify-center"
            >
              Say Hello 👋
            </a>
            <a
              href="https://linkedin.com/in/nitinarya"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors font-medium animated-link"
            >
              Connect on LinkedIn
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
