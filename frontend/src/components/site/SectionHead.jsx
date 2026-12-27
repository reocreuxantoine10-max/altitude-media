export default function SectionHead({ eyebrow, title, light = false }) {
  return <div className={`grid gap-6 border-t pt-6 md:grid-cols-12 ${light ? "border-white/15" : "border-black/10"}`}>
    <p className="font-mono text-[11px] uppercase tracking-[.2em] text-electric md:col-span-3">{eyebrow}</p>
    <h2 className="font-heading text-4xl font-semibold leading-[.94] tracking-[-.055em] md:col-span-9 md:text-6xl">{title}</h2>
  </div>;
}