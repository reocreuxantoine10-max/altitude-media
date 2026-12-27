export default function ProjectDetailTestimonial({ text }) {
  if (!text) return null;

  return <section className="relative z-20 bg-surface px-4 pb-20 pt-3 text-foreground md:px-3 md:pb-32">
    <div className="grid gap-10 border-t border-foreground/40 pt-3 md:grid-cols-12 md:gap-3">
      <p className="font-editorial text-xs uppercase md:col-span-3">Le point de vue du client</p>
      <blockquote className="font-editorial text-[clamp(2.25rem,5.5vw,6rem)] font-medium leading-[.92] tracking-[-.055em] md:col-span-9">“{text}”</blockquote>
    </div>
  </section>;
}
