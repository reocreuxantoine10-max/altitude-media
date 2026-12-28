import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

// Dragging left brings the next video forward.
const PLACES_PER_PIXEL = -1 / 130;

export default function PricingStage({ config, label, className = "" }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);
  const configRef = useRef(config);
  const samples = useRef([]);
  const reducedMotion = useReducedMotion();
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    configRef.current = config;
    sceneRef.current?.update(config);
  }, [config]);

  useEffect(() => {
    const wrap = wrapRef.current;
    let cancelled = false;
    let visible = false;
    const syncActive = () => sceneRef.current?.setActive(visible && document.visibilityState === "visible");
    const resizer = new ResizeObserver(() => sceneRef.current?.resize(wrap.clientWidth, wrap.clientHeight));

    // three.js is only downloaded when the visitor gets close to the prices.
    const loader = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      loader.disconnect();
      import("@/components/pricing/pricingScene").then(({ createPricingScene }) => {
        if (cancelled) return;
        sceneRef.current = createPricingScene(canvasRef.current, { reducedMotion });
        sceneRef.current.resize(wrap.clientWidth, wrap.clientHeight);
        sceneRef.current.update(configRef.current);
        syncActive();
        setStatus("ready");
      }).catch(() => { if (!cancelled) setStatus("failed"); });
    }, { rootMargin: "800px 0px" });
    const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; syncActive(); });

    loader.observe(wrap);
    visibility.observe(wrap);
    resizer.observe(wrap);
    document.addEventListener("visibilitychange", syncActive);
    return () => {
      cancelled = true;
      loader.disconnect();
      visibility.disconnect();
      resizer.disconnect();
      document.removeEventListener("visibilitychange", syncActive);
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, [reducedMotion]);

  const onPointerDown = (event) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    samples.current = [{ x: event.clientX, t: event.timeStamp }];
    sceneRef.current?.grab();
  };
  const onPointerMove = (event) => {
    const previous = samples.current.at(-1);
    if (!previous) return;
    sceneRef.current?.drag((event.clientX - previous.x) * PLACES_PER_PIXEL);
    samples.current = [...samples.current.slice(-4), { x: event.clientX, t: event.timeStamp }];
  };
  const onPointerEnd = (event) => {
    const [first] = samples.current;
    const last = samples.current.at(-1);
    if (!first) return;
    // A pause before letting go means the visitor placed it: no throw.
    const thrown = event.timeStamp - last.t < 80 && last.t > first.t;
    sceneRef.current?.release(thrown ? ((last.x - first.x) / (last.t - first.t)) * 1000 * PLACES_PER_PIXEL : 0);
    samples.current = [];
  };

  if (status === "failed") return <img src="/images/equipement-video.jpg" alt="Matériel de production vidéo" className={`object-cover ${className}`} />;

  return <div
    ref={wrapRef}
    role="img"
    aria-label={label}
    onPointerDown={onPointerDown}
    onPointerMove={onPointerMove}
    onPointerUp={onPointerEnd}
    onPointerCancel={onPointerEnd}
    className={`relative cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing ${className}`}
  >
    <canvas ref={canvasRef} className={`absolute inset-0 h-full w-full [mask-image:linear-gradient(#000_86%,transparent)] transition-opacity duration-700 ${status === "ready" ? "opacity-100" : "opacity-0"}`} />
  </div>;
}
