import { skills } from "../data";
import SectionHead from "./SectionHead";

const headerColors = ["var(--primary)", "var(--secondary)", "var(--yellow)", "var(--primary)", "var(--secondary)"];
const headerText = ["var(--on-primary)", "#ffffff", "#111318", "var(--on-primary)", "#ffffff"];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <SectionHead num="03" title="Powers & Gadgets" kicker="The toolkit" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {skills.map((g, k) => (
            <div
              key={g.group}
              className="panel overflow-hidden reveal"
              style={{ transitionDelay: `${k * 70}ms`, transform: `rotate(${[-1, 0.8, -0.5, 1, -0.8][k]}deg)` }}
            >
              <h3 className="caps text-[0.95rem] px-4 py-2.5" style={{ background: headerColors[k], color: headerText[k], borderBottom: "3px solid var(--line)" }}>
                {g.group}
              </h3>
              <ul className="p-4 space-y-1.5 halftone">
                {g.items.map((s) => (
                  <li key={s} className="font-semibold">{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
