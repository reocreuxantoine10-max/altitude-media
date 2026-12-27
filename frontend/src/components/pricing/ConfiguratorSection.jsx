import ConfiguratorPanel from "@/components/pricing/ConfiguratorPanel";

export default function ConfiguratorSection({ label, title, intro }) {
  return <section className="bg-surface px-4 py-12 md:px-10 md:py-24">
    <div className="mx-auto max-w-6xl font-editorial">
      {title && <div className="mb-10 max-w-xl text-foreground md:mb-14">
        {label && <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/40">{label}</p>}
        <h2 className="text-[clamp(2rem,5vw,3.6rem)] font-semibold uppercase leading-[.86] tracking-[-0.05em]">{title}</h2>
        {intro && <p className="mt-4 max-w-md text-sm leading-relaxed text-foreground/50">{intro}</p>}
      </div>}
      <ConfiguratorPanel />
    </div>
  </section>;
}