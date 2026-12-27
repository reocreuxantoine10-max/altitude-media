import AnimatedMetric from "@/components/site/AnimatedMetric";

function FactValue({ value }) {
  const match = String(value || "").match(/^([^0-9]*)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return <b className="block font-editorial text-sm font-normal leading-none md:text-[23.4px] md:font-medium">{value || "—"}</b>;
  return <div className="flex items-baseline font-editorial text-sm font-normal leading-none md:text-[23.4px] md:font-medium"><span>{match[1]}</span><AnimatedMetric value={`${match[2]}${match[3]}`} mobileCompact /></div>;
}

export default function ProjectDetailHero({ project }) {
  const facts = [["Lieu", project.location], ["Durée", project.timeline], ["Budget", project.budget]];

  return <header className="sticky top-14 z-0 overflow-hidden bg-surface px-4 text-foreground lg:top-0 md:px-3">
    <div className="flex flex-col py-3">
      <p className="mb-3 font-editorial text-xs uppercase">{project.category === "Commercial" ? "Publicité" : project.category} / {project.location}</p>
      <h1 className="max-w-[92vw] font-editorial text-[clamp(2.75rem,8vw,8rem)] font-semibold uppercase leading-[.8] tracking-[-.075em]">{project.title}</h1>
    </div>
    <div className="grid grid-cols-3 border-t border-foreground/30">
      {facts.map(([label, value], index) => <div key={label} className={`py-3 ${index ? "border-l border-foreground/30 pl-3" : ""}`}>
        <p className="mb-2 font-editorial uppercase text-foreground/50 text-xs">{label}</p>
        <FactValue value={value} />
      </div>)}
    </div>
  </header>;
}
