import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import ProjectScrollImage from "@/components/site/ProjectScrollImage";

export default function ProjectScrollGallery({ project }) {
  const galleryRef = useRef(null);
  const images = project.image_gallery?.slice(0, 4) || [];
  const { scrollYProgress } = useScroll({ target: galleryRef, offset: ["start start", "end end"] });
  const progressHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const [activeIndex, setActiveIndex] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const nextIndex = Math.min(images.length - 1, Math.floor(latest * images.length));
    setActiveIndex((current) => current === nextIndex ? current : nextIndex);
  });

  if (!images.length) return null;

  return <div ref={galleryRef} className="relative h-[800svh] w-full">
    <div className="sticky top-14 h-svh w-full overflow-hidden bg-background lg:top-0">
      <p className="absolute left-3 top-3 z-50 font-editorial leading-none text-foreground text-3xl">{activeIndex + 1}/{images.length}</p>
      {images.map((image, index) => <ProjectScrollImage key={`${image}-${index}`} image={image} title={project.title} index={index} count={images.length} progress={scrollYProgress} />)}
      

      
    </div>
  </div>;
}