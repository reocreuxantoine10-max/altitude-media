import { Minus, Plus } from "lucide-react";

const buttonClass = "pressable grid h-11 w-11 place-items-center rounded-full bg-background text-foreground shadow-[0_1px_3px_rgba(10,18,50,.16)] disabled:bg-transparent disabled:text-foreground/25 disabled:shadow-none";

export default function QuantityRow({ title, description, unit, value, onChange, min = 0, max = 100, step = 1 }) {
  const name = title.toLowerCase();
  return <>
    <p className="mt-1 text-sm leading-relaxed text-foreground/60">{description}</p>
    <div className="mt-4 flex items-center justify-between gap-4">
      <div role="group" aria-label={title} className="flex items-center rounded-full bg-foreground/[0.06] p-1">
        <button type="button" disabled={value <= min} onClick={() => onChange(Math.max(min, value - step))} aria-label={`Retirer ${step} ${name}`} className={buttonClass}>
          <Minus className="h-4 w-4" strokeWidth={2} />
        </button>
        <span aria-live="polite" className="w-14 text-center text-lg font-medium text-foreground tabular-nums">{value}</span>
        <button type="button" disabled={value >= max} onClick={() => onChange(Math.min(max, value + step))} aria-label={`Ajouter ${step} ${name}`} className={buttonClass}>
          <Plus className="h-4 w-4" strokeWidth={2} />
        </button>
      </div>
      <span className="text-sm text-foreground/60 tabular-nums">{unit} € l’unité</span>
    </div>
  </>;
}
