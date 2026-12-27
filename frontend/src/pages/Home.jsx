import useCms from "@/hooks/useCms"; import usePageMeta from "@/hooks/usePageMeta";
import SelectedProjectsSection from "@/components/site/SelectedProjectsSection";
import EditorialHero from "@/components/site/EditorialHero";
import ConstructionGroupSection from "@/components/site/ConstructionGroupSection";
import ExpertiseSection from "@/components/site/ExpertiseSection";
import VideoShowcase from "@/components/site/VideoShowcase";
import ConfiguratorSection from "@/components/pricing/ConfiguratorSection";
const HERO_VIDEO="/videos/hero.mp4";
const HERO_POSTER="/videos/hero.jpg";
export default function Home(){usePageMeta("Nous captons l’attention.","Vidéo, photographie et création de contenu par Altitude Media.");const {data:services=[]}=useCms("Service",null,"title",6);const {data:projects=[]}=useCms("Project",{featured:true},"-created_date",4);return <>
<EditorialHero video={HERO_VIDEO} poster={HERO_POSTER}>
  <ConstructionGroupSection />
</EditorialHero>
<div className="relative z-20">
<ExpertiseSection services={services}><VideoShowcase/></ExpertiseSection>
<ConfiguratorSection label="Tarifs" title="Payez selon vos besoins." intro="Choisissez vos vidéos, vos photos et le niveau de gestion de vos réseaux. Le devis mensuel estimatif évolue avec vos choix."/>
<SelectedProjectsSection/>
</div>
</>;}
