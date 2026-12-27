import { useId } from "react";
import { motion } from "framer-motion";

export default function TierSelector({ options, value, onChange }) {
  const id = useId();
  const current = options.find((option) => option.id === value);
  return <>
    <p className="mt-1 text-sm leading-relaxed text-foreground/60">{current.note}</p>
    <div role="group" aria-label="Gestion des réseaux" className="mt-4 grid grid-cols-3 rounded-[18px] bg-foreground/[0.06] p-1">
      {options.map((option) => {
        const selected = value === option.id;
        return <button key={option.id} type="button" onClick={() => onChange(option.id)} aria-pressed={selected} className="relative min-h-[3.25rem] rounded-[14px] px-1 text-center">
          {selected && <motion.span layoutId={id} transition={{ type: "spring", bounce: 0, duration: 0.35 }} className="absolute inset-0 bg-background shadow-[0_1px_4px_rgba(10,18,50,.16)]" style={{ borderRadius: 14 }} />}
          <span className={`relative block text-sm transition-colors ${selected ? "font-semibold text-foreground" : "font-medium text-foreground/60"}`}>{option.label}</span>
          <span className="relative block text-xs leading-tight text-foreground/60 tabular-nums">{option.price === 0 ? "Inclus" : `+ ${option.price} €`}</span>
        </button>;
      })}
    </div>
  </>;
}
