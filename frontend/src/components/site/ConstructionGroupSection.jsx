const photos = [
  { src: "/images/coulisses-tournage-interieur.jpg", alt: "Installation lumière pendant un tournage en intérieur" },
  { src: "/images/equipement-video.jpg", alt: "Caméras et matériel de production vidéo" },
  { src: "/images/tournage-sport.jpg", alt: "Caméra installée pour filmer une séance de sport" },
  { src: "/images/montage-video.jpg", alt: "Montage vidéo en cours sur une station de travail" },
];

export default function ConstructionGroupSection() {
  return <section id="about" className="relative border-t border-foreground/10 bg-background font-editorial">
    <div className="grid gap-6 px-4 py-10 md:px-10 md:py-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
      <h2 className="text-[clamp(2rem,4.6vw,4.5rem)] font-semibold">Nous tournons, montons et publions vos contenus.</h2>
      <p className="max-w-2xl text-lg leading-[1.45] text-foreground/80 md:text-xl md:leading-[1.45] md:tracking-[-0.01em] lg:self-end">Vidéo, photo, motion design, réseaux sociaux : une seule équipe suit votre projet, de la première idée à la mise en ligne. Nous partons de votre activité et de vos clients, puis nous cherchons l’image qui les fera s’arrêter.</p>
    </div>
    {/* Edge to edge. The files are 9:16, so four across keeps them sharp and almost uncropped. */}
    <div className="grid grid-cols-2 gap-0.5 lg:grid-cols-4">
      {photos.map((photo) => <img key={photo.src} src={photo.src} alt={photo.alt} width="878" height="1560" loading="lazy" decoding="async" className="aspect-[4/5] h-auto w-full object-cover lg:aspect-[2/3]" />)}
    </div>
  </section>;
}
