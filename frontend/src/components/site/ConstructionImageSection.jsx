import { useEffect, useRef } from "react";
import { Image } from "@/components/ui/image";

export default function ConstructionImageSection({ projects = [], children }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const contentRef = useRef(null);
  const contentSpacerRef = useRef(null);
  const parallaxRefs = useRef([]);
  const images = projects.flatMap((project) => project.image_gallery?.filter(Boolean) || []);
  const gallery = [
    images[0],
    images[1],
    "https://base44.app/api/apps/6b302ffa403a03198ef52324/files/mp/public/6b302ffa403a03198ef52324/10a6ec1942c9e501851797eb3e4b7388_activity-5.jpg",
    images[13],
  ];

  useEffect(() => {
    const updateTrack = () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;
      const scrollUnits = Math.max(gallery.length - 1.5, 0);
      const distance = Math.max(scrollUnits * window.innerHeight, 1);
      const scrolled = Math.max(-section.getBoundingClientRect().top, 0);
      const progress = Math.min(scrolled / distance, 1);
      const content = contentRef.current;
      const interactionsEnabled = scrolled >= distance;
      if (content && content.dataset.interactive !== String(interactionsEnabled)) {
        content.dataset.interactive = String(interactionsEnabled);
        content.style.pointerEvents = interactionsEnabled ? "auto" : "none";
        content.inert = !interactionsEnabled;
      }
      const maxOffset = scrollUnits * window.innerWidth * (2 / 3);
      track.style.transform = `translate3d(${-progress * maxOffset}px, 0, 0)`;
      parallaxRefs.current.forEach((layer, index) => {
        if (!layer) return;
        const position = Math.min(Math.max(index - progress * scrollUnits, -1), 1);
        layer.style.transform = `translate3d(${-position * window.innerWidth * 0.05}px, 0, 0)`;
      });
    };
    updateTrack();
    window.addEventListener("scroll", updateTrack, { passive: true });
    window.addEventListener("resize", updateTrack);
    return () => {
      window.removeEventListener("scroll", updateTrack);
      window.removeEventListener("resize", updateTrack);
    };
  }, [gallery.length]);

  useEffect(() => {
    const content = contentRef.current;
    const spacer = contentSpacerRef.current;
    if (!content || !spacer) return;

    const syncHeight = () => {
      spacer.style.height = `${content.getBoundingClientRect().height}px`;
    };
    const observer = new ResizeObserver(syncHeight);
    observer.observe(content);
    syncHeight();
    return () => observer.disconnect();
  }, []);

  const scrollUnits = Math.max(gallery.length - 1.5, 0);

  return <section ref={sectionRef} className="relative bg-background">
    <div className="sticky top-0 z-10 h-[75svh] overflow-hidden">
      <div ref={trackRef} className="flex h-full w-max will-change-transform">
        {gallery.map((image, index) => <div key={image || index} className="h-full w-[66.666vw] shrink-0 overflow-hidden">
          <div ref={(node) => { parallaxRefs.current[index] = node; }} className="relative -left-[5vw] h-full w-[76.666vw] will-change-transform">
            <Image
              src={image}
              alt=""
              className="block h-full w-full"
              fittingType="fill"
            />
          </div>
        </div>)}
      </div>
    </div>
    <div className="relative z-[60]" style={{ height: `calc(${scrollUnits} * 100vh)` }}>
      <div className="sticky top-[75svh] h-0 overflow-visible">
        <div ref={contentRef} className="pointer-events-none bg-surface">{children}</div>
      </div>
    </div>
    <div ref={contentSpacerRef} aria-hidden="true" />
  </section>;
}