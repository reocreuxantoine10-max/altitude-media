import useCms from "@/hooks/useCms"; import usePageMeta from "@/hooks/usePageMeta";
import SelectedProjectsSection from "@/components/site/SelectedProjectsSection";
import EditorialHero from "@/components/site/EditorialHero";
import ConstructionGroupSection from "@/components/site/ConstructionGroupSection";
import ExpertiseSection from "@/components/site/ExpertiseSection";
import VideoShowcase from "@/components/site/VideoShowcase";
import ConfiguratorSection from "@/components/pricing/ConfiguratorSection";
// The video ends up full screen: 2160px on desktop, 1620px on phones.
const HERO_VIDEO=window.innerWidth<768?"/videos/hero-mobile.mp4":"/videos/hero.mp4";
const HERO_POSTER="/videos/hero.jpg";
export default function Home(){usePageMeta("Nous captons l’attention.","Vidéo, photographie et création de contenu par Altitude Media.");const {data:services=[]}=useCms("Service",null,"title",6);const {data:projects=[]}=useCms("Project",{featured:true},"-created_date",4);return <>
<EditorialHero video={HERO_VIDEO} poster={HERO_POSTER}>
  <ConstructionGroupSection />
</EditorialHero>
<div className="relative z-20">
<ExpertiseSection services={services}><VideoShowcase/></ExpertiseSection>
<ConfiguratorSection label="Tarifs" title="Payez selon vos besoins." intro="Dites-nous combien de vidéos et de photos il vous faut chaque mois. Le prix se met à jour tout de suite."/>
<SelectedProjectsSection/>
</div>
</>;}
