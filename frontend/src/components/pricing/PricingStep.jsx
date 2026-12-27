import { motion } from "framer-motion";

export default function PricingStep({ index, title, children }) {
  return <motion.div
    initial={{ opacity: 0, y: 32 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    className="border-b border-foreground/10 last:border-b-0"
  >
    <div className="flex items-baseline gap-3 pt-8">
      <span className="font-mono text-[11px] text-foreground/30 tabular-nums">{index}</span>
      <h3 className="text-lg font-semibold uppercase leading-none tracking-[-0.02em] text-foreground">{title}</h3>
    </div>
    {children}
  </motion.div>;
}