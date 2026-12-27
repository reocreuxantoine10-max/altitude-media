import { Link, useLocation } from "react-router-dom";
import { Image } from "@/components/ui/image";

export default function ProjectMenuPreview({ project, expanded, onNavigate }) {
  const { pathname } = useLocation();
  const image = project.preview_image || project.image_gallery?.[0];
  const isActive = pathname === `/projects/${project.slug}`;
  if (!image) return null;

  return <Link
    to={`/projects/${project.slug}`}
    onClick={onNavigate}
    aria-label={`Voir le projet ${project.title}`}
    className={`group/project block shrink-0 self-start sidebar-reveal-duration transition-[width] ${expanded ? "w-[212px]" : "w-9"}`}
  >
    <span className="block aspect-[3/4] w-full overflow-hidden rounded">
      <Image src={image} alt="" className={`h-full w-full transition-[transform,opacity] duration-300 lg:group-hover/project:scale-105 ${isActive ? "opacity-25" : "opacity-100"}`} fittingType="fill" />
    </span>
    <span className={`block overflow-hidden px-1 font-editorial text-xs leading-tight text-background sidebar-reveal-duration transition-all ${expanded ? "mt-1 max-h-10 opacity-100" : "max-h-0 opacity-0"}`}>
      {project.title}
    </span>
  </Link>;
}
