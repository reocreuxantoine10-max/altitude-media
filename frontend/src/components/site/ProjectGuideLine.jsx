import { motion, useTransform } from "framer-motion";

export default function ProjectGuideLine({ progress, position, range }) {
  const scaleY = useTransform(progress, range, [0, 1]);

  return (
    <motion.span
      className={`absolute -bottom-px top-0 w-px bg-muted-foreground/35 ${position}`}
      style={{ scaleY, transformOrigin: "bottom" }}
    />
  );
}