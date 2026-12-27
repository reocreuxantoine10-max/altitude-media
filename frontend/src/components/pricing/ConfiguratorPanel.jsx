import { useState } from "react";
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

  return <div className="border border-foreground/15 bg-background p-4 md:p-10" style={{ contain: "paint" }}>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10">
        <PriceSummary total={total} lines={lines} />
        <div>
          <PricingStep index="01" title="Vidéos">
            <QuantityRow title="Vidéos" description="Filmées, montées et prêtes à publier. Par lots de 2." unit={VIDEO_UNIT} value={videos} onChange={setVideos} min={2} step={2} />
          </PricingStep>
          <PricingStep index="02" title="Photos">
            <QuantityRow title="Photos" description="Photographiées et retouchées pour tous les formats. Par lots de 5." unit={PHOTO_UNIT} value={photos} onChange={setPhotos} min={5} step={5} />
          </PricingStep>
          <PricingStep index="03" title="Gestion des réseaux">
            <TierSelector options={tiers} value={tier} onChange={setTier} />
          </PricingStep>
          <PricingStep index="04" title="Caméra">
            <ToggleRow title="Tournage à l’iPhone" description="Tournage au téléphone plutôt qu’avec notre caméra. Le budget baisse de 35 %." value={iphone} onChange={(next) => { setIphone(next); if (next) setAiContent(false); }} />
          </PricingStep>
          <PricingStep index="05" title="Contenu">
            <ToggleRow title="Contenu 100 % généré par IA" description="Visuels créés par IA plutôt qu’issus d’un tournage. Le budget baisse de 50 %." value={aiContent} onChange={(next) => { setAiContent(next); if (next) setIphone(false); }} />
          </PricingStep>
        </div>
      </div>
      <p className="mt-8 border-t border-foreground/10 pt-5 text-xs leading-relaxed text-foreground/40">Altitude Media · Forfait mensuel sans engagement de longue durée. Plus vous ajoutez de vidéos et de photos, plus le prix unitaire baisse : −10 % dès 5 contenus, −20 % dès 10.</p>
  </div>;
}
