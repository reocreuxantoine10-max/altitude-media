import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import ClientLogo from "@/components/site/ClientLogo";
import TypewriterLines from "@/components/site/TypewriterLines";

const score = (rating) => Number(rating).toFixed(1).replace(/\.0$/, "");

export default function TestimonialRow({ testimonial, isActive, onActivate, onMove, onClose, onToggle }) {
  return <article className={`group relative border-b border-foreground/60 ${isActive ? "z-20" : "z-0"}`}>
    <div tabIndex={0} onMouseEnter={(event) => onActivate(event.currentTarget, event.clientX)} onMouseMove={(event) => onMove(event.clientX)} onFocus={(event) => onActivate(event.currentTarget)} onBlur={onClose} onClick={(event) => isActive ? onClose() : onActivate(event.currentTarget, event.clientX)} className="hidden min-h-16 grid-cols-[22%_46%_32%] items-center py-2 outline-none lg:grid">
      <p className={`text-sm leading-tight transition-transform duration-300 ease-out group-hover:translate-x-5 group-focus-visible:translate-x-5 ${isActive ? "translate-x-5" : "translate-x-0"}`}>{testimonial.client_name}</p>
      <p className={`col-start-3 text-right text-xl font-medium leading-none transition-transform duration-300 ease-out group-hover:-translate-x-5 group-focus-visible:-translate-x-5 ${isActive ? "-translate-x-5" : "translate-x-0"}`}>{score(testimonial.rating)}<span className="text-foreground/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100">/5</span></p>
    </div>

    <button type="button" onClick={onToggle} aria-expanded={isActive} className="grid min-h-16 w-full grid-cols-[auto_1fr_auto] items-center gap-3 py-2 text-left lg:hidden">
      <span className="text-xl font-medium leading-none">{score(testimonial.rating)}<span className="text-sm text-foreground/60">/5</span></span>
      <span className="text-sm leading-tight">{testimonial.client_name}</span>
      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-foreground/60" aria-hidden="true"><Plus className={`h-4 w-4 transition-transform duration-300 ${isActive ? "rotate-45" : "rotate-0"}`} strokeWidth={1.5} /></span>
    </button>

    <AnimatePresence initial={false}>
      {isActive && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: "easeOut" }} className="overflow-hidden lg:hidden">
        <blockquote className="-mx-3 mb-3 flex w-[calc(100%+1.5rem)] flex-col items-start gap-4 overflow-hidden rounded-[10px] bg-background px-5 py-5 text-sm leading-tight md:mx-auto md:overflow-visible md:w-[50vw]">
          <ClientLogo name={testimonial.client_name} image={testimonial.logo_image} />
          <TypewriterLines key={testimonial.id} text={testimonial.review_text} />
        </blockquote>
      </motion.div>}
    </AnimatePresence>
  </article>;
}