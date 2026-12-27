const photos = [
  { src: "/images/coulisses-tournage-interieur.jpg", alt: "Installation lumière pendant un tournage en intérieur", className: "col-span-2 row-span-2" },
  { src: "/images/equipement-video.jpg", alt: "Caméras et matériel de production vidéo", className: "" },
  { src: "/images/tournage-sport.jpg", alt: "Caméra installée pour filmer une séance de sport", className: "" },
  { src: "/images/montage-video.jpg", alt: "Montage vidéo en cours sur une station de travail", className: "col-span-2" },
];

export default function ConstructionGroupSection() {

  return <section id="about" className="relative grid border-t border-foreground/10 bg-background font-editorial lg:grid-cols-4">
    <div className="border-b border-foreground/10 p-4 md:p-6 lg:sticky lg:top-0 lg:h-fit lg:self-start lg:border-b-0 lg:p-10"><h2 className="max-w-xs font-semibold leading-[.88] tracking-[-.06em] text-[2rem] md:text-4xl"><span className="block">Une vision créative.</span><span className="block">Un impact réel.</span></h2></div>
    <div className="border-b border-foreground/10 p-4 md:p-6 lg:col-span-3 lg:border-b-0 lg:p-10">
      <p className="mb-10 max-w-3xl text-lg leading-[1.45] text-foreground/80 md:text-2xl md:leading-[1.4] md:tracking-[-0.015em]">Altitude Media aide les marques et les entreprises à construire une identité singulière. Vidéo, photographie, motion design et communication digitale : nous réunissons stratégie et créativité pour raconter votre histoire. De la première idée à la diffusion, nous créons des contenus qui captent l’attention et donnent envie d’en voir plus.</p>
      <div className="grid aspect-[3/4] w-full grid-cols-2 grid-rows-4 gap-2 md:gap-3 lg:aspect-[16/9] lg:grid-cols-4 lg:grid-rows-2">
        {photos.map((photo) => <figure key={photo.src} className={`overflow-hidden rounded-[20px] bg-foreground/5 ${photo.className}`}>
          <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
        </figure>)}
      </div>
    </div>
  </section>;
}
