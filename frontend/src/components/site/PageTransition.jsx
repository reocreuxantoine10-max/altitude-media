import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLocation, useOutlet } from "react-router-dom";
import Footer from "@/components/site/Footer";

export default function PageTransition() {
  const location = useLocation();
  const outlet = useOutlet();
  const reduceMotion = useReducedMotion();
  const isHome = location.pathname === "/";

  const smooth = { duration: 0.6, ease: [0.32, 0.72, 0, 1] };

  return <div className="grid min-w-0 overflow-x-clip bg-project">
    <AnimatePresence initial={false} mode="sync">
      <motion.div
        key={location.pathname}
        data-page-transition
        className={`min-w-0 origin-top-right bg-background will-change-transform [grid-area:1/1] ${isHome ? "" : "max-lg:pt-14"}`}
        initial={reduceMotion ? { opacity: 0 } : { x: "-100%", scale: 0.92 }}
        animate={reduceMotion ? { opacity: 1 } : { x: "0%", scale: 1, transition: smooth }}
        exit={reduceMotion ? { opacity: 0 } : { x: "30%", scale: 0.92, transition: smooth }}
      >
        <main>{outlet}</main>
        <Footer/>
      </motion.div>
    </AnimatePresence>
  </div>;
}