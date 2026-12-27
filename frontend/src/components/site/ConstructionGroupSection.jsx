import { useEffect, useRef, useState } from "react";
import { Image } from "@/components/ui/image";

const details = [["Delivery", "Integrated Construction"], ["Sectors", "Commercial · Residential"], ["Standards", "ISO 9001 · ISO 45001"], ["Coverage", "Dublin · London"], ["Expertise", "Preconstruction · Delivery · Fit-out"]];

export default function ConstructionGroupSection({ image }) {
  const imageRef = useRef(null);
  const [ratio, setRatio] = useState(null);

  useEffect(() => {
    if (!image) return;
    const probe = new window.Image();
    probe.onload = () => {
      if (probe.naturalWidth && probe.naturalHeight) setRatio(`${probe.naturalWidth} / ${probe.naturalHeight}`);
    };
    probe.src = image;
  }, [image]);

  return <section id="about" className="relative grid border-t border-foreground/10 bg-background font-editorial lg:grid-cols-4">
    <div className="border-b border-foreground/10 p-4 md:p-6 lg:sticky lg:top-0 lg:h-fit lg:self-start lg:border-b-0 lg:p-10"><h2 className="max-w-xs font-semibold leading-[.88] tracking-[-.06em] text-[2rem] md:text-4xl"><span className="block">Une vision créative.</span><span className="block">Un impact réel.</span></h2></div>
    <div className="border-b border-foreground/10 p-4 md:p-6 lg:col-span-2 lg:border-b-0 lg:p-10">
      <p className="mb-8 max-w-2xl text-lg leading-snug text-foreground/80 md:text-xl md:leading-tight">Altitude Media aide les marques et les entreprises à construire une identité singulière. Vidéo, photographie, motion design et communication digitale : nous réunissons stratégie et créativité pour raconter votre histoire. De la première idée à la diffusion, nous créons des contenus qui captent l’attention et donnent envie d’en voir plus.</p>
      <div ref={imageRef} className="relative w-full overflow-hidden rounded-2xl" style={{ aspectRatio: ratio || "15 / 17" }}>
        <Image src={image} alt="" className="block h-full w-full" fittingType="cover" />
      </div>
    </div>
    <div className="max-lg:hidden p-6 lg:sticky lg:top-0 lg:h-fit lg:self-start lg:p-10">
      <dl className="text-[12px] leading-tight">{details.map(([term, value]) => null)}</dl>
    </div>
  </section>;
}