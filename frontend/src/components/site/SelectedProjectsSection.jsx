import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function SelectedProjectsSection() {
  return <section className="relative bg-project text-background">
    <header className="flex min-h-[65svh] items-center justify-center px-4 py-20 text-center md:min-h-[85svh]">
      <div><p className="mb-4 font-mono text-[11px] uppercase tracking-[.2em] text-electric">NOS PROJETS</p><h2 className="relative max-w-5xl font-editorial text-[clamp(2.1rem,8vw,8rem)] font-semibold uppercase leading-[.82] tracking-[-.07em]"><span className="relative block whitespace-nowrap">Faits pour être</span><span className="relative block whitespace-nowrap">regardés.</span></h2></div>
    </header>
    <div className="relative z-30 flex justify-center pb-16">
      <Link to="/projects" className="group relative flex min-h-10 w-[156.8px] overflow-hidden rounded-full bg-transparent font-editorial text-xs text-background">
        <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 156.8 40" preserveAspectRatio="none" aria-hidden="true">
          <rect className="project-button-outline" x="0.5" y="0.5" width="155.8" height="39" rx="19.5" pathLength="1" fill="none" stroke="currentColor" />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center px-[5px] transition-[transform,opacity] duration-700 ease-in-out group-hover:translate-y-[calc(100%+3px)] group-hover:opacity-0">Découvrir tous les projets <ArrowUpRight className="ml-1 h-4 w-4" strokeWidth={1} /></span>
        <span className="absolute inset-0 flex -translate-y-[calc(100%+3px)] items-center justify-center px-[5px] transition-transform duration-700 ease-in-out group-hover:translate-y-0" aria-hidden="true"><span className="quote-typewriter inline-flex items-center">Découvrir tous les projets <ArrowUpRight className="ml-1 h-4 w-4" strokeWidth={1} /></span></span>
      </Link>
    </div>
  </section>;
}
