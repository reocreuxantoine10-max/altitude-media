export default function ToggleRow({ title, description, value, onChange, disabled = false }) {
  return <div className={`flex items-center justify-between gap-6 py-6 transition-opacity duration-300 ${disabled ? "opacity-35" : ""}`}>
    <div>
      <p className="text-sm font-medium text-foreground">{title}</p>
      <p className="text-xs text-foreground/45">{description}</p>
    </div>
    <button
      type="button"
      role="switch"
      aria-checked={value}
      aria-label={title}
      disabled={disabled}
      onClick={() => onChange(!value)}
      className={`relative h-[32px] w-[52px] shrink-0 rounded-full border transition-colors duration-300 ${disabled ? "cursor-not-allowed" : ""} ${value ? "border-electric bg-electric" : "border-foreground/20 bg-foreground/10"}`}
    >
      <span className={`absolute top-1/2 block h-[26px] w-[26px] -translate-y-1/2 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.3)] transition-[left] duration-300 ${value ? "left-[23px]" : "left-[3px]"}`} />
    </button>
  </div>;
}