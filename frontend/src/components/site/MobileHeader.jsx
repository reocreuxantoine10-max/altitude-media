import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";

const links = [
  { label: "Accueil", path: "/" },
  { label: "Projets", path: "/projects" },
  { label: "Tarifs", path: "/pricing" },
  { label: "Contact", path: "/contact" },
];

const LOGO = "https://base44.app/api/apps/6b302ffa403a03198ef52324/files/mp/public/6b302ffa403a03198ef52324/5f95a7dc22e00a0b62ffe45dea90db0a_logo-mark.png";

export default function MobileHeader() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const reduceMotion = useReducedMotion();
  const closed = reduceMotion ? { opacity: 0 } : { clipPath: "circle(20px at calc(100% - 36px) 28px)", opacity: 0 };
  const opened = reduceMotion ? { opacity: 1 } : { clipPath: "circle(150% at calc(100% - 36px) 28px)", opacity: 1 };

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [open]);

  return <>
    <div className="fixed inset-x-0 top-0 z-[70] flex h-14 items-center justify-between material px-4 lg:hidden">
      <Link to="/" aria-label="Accueil Altitude Media" className="flex items-center gap-2">
        <Image src={LOGO} alt="" className="h-7 w-7 shrink-0 bg-transparent" fittingType="fit" />
        <span className="font-editorial text-[13px] font-bold uppercase leading-none tracking-[-0.02em]">Altitude Media</span>
      </Link>
      <button type="button" onClick={() => setOpen(true)} aria-label="Ouvrir le menu" aria-expanded={open} className="pressable flex h-11 w-11 items-center justify-center rounded-full bg-foreground/[0.06] text-foreground">
        <Menu className="h-5 w-5" strokeWidth={1.5} />
      </button>
    </div>

    <AnimatePresence>
      {open && <motion.div key="mobile-menu" initial={closed} animate={opened} exit={closed} transition={{ duration: reduceMotion ? 0.2 : 0.5, ease: [0.32, 0.72, 0, 1], opacity: { duration: 0.15 } }} className="fixed inset-0 z-[90] flex flex-col bg-foreground text-background lg:hidden">
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-background/15 px-4">
          <span className="font-editorial text-[13px] font-bold uppercase leading-none tracking-[-0.02em]">Altitude Media</span>
          <button type="button" onClick={() => setOpen(false)} aria-label="Fermer le menu" className="pressable flex h-11 w-11 items-center justify-center rounded-full bg-background/15">
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        <nav aria-label="Menu principal" className="flex-1 overflow-y-auto px-4">
          {links.map(({ label, path }, index) => {
            const isActive = path === "/" ? pathname === "/" : pathname.startsWith(path);
            return <motion.div key={path} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 + index * 0.05, duration: 0.3, ease: "easeOut" }}>
              <Link to={path} onClick={() => setOpen(false)} aria-current={isActive ? "page" : undefined} className="flex items-baseline justify-between gap-4 border-b border-background/15 py-5">
                <span className="flex items-baseline gap-3">
                  <span className={`font-editorial text-[2rem] font-semibold uppercase leading-none tracking-[-0.05em] ${isActive ? "text-background" : "text-background/70"}`}>{label}</span>
                </span>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-background/40" strokeWidth={1} />
              </Link>
            </motion.div>;
          })}
        </nav>

        <div className="shrink-0 space-y-4 border-t border-background/15 px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-5">
          <Link to="/contact?type=quote" onClick={() => setOpen(false)} className="pressable flex min-h-12 items-center justify-center rounded-full bg-electric px-6 font-editorial text-base font-medium text-primary-foreground">Demander un devis</Link>
          <div className="flex items-center justify-between font-editorial text-sm text-background/70">
            <a href="tel:+33768593384">07 68 59 33 84</a>
            <a href="mailto:contact@altitudemedia.fr">contact@altitudemedia.fr</a>
          </div>
        </div>
      </motion.div>}
    </AnimatePresence>
  </>;
}