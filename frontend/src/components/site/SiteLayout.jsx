import { useState } from "react";
import Header from "@/components/site/Header";
import PageTransition from "@/components/site/PageTransition";
import GrainOverlay from "@/components/site/GrainOverlay";
import MobileHeader from "@/components/site/MobileHeader";

const panelOffsets = { collapsed: "44px", preview: "220px", menu: "220px" };

export default function SiteLayout() {
  const [panelState, setPanelState] = useState("collapsed");

  return <div
    className="min-h-screen overflow-x-clip bg-background pl-0 text-foreground sidebar-reveal-duration transition-[padding-left] lg:pl-[var(--site-offset)]"
    style={{ "--site-offset": panelOffsets[panelState] }}
  >
    <MobileHeader/>
    <div className="hidden lg:block">
      <Header onExpandedChange={setPanelState}/>
    </div>
    <PageTransition/>
    <GrainOverlay/>
  </div>;
}