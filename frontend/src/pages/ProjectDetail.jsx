import { useParams } from "react-router-dom";
import useCms from "@/hooks/useCms";
import usePageMeta from "@/hooks/usePageMeta";
import ProjectDetailHero from "@/components/site/ProjectDetailHero";
import ProjectDetailCover from "@/components/site/ProjectDetailCover";
import ProjectDetailGallery from "@/components/site/ProjectDetailGallery";
import ProjectDetailTestimonial from "@/components/site/ProjectDetailTestimonial";

export default function ProjectDetail() {
  const { slug } = useParams();
  const { data, loading } = useCms("Project", { slug }, "title", 1);
  const project = data[0];
  usePageMeta(project?.title || "Project", project?.description || "Altitude Media project case study.");

  if (loading) return <div className="flex min-h-svh items-center justify-center bg-project font-editorial text-xs uppercase text-background">Loading structure…</div>;
  if (!project) return <div className="flex min-h-svh items-center justify-center font-editorial text-sm">Project not found</div>;

  return <>
    <ProjectDetailHero project={project} />
    <ProjectDetailCover project={project} />
    <ProjectDetailGallery project={project} />
    <ProjectDetailTestimonial text={project.testimonial_text} />
  </>;
}
