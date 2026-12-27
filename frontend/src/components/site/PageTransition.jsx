import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLocation, useOutlet } from "react-router-dom";
import Footer from "@/components/site/Footer";

export default function PageTransition() {
  const location = useLocation();
  const outlet = useOutlet();
  const reduceMotion = useReducedMotion();
  const isHome = location.pathname === "/";

  const enterTransition = {
    x: { duration: 0.528, ease: "linear", times: [0, 0.318, 1] },
    scale: { delay: 0.168, duration: 0.36, ease: "linear" },
  };
  const exitTransition = {
    x: { delay: 0.168, duration: 0.36, ease: "linear" },
    scale: { duration: 0.168, ease: "linear" },
  };

  return <div className="grid min-w-0 overflow-x-clip bg-project">
    <AnimatePresence initial={false} mode="sync">
      <motion.div
        key={location.pathname}
        data-page-transition
        className={`min-w-0 origin-top-right bg-background will-change-transform [grid-area:1/1] ${isHome ? "" : "max-lg:pt-14"}`}
        initial={reduceMotion ? { x: 0, scale: 1 } : { x: "calc(-100% - 12px)", scale: 0.7 }}
        animate={reduceMotion ? { x: 0, scale: 1 } : { x: ["calc(-100% - 12px)", "calc(-70% - 12px)", "0%"], scale: 1, transition: enterTransition }}
        exit={reduceMotion ? { x: 0, scale: 1 } : { x: "calc(70% + 12px)", scale: 0.7, transition: exitTransition }}
      >
        <main>{outlet}</main>
        <Footer/>
      </motion.div>
    </AnimatePresence>
  </div>;
}