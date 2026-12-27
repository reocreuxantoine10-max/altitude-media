import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import AnimatedMetric from "@/components/site/AnimatedMetric";

const metrics = [["5+", "Années d’expérience"], ["100+", "Projets réalisés"], ["10", "Clients nous font confiance"]];
const VIDEO_START = 0.6;

export default function EditorialHero({ video, poster, children }) {
  const metricsRef = useRef(null);
  const heroRef = useRef(null);
  const imageSlotRef = useRef(null);
  const titleRef = useRef(null);
  const videoRef = useRef(null);
  const [metricsHeight, setMetricsHeight] = useState(48);
  const [playing, setPlaying] = useState(false);
  const [imageBounds, setImageBounds] = useState({ left: 0, top: 0, width: 0, height: 0, fullWidth: 0, fullHeight: 0, stacked: false });
  const { scrollY } = useScroll();
  const scrollDistance = window.innerHeight;
  const edgeOverscan = 10;
  const initialImageOffset = imageBounds.stacked ? 0 : imageBounds.height * 0.07;
  const imageLeft = useTransform(scrollY, [0, scrollDistance], [imageBounds.left + initialImageOffset, -edgeOverscan]);
  const imageTop = useTransform(scrollY, [0, scrollDistance], [imageBounds.top, -edgeOverscan]);
  const imageWidth = useTransform(scrollY, [0, scrollDistance], [imageBounds.width, imageBounds.fullWidth + edgeOverscan * 2]);
  const imageHeight = useTransform(scrollY, [0, scrollDistance], [imageBounds.height, imageBounds.fullHeight + edgeOverscan * 2]);
  const imageScale = useTransform(scrollY, [0, scrollDistance], [imageBounds.stacked ? 1 : 1.5, 1]);
  const leftX = useTransform(imageLeft, (left) => imageBounds.stacked ? 0 : left - imageBounds.left - initialImageOffset);
  const rightX = useTransform([imageLeft, imageWidth], ([left, width]) => imageBounds.stacked ? 0 : left + width - imageBounds.left - initialImageOffset - imageBounds.width);
  const imageRadius = useTransform(scrollY, [0, scrollDistance], [imageBounds.stacked ? 24 : 8, 0]);
  // On phones the growing video would cover the title, so the title leaves first.
  const titleOpacity = useTransform(scrollY, [0, scrollDistance * 0.18], [1, imageBounds.stacked ? 0 : 1]);
  const metricsHighlightOpacity = useTransform(scrollY, [0, scrollDistance * 0.7, scrollDistance], [0, 0, 1]);
  const heroHeight = `calc(100svh - ${metricsHeight}px)`;

  useLayoutEffect(() => {
    const elements = [metricsRef.current, heroRef.current, imageSlotRef.current];
    if (elements.some((element) => !element)) return;
    const updateLayout = () => {
      setMetricsHeight(metricsRef.current.offsetHeight);
      const full = { fullWidth: heroRef.current.offsetWidth, fullHeight: heroRef.current.offsetHeight };
      if (window.innerWidth < 768) {
        // Phones: the video opens large between the header (56px) and the title.
        const top = 68;
        setImageBounds({ left: 12, top, width: full.fullWidth - 24, height: Math.max(120, titleRef.current.offsetTop - top - 20), ...full, stacked: true });
        return;
      }
      let left = 0;
      let top = 0;
      let element = imageSlotRef.current;
      while (element && element !== heroRef.current) {
        left += element.offsetLeft;
        top += element.offsetTop;
        element = element.offsetParent;
      }
      setImageBounds({ left, top, width: imageSlotRef.current.offsetWidth, height: imageSlotRef.current.offsetHeight, ...full, stacked: false });
    };
    updateLayout();
    // The web font moves the words without resizing the slot, so measure again once it lands.
    let mounted = true;
    document.fonts.ready.then(() => { if (mounted) updateLayout(); });
    const observer = new ResizeObserver(updateLayout);
    elements.forEach((element) => observer.observe(element));
    return () => { mounted = false; observer.disconnect(); };
  }, []);

  useEffect(() => {
    const element = videoRef.current;
    if (!element) return;
    const freeze = () => { element.currentTime = VIDEO_START; };
    if (element.readyState >= 1) freeze();
    else element.addEventListener("loadedmetadata", freeze, { once: true });
    return () => element.removeEventListener("loadedmetadata", freeze);
  }, [video]);

  useEffect(() => {
    const element = videoRef.current;
    if (!element) return;
    const touch = window.matchMedia("(pointer: coarse)").matches;
    let active = touch || window.scrollY > 8;
    const start = () => {
      if (!active || document.visibilityState !== "visible") return;
      element.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    };
    const syncPlayback = () => {
      active = touch || window.scrollY > 8;
      if (active) {
        start();
      } else {
        element.pause();
        if (Math.abs(element.currentTime - VIDEO_START) > 0.1) element.currentTime = VIDEO_START;
        setPlaying(false);
      }
    };
    syncPlayback();
    element.addEventListener("loadeddata", start);
    element.addEventListener("canplay", start);
    window.addEventListener("pageshow", start);
    // iOS low power mode refuses autoplay until the first touch.
    window.addEventListener("touchend", start, { passive: true });
    document.addEventListener("visibilitychange", start);
    window.addEventListener("scroll", syncPlayback, { passive: true });
    return () => {
      window.removeEventListener("scroll", syncPlayback);
      window.removeEventListener("pageshow", start);
      window.removeEventListener("touchend", start);
      document.removeEventListener("visibilitychange", start);
      element.removeEventListener("loadeddata", start);
      element.removeEventListener("canplay", start);
    };
  }, [video]);

  return <div className="relative bg-surface">
    <div className="contents">
      <div ref={heroRef} className="sticky top-0 z-10 flex items-end overflow-hidden bg-surface px-4 pb-6 text-foreground md:px-10" style={{ height: heroHeight }}>
        <motion.h1 ref={titleRef} style={{ opacity: titleOpacity }} className="relative w-full font-editorial text-[12vw] font-semibold uppercase leading-[.9] tracking-[-.075em] md:text-[11vw]">
          <span className="relative flex items-center justify-center gap-[.08em]">
            <motion.span className="relative z-20" style={{ x: leftX }}>Nous</motion.span>
            <span ref={imageSlotRef} className="h-[.72em] w-[.96em] shrink-0 max-md:w-[.12em]" aria-hidden="true" />
            <motion.span className="relative z-20" style={{ x: rightX }}>Captons</motion.span>
          </span>
          <span className="flex whitespace-nowrap justify-center">
            <span className="relative z-20">L’attention.</span>
          </span>
        </motion.h1>
        <motion.span className="absolute z-30 block overflow-hidden" style={{ left: imageLeft, top: imageTop, width: imageWidth, height: imageHeight, borderRadius: imageRadius }}>
          <motion.span className="block h-full w-full" style={{ scale: imageScale }}>
            <video ref={videoRef} src={video} poster={poster} muted loop playsInline webkit-playsinline="true" preload="auto" disablePictureInPicture style={{ filter: playing || imageBounds.stacked ? "none" : "grayscale(1)", transition: "filter 700ms ease-out" }} className="pointer-events-none h-full w-full object-cover" />
          </motion.span>
        </motion.span>
      </div>
    </div>
    <div className="sticky z-20" style={{ top: heroHeight }}>
      <section ref={metricsRef} className="relative grid overflow-hidden border-t border-foreground/10 bg-background text-foreground md:h-[76px] md:grid-cols-4">
        <motion.div className="pointer-events-none absolute inset-0 bg-surface" style={{ opacity: metricsHighlightOpacity }} aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 z-10 hidden grid-cols-4 lg:grid" aria-hidden="true">{[0, 1, 2, 3].map((i) => <span key={i} className="border-l border-foreground/[0.06]" />)}</div>
        <div className="relative z-20 hidden lg:block" aria-hidden="true" />
        <div className="relative z-20 grid md:col-span-4 md:h-full lg:col-span-2 md:grid-cols-3">
          {metrics.map(([value, label], index) => <div key={label} className={`flex items-center justify-between border-b border-foreground/10 px-4 py-2.5 md:h-full md:flex-col md:items-start md:justify-center md:border-b-0 md:px-5 md:py-3 ${index > 0 ? "md:border-l md:border-foreground/10" : ""}`}><AnimatedMetric value={value} /><span className="block text-xs leading-tight text-foreground/60">{label}</span></div>)}
        </div>
        <div className="relative z-20 hidden h-16 w-full p-3 lg:block lg:h-full lg:p-4">
          


          
        </div>
      </section>
      {children}
    </div>
    <div className="h-[100svh]" aria-hidden="true" />
  </div>;
}
