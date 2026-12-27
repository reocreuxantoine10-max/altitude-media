const photos = [
  { src: "/images/coulisses-tournage-interieur.jpg", alt: "Installation lumière pendant un tournage en intérieur", className: "md:col-span-5 md:row-span-2" },
  { src: "/images/equipement-video.jpg", alt: "Caméras et matériel de production vidéo", className: "md:col-span-3" },
  { src: "/images/tournage-sport.jpg", alt: "Caméra installée pour filmer une séance de sport", className: "md:col-span-4" },
  { src: "/images/montage-video.jpg", alt: "Montage vidéo en cours sur une station de travail", className: "md:col-span-4" },
];

export default function BehindTheScenes() {
  return <section className="bg-background px-4 py-14 text-foreground md:px-10 md:py-24">
    <div className="mb-8 flex items-end justify-between gap-6 md:mb-12">
      <div>
        <p className="mb-3 text-xs uppercase tracking-[.18em] text-foreground/50">Altitude Media · En coulisses</p>
        <h2 className="max-w-xl font-editorial text-4xl font-semibold leading-[.9] tracking-[-.06em] md:text-6xl">Le savoir-faire, sur le terrain.</h2>
      </div>
      <span className="hidden text-xs text-foreground/50 md:block">Tournage · Production · Montage</span>
    </div>
    <div className="grid grid-cols-2 gap-3 md:auto-rows-[240px] md:grid-cols-12 md:gap-4">
      {photos.map((photo) => <figure key={photo.src} className={`overflow-hidden rounded-xl bg-foreground/5 ${photo.className}`}>
        <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]" />
      </figure>)}
    </div>
  </section>;
}
