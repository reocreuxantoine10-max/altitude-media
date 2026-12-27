import { useEffect, useState } from "react";

export default function AnimatedMetric({ value, mobileCompact = false }) {
  const match = String(value).match(/^(\d+(?:\.\d+)?)(.*)$/);
  const target = Number(match?.[1] || 0);
  const suffix = match?.[2] || "";
  const decimals = match?.[1]?.split(".")[1]?.length || 0;
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCurrent(target);
      return;
    }
    let frame;
    let startedAt;
    const tick = (time) => {
      startedAt ??= time;
      const progress = Math.min((time - startedAt) / 1500, 1);
      setCurrent(target * (1 - Math.pow(1 - progress, 3)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target]);

  const displayed = decimals ? current.toFixed(decimals) : Math.round(current);
  return <b aria-label={String(value)} className={mobileCompact ? "block font-editorial text-sm font-normal leading-none md:text-[23.4px] md:font-medium" : "block font-editorial text-[23.4px] font-medium leading-none"}><span aria-hidden="true">{displayed}{suffix}</span></b>;
}