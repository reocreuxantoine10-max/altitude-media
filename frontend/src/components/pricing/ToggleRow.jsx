import { motion } from "framer-motion";

export default function ToggleRow({ title, description, value, onChange }) {
  return <div className="mt-1 flex items-center justify-between gap-6">
    <p className="text-sm leading-relaxed text-foreground/60">{description}</p>
    <button
      type="button"
      role="switch"
      aria-checked={value}
      aria-label={title}
      onClick={() => onChange(!value)}
      className={`relative h-[32px] w-[52px] shrink-0 rounded-full transition-colors duration-300 after:absolute after:-inset-2 ${value ? "bg-electric" : "bg-foreground/20"}`}
    >
      <motion.span initial={false} animate={{ x: value ? 23 : 3 }} transition={{ type: "spring", bounce: 0.15, duration: 0.35 }} className="absolute left-0 top-[3px] block h-[26px] w-[26px] rounded-full bg-white shadow-[0_2px_6px_rgba(0,0,0,.25)]" />
    </button>
  </div>;
}
