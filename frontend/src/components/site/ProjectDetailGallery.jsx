import ProjectScrollGallery from "@/components/site/ProjectScrollGallery";

export default function ProjectDetailGallery({ project }) {
  return <section className="relative z-10 bg-background px-4 pb-20 pt-3 text-foreground md:px-3 md:pb-32">
    <div className="grid gap-8 border-t border-foreground/30 pt-3 md:grid-cols-12 md:gap-3">
      <p className="font-editorial text-xs uppercase md:col-span-3">À propos du projet</p>
      <div className="md:col-span-8 md:col-start-5">
        <p className="font-editorial text-[clamp(1.75rem,3.4vw,3.75rem)] leading-[1.02] tracking-[-.045em]">Un projet de {project.category?.toLowerCase()} conçu autour de son histoire, de son public et de son lieu. Altitude Media lui a donné vie grâce à la vidéo, à la photographie et à la direction artistique.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2 md:gap-12">
          <p className="font-editorial text-sm leading-[1.15]">La composition crée un dialogue équilibré entre les espaces intérieurs et le paysage. De larges ouvertures cadrent les vues, tandis qu’une palette sobre apporte chaleur et sérénité à chaque espace.</p>
          <p className="font-editorial text-sm leading-[1.15]">Une collaboration étroite entre architectes, ingénieurs et artisans a donné forme à l’idée initiale jusque dans les moindres détails. Le résultat allie solidité et confort au quotidien.</p>
        </div>
      </div>
    </div>
    <div className="mt-16 -mx-4 md:-mx-3 md:mt-36">
      <ProjectScrollGallery project={project} />
    </div>
  </section>;
}
