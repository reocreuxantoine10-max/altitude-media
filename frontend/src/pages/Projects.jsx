import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import useCms from "@/hooks/useCms";
import usePageMeta from "@/hooks/usePageMeta";
import ProjectFilters from "@/components/site/ProjectFilters";
import ProjectGuideLine from "@/components/site/ProjectGuideLine";
import ScrollProjectCard from "@/components/site/ScrollProjectCard";
import ScrollVideoCard from "@/components/site/ScrollVideoCard";
import { showcaseVideos } from "@/data/showcaseVideos";

const positions = [
  "md:absolute md:left-[3%] md:top-0 md:w-[31%]",
  "md:absolute md:right-[4%] md:top-[27%] md:w-[29%]",
  "md:absolute md:left-[17%] md:top-[49%] md:w-[27%]",
  "md:absolute md:right-[12%] md:top-[70%] md:w-[32%]",
];

const guideLines = [
  { position: "left-[18.5%]", range: [0, 0.06] },
  { position: "left-[81.5%]", range: [0.15, 0.25] },
  { position: "left-[30.5%]", range: [0.37, 0.47] },
  { position: "left-[72%]", range: [0.58, 0.68] },
];

export default function Projects() {
  usePageMeta("Projets", "Films de marque, vidéos et photographies par Altitude Media.");
  const sectionRef = useRef(null);
  const cardsRef = useRef(null);
  const [category, setCategory] = useState("All");
  const { data, loading } = useCms("Project");
  const items = [...showcaseVideos.map((video) => ({ ...video, category: "Commercial", isVideo: true })), ...data];
  const projects = category === "All" ? items : items.filter((item) => item.category === category);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const { scrollYProgress: firstCardProgress } = useScroll({ target: cardsRef, offset: ["start 60%", "start 40%"] });
  const headerOpacity = useTransform(firstCardProgress, [0, 1], [1, 0]);
  const galleryHeight = `${Math.max(225, projects.length * 125)}svh`;
  const handleCategoryChange = (nextCategory) => {
    if (nextCategory === category) return;
    setCategory(nextCategory);
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return <section ref={sectionRef} className="relative bg-project text-background">
    <div className="absolute inset-x-0 top-3 z-40 h-0 md:pointer-events-none md:absolute md:bottom-6 md:top-0 md:h-auto md:py-0">
      <div className="flex justify-center md:sticky md:top-[calc(100svh-4rem)]"><ProjectFilters active={category} onChange={handleCategoryChange} /></div>
    </div>

    <motion.header style={{ opacity: headerOpacity }} className="sticky top-0 z-10 flex h-[100svh] items-center justify-center px-3 text-center md:!opacity-100">
      <div className="w-full max-w-5xl max-md:translate-y-[calc(27px-15svh)]">
        <p className="mb-4 font-editorial text-xs">Nos projets</p>
        <h1 className="font-editorial text-[clamp(2.1rem,8vw,8rem)] font-semibold uppercase leading-[.82] tracking-[-.07em]">Faits pour être regardés.</h1>
      </div>
    </motion.header>

    <h2 className="sr-only">Projets sélectionnés</h2>

    <div className="pointer-events-none absolute inset-0 z-[15] hidden md:block" aria-hidden="true"><div className="sticky top-0 h-[100dvh] overflow-hidden lg:h-svh">{guideLines.slice(0, projects.length).map((line) => <ProjectGuideLine key={line.position} progress={scrollYProgress} {...line} />)}</div></div>

    <div ref={cardsRef} className="-mt-[30svh] h-0 md:hidden" aria-hidden="true" />
    {loading ? <div className="relative z-20 flex min-h-[50svh] items-center justify-center font-editorial text-xs md:-mt-[100svh] md:h-[225svh] md:min-h-0 md:pt-[100svh]">CHARGEMENT DES PROJETS…</div> : <AnimatePresence mode="wait" initial={false}><motion.div key={category} initial={{ y: "25vh" }} animate={{ y: 0 }} exit={{ y: "110vh" }} transition={{ duration: 0.42, ease: [0.4, 0, 1, 1] }} className="relative z-20 space-y-12 px-4 pb-16 pt-0 max-md:!h-auto md:-mt-[25svh] md:space-y-0 md:p-0" style={{ height: galleryHeight }}>{projects.map((project, index) => project.isVideo ? <ScrollVideoCard key={project.id} video={project} className={positions[index % positions.length]} /> : <ScrollProjectCard key={project.id} project={project} className={positions[index % positions.length]} />)}</motion.div></AnimatePresence>}
  </section>;
}
