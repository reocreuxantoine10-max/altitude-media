export default function TierSelector({ options, value, onChange }) {
  return <div className="grid gap-2 py-6 sm:grid-cols-3">
    {options.map((option) => {
      const selected = value === option.id;
      return <button
        key={option.id}
        type="button"
        onClick={() => onChange(option.id)}
        aria-pressed={selected}
        className={`flex flex-col items-start gap-1 rounded-sm border p-4 text-left transition-colors duration-300 ${selected ? "border-foreground bg-foreground text-background" : "border-foreground/15 text-foreground hover:border-foreground/40"}`}
      >
        <span className="text-sm font-medium">{option.label}</span>
        <span className={`text-xs tabular-nums ${selected ? "text-background/70" : "text-foreground/50"}`}>{option.price === 0 ? "Included" : `+ ${option.price} €`}</span>
        <span className={`text-xs leading-tight ${selected ? "text-background/60" : "text-foreground/40"}`}>{option.note}</span>
      </button>;
    })}
  </div>;
}