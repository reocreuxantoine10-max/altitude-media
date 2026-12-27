import { Minus, Plus } from "lucide-react";

export default function QuantityRow({ title, description, unit, value, onChange, min = 0, step = 1 }) {
  const canDecrease = value > min;
  return <div className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
    <div>
      <p className="text-sm font-medium text-foreground">{title}</p>
      <p className="text-xs text-foreground/45">{description}</p>
    </div>
    <div className="flex items-center gap-5">
      <div className="flex items-center rounded-full border border-foreground/15">
        <button type="button" disabled={!canDecrease} onClick={() => onChange(Math.max(min, value - step))} aria-label={`Retirer un lot de ${title.toLowerCase()}`} className={`grid h-11 w-11 place-items-center rounded-full transition-colors duration-300 ${canDecrease ? "text-foreground/60 hover:bg-foreground hover:text-background" : "cursor-not-allowed text-foreground/20"}`}>
          <Minus className="h-4 w-4" strokeWidth={1.5} />
        </button>
        <span className="w-12 text-center text-lg text-foreground tabular-nums">{value}</span>
        <button type="button" onClick={() => onChange(Math.min(100, value + step))} aria-label={`Ajouter un lot de ${title.toLowerCase()}`} className="grid h-11 w-11 place-items-center rounded-full text-foreground/60 transition-colors duration-300 hover:bg-foreground hover:text-background">
          <Plus className="h-4 w-4" strokeWidth={1.5} />
        </button>
      </div>
      <span className="w-24 text-right text-xs text-foreground/40 tabular-nums">{unit} € / unité</span>
    </div>
  </div>;
}
