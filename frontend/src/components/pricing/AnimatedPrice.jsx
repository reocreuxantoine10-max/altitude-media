import { useEffect, useRef, useState } from "react";
import { animate } from "framer-motion";

export default function AnimatedPrice({ value, className = "" }) {
  const [display, setDisplay] = useState(value);
  const current = useRef(value);

  useEffect(() => {
    const controls = animate(current.current, value, {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        current.current = latest;
        setDisplay(latest);
      },
    });
    return () => controls.stop();
  }, [value]);

  return <span className={className}>{Math.round(display).toLocaleString("en-GB")}</span>;
}