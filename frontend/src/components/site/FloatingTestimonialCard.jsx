import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import ClientLogo from "@/components/site/ClientLogo";
import TypewriterLines from "@/components/site/TypewriterLines";

export default function FloatingTestimonialCard({ testimonial, top, left, visible }) {
  if (!testimonial) return null;

  return createPortal(<motion.blockquote
    initial={{ top, left, clipPath: "inset(100% 0% 0% 0% round 10px)" }}
    animate={{
      top,
      left,
      clipPath: visible ? "inset(0% 0% 0% 0% round 10px)" : "inset(100% 0% 0% 0% round 10px)"
    }}
    transition={{
      top: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
      left: { duration: 0.16, ease: "easeOut" },
      clipPath: { duration: 0.5, ease: "easeOut" }
    }}
    className="pointer-events-none fixed z-[9999] flex min-h-28 w-[25vw] -translate-x-1/2 -translate-y-1/2 flex-col items-start gap-4 overflow-hidden rounded-[10px] bg-background px-5 py-5 text-sm leading-tight shadow-sm"
  >
    <ClientLogo name={testimonial.client_name} image={testimonial.logo_image} />
    <TypewriterLines key={testimonial.id} text={testimonial.review_text} />
  </motion.blockquote>, document.body);
}