const categories = [{ value: "All", label: "Tout" }, { value: "Commercial", label: "Publicité" }];

export default function ProjectFilters({ active, onChange }) {
  return (
    <div className="pointer-events-auto mx-auto flex max-w-full gap-2 overflow-x-auto px-3 font-editorial text-xs">
      {categories.map(({ value, label }) => {
        const selected = active === value;
        return <button
          key={value}
          type="button"
          aria-pressed={selected}
          onClick={() => onChange(value)}
          className={`group relative min-h-10 min-w-[7.2rem] overflow-hidden rounded ${selected ? "border border-background bg-background text-foreground" : "bg-project text-background"}`}
        >
          {!selected && <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 115.2 40" preserveAspectRatio="none" aria-hidden="true">
            <rect className="project-button-outline" x="0.5" y="0.5" width="114.2" height="39" rx="4" pathLength="1" fill="none" stroke="currentColor" />
          </svg>}
          <span className="absolute inset-0 flex items-center justify-center px-4 transition-[transform,opacity] duration-700 ease-in-out group-hover:translate-y-[calc(100%+3px)] group-hover:opacity-0">{label}</span>
          <span className="absolute inset-0 flex -translate-y-[calc(100%+3px)] items-center justify-center px-4 transition-transform duration-700 ease-in-out group-hover:translate-y-0" aria-hidden="true"><span className="quote-typewriter">{label}</span></span>
        </button>;
      })}
    </div>
  );
}
