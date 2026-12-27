import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function ScrollVideoCard({ video, className = "" }) {
  const cardRef = useRef(null);
  const articleRef = useRef(null);
  const videoRef = useRef(null);
  useEffect(() => {
    const element = videoRef.current;
    if (!element) return;
    let isVisible = false;
    const start = () => {
      if (isVisible && document.visibilityState === "visible") element.play().catch(() => {});
    };
    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) {
        start();
      } else element.pause();
    }, { threshold: 0.15, rootMargin: "120px 0px" });
    observer.observe(element);
    element.addEventListener("loadeddata", start);
    document.addEventListener("visibilitychange", start);
    window.addEventListener("pageshow", start);
    return () => {
      observer.disconnect();
      element.removeEventListener("loadeddata", start);
      document.removeEventListener("visibilitychange", start);
      window.removeEventListener("pageshow", start);
    };
  }, [video.src]);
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

  return <div ref={cardRef} className={`${className} md:h-[150svh]`}>
    <motion.article ref={articleRef} style={{ scale, transformOrigin: "top center" }} className="max-md:!transform-none md:sticky md:top-0">
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[20px] bg-foreground/10">
        <video
          ref={videoRef}
          src={video.src}
          poster={video.poster}
          muted
          loop
          autoPlay
          playsInline
          webkit-playsinline="true"
          preload="metadata"
          disablePictureInPicture
          className="h-full w-full object-cover"
        />
      </div>
      <div className="pt-3 text-left font-editorial text-xs">
        <h3 className="font-medium leading-tight text-xl">{video.name}</h3>
        <p className="mt-1 leading-tight text-xs">Publicité</p>
      </div>
    </motion.article>
  </div>;
}
