import { Link } from "react-router-dom";
import AnimatedPrice from "@/components/pricing/AnimatedPrice";

export default function PriceSummary({ total, lines }) {
  return <div className="flex flex-col justify-between border-b border-foreground/10 pb-8 lg:border-b-0 lg:border-r lg:border-foreground/10 lg:pb-0 lg:pr-10">
    <div>
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/40">Estimation · par mois</p>
      <div className="mt-4 flex items-end gap-2 text-foreground">
        <AnimatedPrice value={total} className="text-[clamp(3.5rem,8vw,6.5rem)] font-semibold leading-[.82] tracking-[-0.06em] tabular-nums" />
        <span className="pb-2 text-2xl font-medium">€</span>
        <span className="pb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/40">/ mois</span>
      </div>
      <ul className="mt-6 grid gap-2 text-sm">
        {lines.map((line) => <li key={line.label} className="flex items-baseline justify-between border-b border-foreground/10 pb-2">
          <span className="text-foreground/50">{line.label}</span>
          <span className="text-foreground tabular-nums">{line.amount} €</span>
        </li>)}
      </ul>
      <p className="mt-6 max-w-xs text-xs leading-relaxed text-foreground/40">Estimation indicative, sans engagement. Chaque projet est confirmé avant son lancement.</p>
    </div>
    <Link to="/contact?type=quote" className="group relative mt-8 inline-flex min-h-10 min-w-[12rem] items-center overflow-hidden rounded-full bg-electric text-xs text-primary-foreground">
      <span className="absolute inset-0 flex items-center justify-center px-6 transition-[transform,opacity] duration-700 ease-in-out group-hover:translate-y-[calc(100%+3px)] group-hover:opacity-0">Parlons de votre projet</span>
      <span className="absolute inset-0 flex -translate-y-[calc(100%+3px)] items-center justify-center px-6 transition-transform duration-700 ease-in-out group-hover:translate-y-0" aria-hidden="true"><span className="quote-typewriter">Parlons de votre projet</span></span>
    </Link>
  </div>;
}