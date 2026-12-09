export default function SectionHead({ num, title, kicker }: { num: string; title: string; kicker?: string }) {
  return (
    <div className="reveal mb-10">
      <span className="issue-tag">Issue #{num}</span>
      <div className="flex flex-wrap items-end gap-x-6 gap-y-2 mt-4">
        <h2 className="title-pop" style={{ fontSize: "clamp(2.8rem, 7vw, 4.6rem)", WebkitTextStrokeWidth: 2.5, textShadow: "4px 4px 0 var(--secondary), 6px 6px 0 var(--line)" }}>
          {title}
        </h2>
        {kicker && <span className="caps faint text-[0.95rem] pb-2">{kicker}</span>}
      </div>
    </div>
  );
}
