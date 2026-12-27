import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Image } from "@/components/ui/image";
import useCms from "@/hooks/useCms";
import ProjectMenuPreview from "@/components/site/ProjectMenuPreview";

const links = [["Accueil", "/"], ["Projets", "/projects"], ["Tarifs", "/pricing"], ["Contact", "/contact"]];
export default function Header({ onExpandedChange }) {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [desktopHover, setDesktopHover] = useState(() => window.matchMedia("(min-width: 1024px)").matches);
  const { data: projects } = useCms("Project", null, "-created_date", 50);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const syncHoverMode = () => {
      setDesktopHover(media.matches);
      if (!media.matches) setHovered(false);
    };
    media.addEventListener("change", syncHoverMode);
    return () => media.removeEventListener("change", syncHoverMode);
  }, []);

  const expanded = open || (desktopHover && hovered);
  const handleEnter = () => {if (!desktopHover) return;setHovered(true);if (!open) onExpandedChange("preview");};
  const handleLeave = () => {if (!desktopHover) return;setHovered(false);if (!open) onExpandedChange("collapsed");};
  const closeMenu = () => {setOpen(false);onExpandedChange(desktopHover && hovered ? "preview" : "collapsed");};
  const toggleMenu = () => {const nextOpen = !open;setOpen(nextOpen);onExpandedChange(nextOpen ? "menu" : desktopHover && hovered ? "preview" : "collapsed");};

  return <header onMouseEnter={handleEnter} onMouseLeave={handleLeave} className={`group/sidebar fixed inset-y-0 left-0 z-50 overflow-hidden bg-foreground text-background sidebar-reveal-duration transition-[width] ${expanded ? "w-[220px]" : "w-11"}`}>
    <div className="flex h-full flex-col items-start gap-1 px-1 py-1">
      <Link to="/" onClick={closeMenu} aria-label="Accueil Altitude Media" className="flex h-9 w-full cursor-pointer items-center gap-2 overflow-hidden">
        <Image src="https://base44.app/api/apps/6b302ffa403a03198ef52324/files/mp/public/6b302ffa403a03198ef52324/5f95a7dc22e00a0b62ffe45dea90db0a_logo-mark.png" alt="" className={`h-9 w-9 shrink-0 bg-transparent invert transition-transform sidebar-reveal-duration ${expanded ? "rotate-90" : "rotate-0"}`} fittingType="fit" />
        <span className={`relative right-1 ml-auto mr-2 flex h-9 shrink-0 items-center whitespace-nowrap font-editorial text-[19px] font-bold leading-none tracking-[-0.04em] text-background transition-[opacity,transform] sidebar-reveal-duration ease-out ${expanded ? "translate-x-0 opacity-100" : "translate-x-2 opacity-0"}`}>ALTITUDE MEDIA</span>
      </Link>
      <button aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={open} onClick={toggleMenu} className={`group/menu relative grid h-9 shrink-0 place-items-center overflow-hidden rounded bg-background/20 transition-[width,background-color] sidebar-reveal-duration hover:bg-background/30 ${expanded ? "w-full" : "w-9"}`}>
        <Menu className={`absolute h-5 transition-[width,opacity,transform] sidebar-reveal-duration ${open ? "w-[60px] rotate-90 opacity-0" : expanded ? "w-[60px] rotate-0 opacity-100" : "w-5 rotate-0 opacity-100"}`} />
        <X className={`absolute h-5 w-[60px] transition-[opacity,transform] sidebar-reveal-duration ${open ? "rotate-0 opacity-100" : "-rotate-90 opacity-0"}`} />
      </button>
      <div className="min-h-0 w-full flex-1 overflow-y-auto overflow-x-hidden [scrollbar-width:thin]">
        <div className={`grid w-full transition-[grid-template-rows,opacity] sidebar-reveal-duration ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
          <div className="min-h-0 overflow-hidden">
            <nav aria-label="Menu principal" className="grid pt-3">{links.map(([label, path]) => {
              const isActive = location.pathname === path;
              return <Link onClick={closeMenu} key={path} to={path} aria-current={isActive ? "page" : undefined} className={`flex items-center border-b border-background/20 px-1 py-1.5 tracking-normal transition-[background-color,padding] duration-300 last:border-b-0 hover:bg-background/10 hover:pl-2 [font-family:'Archivo',_ui-sans-serif,_system-ui,_sans-serif] text-sm ${isActive ? "font-bold" : "font-normal"}`}>{label}</Link>;
            })}</nav>
            <Link onClick={closeMenu} to="/contact?type=quote" className="group relative flex min-h-9 overflow-hidden rounded-full bg-electric text-xs text-primary-foreground">
              <span className="absolute inset-0 flex items-center justify-center px-5 transition-[transform,opacity] duration-700 ease-in-out group-hover:translate-y-[calc(100%+3px)] group-hover:opacity-0">Demander un devis</span>
              <span className="absolute inset-0 flex -translate-y-[calc(100%+3px)] items-center justify-center px-5 transition-transform duration-700 ease-in-out group-hover:translate-y-0" aria-hidden="true"><span className="quote-typewriter">Demander un devis</span></span>
            </Link>
          </div>
        </div>
        <nav aria-label="Aperçu des projets" className={`grid w-full auto-rows-max content-start gap-1 ${open ? "pt-1" : ""}`}>{projects.map((project) => <ProjectMenuPreview key={project.id} project={project} expanded={expanded} onNavigate={closeMenu} />)}</nav>
      </div>
    </div>
  </header>;
}