import ProjectScrollGallery from "@/components/site/ProjectScrollGallery";

export default function ProjectDetailGallery({ project }) {
  return <section className="relative z-10 bg-background px-4 pb-20 pt-3 text-foreground md:px-3 md:pb-32">
    <div className="grid gap-8 border-t border-foreground/30 pt-3 md:grid-cols-12 md:gap-3">
      <p className="font-editorial text-xs uppercase md:col-span-3">About the Project</p>
      <div className="md:col-span-8 md:col-start-5">
        <p className="font-editorial text-[clamp(1.75rem,3.4vw,3.75rem)] leading-[1.02] tracking-[-.045em]">A carefully crafted {project.category?.toLowerCase()} project shaped around its story, its audience and its location. Altitude Media brought the project to life through video, photography and creative direction.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2 md:gap-12">
          <p className="font-editorial text-sm leading-[1.15]">The design establishes a measured sequence between sheltered interiors and the surrounding landscape. Deep openings frame changing views, while a restrained palette gives each room warmth, clarity and a lasting sense of calm.</p>
          <p className="font-editorial text-sm leading-[1.15]">Close collaboration between architects, engineers and specialist trades carried the original idea through every junction. The completed building balances structural confidence with comfortable spaces made for daily life.</p>
        </div>
      </div>
    </div>
    <div className="mt-16 -mx-4 md:-mx-3 md:mt-36">
      <ProjectScrollGallery project={project} />
    </div>
  </section>;
}
