const additions = {
  "SVC-001": "Nous coordonnons la stratégie, la création et la production au sein d’une même équipe. Chaque étape est pensée pour livrer des contenus cohérents, soignés et prêts à diffuser.",
  "SVC-002": "Nous donnons forme à votre intention avec une production vidéo et photo adaptée à votre marque. Direction artistique, tournage et montage sont pensés ensemble pour raconter votre histoire.",
  "SVC-003": "Chaque projet commence par une compréhension attentive de votre activité et de votre public. Nous créons des contenus clairs et singuliers, conçus pour durer et renforcer votre image."
};

export default function ExpertiseSection({ services, children }) {
  return <section className="bg-complexity px-4 py-12 font-editorial text-foreground md:px-10 md:py-20">
    <h2 className="mb-10 max-w-xs text-3xl font-semibold leading-[.88] tracking-[-.06em] max-md:hidden">Des contenus à la hauteur de vos ambitions</h2>
    {children}
    {services.length > 0 && <div className="mt-12 max-md:hidden">
      {[...services].sort((a, b) => b.service_id.localeCompare(a.service_id)).map((service, index) => <article key={service.id} className="grid border-t border-foreground/10 pb-[30px] pt-5 md:grid-cols-[max-content_minmax(0,1fr)_50%]">
        <span className="text-xl font-medium leading-none text-electric">0{index + 1}</span>
        <h3 className="mt-3 text-xl font-medium leading-none md:ml-[30px] md:mt-0">{service.title}</h3>
        <p className="mt-4 max-w-3xl text-sm font-normal leading-normal tracking-normal md:mt-0">{service.description} {additions[service.service_id]}</p>
      </article>)}
    </div>}
  </section>;
}
