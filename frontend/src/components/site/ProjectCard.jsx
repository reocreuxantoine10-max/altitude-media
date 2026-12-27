import { Link } from "react-router-dom";
import { Image } from "@/components/ui/image";
import { ArrowUpRight } from "lucide-react";
export default function ProjectCard({project,tall=false}){const image=project.preview_image || project.image_gallery?.[0];return <Link to={`/projects/${project.slug}`} className="group relative block overflow-hidden bg-project text-background">
  <Image src={image} alt="" className={tall?'h-[640px] w-full':'h-[440px] w-full'} fittingType="fill"/>
  <div className="absolute inset-0 flex translate-y-full flex-col justify-end bg-electric/90 p-7 transition duration-500 group-hover:translate-y-0"><div className="mb-auto grid grid-cols-2 gap-4 border-t border-white/50 pt-4 font-mono text-xs uppercase"><span>{project.location}</span><span>{project.timeline}</span><span>Budget</span><span>{project.budget}</span></div><p className="font-mono text-xs uppercase">{project.category === "Commercial" ? "Publicité" : project.category}</p><h3 className="mt-2 flex items-end justify-between font-heading text-3xl font-black">{project.title}<ArrowUpRight/></h3></div>
  <div className="absolute bottom-0 inset-x-0 h-2 bg-electric"/></Link>}
