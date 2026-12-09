import { education, achievements } from "../data";
import SectionHead from "./SectionHead";

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="wrap">
        <SectionHead num="04" title="Origin Story" kicker="Education & honours" />
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-8">
          <div className="space-y-6 reveal">
            {education.map((e, k) => (
              <div key={e.school} className="panel p-5" style={{ transform: `rotate(${k ? 0.6 : -0.6}deg)` }}>
                <span className="caption !text-[0.75rem]">{e.period}</span>
                <p className="comic text-[1.9rem] leading-none mt-3">{e.school}</p>
                <p className="muted mt-1.5">{e.degree}</p>
              </div>
            ))}
          </div>

          <div className="panel p-5 sm:p-6 reveal">
            <h3 className="caps text-[1rem] primary mb-3">Honours & positions</h3>
            <ul>
              {achievements.map((a, k) => (
                <li key={a.title} className="flex gap-4 py-3" style={{ borderTop: k ? "2px dashed var(--ink-faint)" : "none" }}>
                  <span className="burst w-9 h-9 shrink-0 grid place-items-center comic text-[0.95rem]" style={{ background: "var(--yellow)", color: "#111318" }} aria-hidden>
                    {k + 1}
                  </span>
                  <div>
                    <p className="font-bold">{a.title}</p>
                    <p className="muted text-[0.96rem]">{a.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
