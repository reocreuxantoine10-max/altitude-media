import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Image } from "@/components/ui/image";

export default function ProjectDetailCover({ project }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return <section ref={containerRef} className="relative z-10 aspect-square w-full overflow-hidden bg-project md:aspect-video">
    <motion.div style={{ y: imageY }} className="absolute inset-x-0 -top-[10%] h-[120%]">
      <Image src={project.preview_image || project.image_gallery?.[0]} alt="" className="h-full w-full" fittingType="fill" quality={100} minimumTransformWidth={1600} />
    </motion.div>
  </section>;
}