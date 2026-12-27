import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { Image } from "@/components/ui/image";
import { ArrowUpRight } from "lucide-react";

export default function ScrollProjectCard({ project, className = "" }) {
  const cardRef = useRef(null);
  const articleRef = useRef(null);
  const imageRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start start", "end start"]
  });
  const scale = useTransform(scrollYProgress, (progress) => {
    const trackHeight = cardRef.current?.offsetHeight || 1;
    const articleHeight = articleRef.current?.offsetHeight || 0;
    const pinnedProgress = Math.max(0.05, (trackHeight - articleHeight) / trackHeight);
    return Math.max(0, 1 - progress / pinnedProgress);
  });
  const { scrollYProgress: imageScrollProgress } = useScroll({
    target: imageRef,
    offset: ["start end", "end start"]
  });
  const imageY = useTransform(imageScrollProgress, [0, 1], ["-8%", "8%"]);
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const smoothX = useSpring(cursorX, { stiffness: 180, damping: 24, mass: 0.4 });
  const smoothY = useSpring(cursorY, { stiffness: 180, damping: 24, mass: 0.4 });

  const moveButton = (event) => {
    const bounds = imageRef.current?.getBoundingClientRect();
    if (!bounds) return;
    const buttonRadius = 36;
    const radiusX = Math.min(buttonRadius, bounds.width / 2);
    const radiusY = Math.min(buttonRadius, bounds.height / 2);
    const nextX = Math.min(Math.max(event.clientX - bounds.left, radiusX), bounds.width - radiusX);
    const nextY = Math.min(Math.max(event.clientY - bounds.top, radiusY), bounds.height - radiusY);
    if (event.type === "pointerenter") {
      smoothX.set(nextX);
      smoothY.set(nextY);
    }
    cursorX.set(nextX);
    cursorY.set(nextY);
  };

  return <div ref={cardRef} className={`${className} md:h-[150svh]`}>
    <motion.article ref={articleRef} style={{ scale, transformOrigin: "top center" }} className="max-md:!transform-none md:sticky md:top-0">
    <Link to={`/projects/${project.slug}`} className="group block" onPointerEnter={moveButton} onPointerMove={moveButton}>
      <div ref={imageRef} className="group/image relative aspect-[3/4] w-full">
        <div className="absolute inset-0 overflow-hidden rounded-[5px]">
          <motion.div style={{ y: imageY }} className="absolute inset-x-0 -top-[5%] h-[110%] max-md:!transform-none">
            <Image src={project.preview_image || project.image_gallery?.[0]} alt="" className="h-full w-full transition-transform duration-700 ease-out group-hover/image:scale-105" fittingType="fill" />
          </motion.div>
          <span className="absolute inset-0 bg-black/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />
        </div>
        <motion.span style={{ left: smoothX, top: smoothY }} className="pointer-events-none absolute flex h-[4.5rem] w-[4.5rem] -translate-x-1/2 -translate-y-1/2 items-center justify-center text-black" aria-hidden="true">
          <span className="absolute inset-0 rounded-full bg-white shadow-sm [clip-path:circle(0%_at_50%_50%)] transition-[clip-path,transform] duration-500 ease-out group-hover:scale-[1.6] group-hover:[clip-path:circle(100%_at_50%_50%)]" />
          <ArrowUpRight className="relative z-10 h-5 w-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" strokeLinecap="butt" strokeLinejoin="miter" />
        </motion.span>
      </div>
      <div className="pt-3 text-left font-editorial text-xs">
        <h3 className="font-medium leading-tight text-xl">{project.title}</h3>
        <p className="mt-1 leading-tight text-xs">{project.category}<br />{project.location}</p>
      </div>
    </Link>
    </motion.article>
  </div>;
}