const additions = {
  "SVC-001": "Our team coordinates design, procurement and site operations through one accountable structure. Programme, cost and quality are reviewed together at every stage. This disciplined approach keeps complex commercial projects moving toward a precise handover.",
  "SVC-002": "We translate architectural intent into a carefully sequenced construction plan. Materials, junctions and specialist workmanship are resolved before they reach the site. The finished home balances lasting performance with the character envisioned by its owners.",
  "SVC-003": "Every intervention begins with a close reading of the existing building. We retain valuable fabric while upgrading structure, comfort and environmental performance. Old and new elements are brought together with clarity, restraint and long-term purpose."
};

export default function ExpertiseSection({ services, children }) {
  return <section className="bg-complexity px-4 py-12 font-editorial text-foreground md:px-10 md:py-20">
    <h2 className="mb-10 max-w-xs text-3xl font-semibold leading-[.88] tracking-[-.06em] max-md:hidden">Built For Complexity</h2>
    {children}
    {services.length > 0 && <div className="mt-12 max-md:hidden">
      {[...services].sort((a, b) => b.service_id.localeCompare(a.service_id)).map((service, index) => <article key={service.id} className="grid border-t border-foreground/10 pb-[30px] pt-5 md:grid-cols-[max-content_minmax(0,1fr)_50%]">
        <span className="text-xl font-medium leading-none text-electric">0{index + 1}</span>
        <h3 className="mt-3 text-xl font-medium leading-none md:ml-[30px] md:mt-0">{service.title}</h3>
        <p className="mt-4 max-w-3xl text-sm font-normal leading-normal tracking-normal md:mt-0">{service.description} {additions[service.service_id]}</p>
      </article>)}
    </div>}
  </section>;
}