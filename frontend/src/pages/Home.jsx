import useCms from "@/hooks/useCms"; import usePageMeta from "@/hooks/usePageMeta";
import SelectedProjectsSection from "@/components/site/SelectedProjectsSection";
import EditorialHero from "@/components/site/EditorialHero";
import ConstructionGroupSection from "@/components/site/ConstructionGroupSection";
import ExpertiseSection from "@/components/site/ExpertiseSection";
import VideoShowcase from "@/components/site/VideoShowcase";
import ConfiguratorSection from "@/components/pricing/ConfiguratorSection";
import BehindTheScenes from "@/components/site/BehindTheScenes";
const HERO_VIDEO="https://base44.app/api/apps/6b302ffa403a03198ef52324/files/mp/public/6b302ffa403a03198ef52324/9151251b87fda756674343c03e9547ea_hero-video.mp4";
const ABOUT="https://base44.app/api/apps/6b302ffa403a03198ef52324/files/mp/public/6b302ffa403a03198ef52324/1456096bc6dbda09c032294fb362956a_activity-2.png";
export default function Home(){usePageMeta("Nous captons l’attention.","Vidéo, photographie et création de contenu par Altitude Media.");const {data:services=[]}=useCms("Service",null,"title",6);const {data:projects=[]}=useCms("Project",{featured:true},"-created_date",4);return <>
<EditorialHero video={HERO_VIDEO}>
  <ConstructionGroupSection image={ABOUT}/>
</EditorialHero>
<BehindTheScenes />
<div className="relative z-20">
<ExpertiseSection services={services}><VideoShowcase/></ExpertiseSection>
<ConfiguratorSection label="Tarifs" title="Payez selon vos besoins." intro="Choisissez vos vidéos, vos photos et le niveau de gestion de vos réseaux. Le devis mensuel estimatif évolue avec vos choix."/>
<SelectedProjectsSection/>
</div>
</>;}
