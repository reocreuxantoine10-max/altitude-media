import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import AnimatedPrice from "@/components/pricing/AnimatedPrice";
import PricingStage from "@/components/pricing/PricingStage";
import PriceSummary from "@/components/pricing/PriceSummary";
import PricingStep from "@/components/pricing/PricingStep";
import QuantityRow from "@/components/pricing/QuantityRow";
import TierSelector from "@/components/pricing/TierSelector";
import ToggleRow from "@/components/pricing/ToggleRow";

const VIDEO_UNIT = 80;
const PHOTO_UNIT = 15;
const TRAVEL = 30;
const IPHONE_RATE = 0.35;
const VOLUME_TIERS = [
  { min: 10, rate: 0.2 },
  { min: 5, rate: 0.1 },
];
const tiers = [
  { id: "none", label: "Aucune", price: 0, note: "Vous publiez vous-même." },
  { id: "classic", label: "Classique", price: 10, note: "Planification et publication mensuelles." },
  { id: "premium", label: "Premium", price: 20, note: "Assistance prioritaire et rapports." },
];

export default function ConfiguratorPanel() {
  const [videos, setVideos] = useState(2);
  const [photos, setPhotos] = useState(5);
  const [tier, setTier] = useState("classic");
  const [iphone, setIphone] = useState(false);
  const [aiContent, setAiContent] = useState(false);

  const videoAmount = videos * VIDEO_UNIT;
  const photoAmount = photos * PHOTO_UNIT;
  const tierPrice = tiers.find((option) => option.id === tier).price;
  const content = videoAmount + photoAmount;
  const volumeRate = VOLUME_TIERS.find((tierItem) => videos + photos >= tierItem.min)?.rate ?? 0;
  const volumeSaving = Math.round(content * volumeRate);
  const base = content - volumeSaving + tierPrice + TRAVEL;
  const iphoneSaving = iphone ? Math.round(base * IPHONE_RATE) : 0;
  const subtotal = base - iphoneSaving;
  const aiSaving = aiContent ? Math.round(subtotal * 0.5) : 0;
  const total = subtotal - aiSaving;
  const lines = [
    { label: `Vidéos (${videos} × ${VIDEO_UNIT} €)`, amount: videoAmount },
    { label: `Photos (${photos} × ${PHOTO_UNIT} €)`, amount: photoAmount },
    ...(volumeRate ? [{ label: `Remise sur volume (−${Math.round(volumeRate * 100)} %)`, amount: -volumeSaving }] : []),
    { label: "Gestion des réseaux", amount: tierPrice },
    { label: "Déplacements", amount: TRAVEL },
    ...(iphone ? [{ label: "Tournage à l’iPhone (−35 %)", amount: -iphoneSaving }] : []),
    ...(aiContent ? [{ label: "Contenu 100 % généré par IA (−50 %)", amount: -aiSaving }] : []),
  ];

  const stageConfig = useMemo(() => ({ videos, photos, tier, iphone, aiContent }), [videos, photos, tier, iphone, aiContent]);

  return <div className="rounded-[28px] bg-background shadow-[0_1px_2px_rgba(10,18,50,.05),0_24px_60px_-24px_rgba(10,18,50,.18)] lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)]">
    {/* Stays in view so every choice is seen changing the scene and the price. */}
    <div className="sticky top-14 z-10 overflow-hidden rounded-t-[28px] bg-gradient-to-b from-[#e9eefb] to-background lg:top-6 lg:self-start lg:rounded-[28px] lg:to-[#f6f8fd] [@media(max-height:560px)]:static">
      <PricingStage
        config={stageConfig}
        label={`Aperçu 3D de votre forfait : ${videos} vidéos et ${photos} photos par mois`}
        className="h-[34svh] max-h-[320px] min-h-[190px] w-full lg:h-[min(62svh,600px)] lg:max-h-none"
      />
      <div className="flex items-center justify-between gap-4 px-5 pb-4 lg:px-10 lg:pb-9">
        <div aria-live="polite" aria-atomic="true">
          <p className="flex items-baseline gap-1 text-foreground">
            <AnimatedPrice value={total} className="text-[2.75rem] font-semibold leading-none tracking-[-0.05em] tabular-nums lg:text-[5.5rem]" />
            <span className="text-xl font-medium lg:text-3xl">€</span>
            <span className="ml-1 text-sm text-foreground/60">par mois</span>
          </p>
        </div>
        <Link to="/contact?type=quote" className="pressable flex min-h-11 shrink-0 items-center rounded-full bg-electric px-6 text-sm font-medium text-primary-foreground hover:bg-electric/90">Parlons-en</Link>
      </div>
    </div>
    <div className="px-5 pb-6 lg:px-10 lg:pb-10">
      <PricingStep title="Vidéos">
        <QuantityRow title="Vidéos" description="Filmées, montées et prêtes à publier. Par lots de 2." unit={VIDEO_UNIT} value={videos} onChange={setVideos} min={2} step={2} />
      </PricingStep>
      <PricingStep title="Photos">
        <QuantityRow title="Photos" description="Photographiées et retouchées pour tous les formats. Par lots de 5." unit={PHOTO_UNIT} value={photos} onChange={setPhotos} min={5} step={5} />
      </PricingStep>
      <PricingStep title="Gestion des réseaux">
        <TierSelector options={tiers} value={tier} onChange={setTier} />
      </PricingStep>
      <PricingStep title="Tournage à l’iPhone">
        <ToggleRow title="Tournage à l’iPhone" description="Tournage au téléphone plutôt qu’avec notre caméra. Le budget baisse de 35 %." value={iphone} onChange={(next) => { setIphone(next); if (next) setAiContent(false); }} />
      </PricingStep>
      <PricingStep title="Contenu 100 % généré par IA">
        <ToggleRow title="Contenu 100 % généré par IA" description="Visuels créés par IA plutôt qu’issus d’un tournage. Le budget baisse de 50 %." value={aiContent} onChange={(next) => { setAiContent(next); if (next) setIphone(false); }} />
      </PricingStep>
      <PriceSummary lines={lines} />
    </div>
  </div>;
}
