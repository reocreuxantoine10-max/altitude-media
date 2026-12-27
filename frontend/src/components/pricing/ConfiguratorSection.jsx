import ConfiguratorPanel from "@/components/pricing/ConfiguratorPanel";

export default function ConfiguratorSection({ label, title, intro }) {
  return <section className="bg-surface px-3 py-16 md:px-10 md:py-28">
    <div className="mx-auto max-w-6xl font-editorial">
      {title && <div className="mb-10 max-w-2xl px-1 text-foreground md:mb-14">
        {label && <p className="mb-3 text-base font-medium text-electric">{label}</p>}
        <h2 className="text-[clamp(2.4rem,6vw,5rem)] font-semibold uppercase leading-[.86] tracking-[-0.05em]">{title}</h2>
        {intro && <p className="mt-5 max-w-md text-base leading-relaxed text-foreground/60">{intro}</p>}
      </div>}
      <ConfiguratorPanel />
    </div>
  </section>;
}