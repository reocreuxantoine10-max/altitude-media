import usePageMeta from "@/hooks/usePageMeta";
import ConfiguratorSection from "@/components/pricing/ConfiguratorSection";

export default function Pricing() {
  usePageMeta("Tarifs et estimation", "Composez votre offre vidéo et photo et obtenez une estimation immédiate.");

  return <section className="min-h-screen bg-surface font-editorial text-foreground">
    <header className="border-b border-foreground/40 px-4 pb-6 pt-3 md:px-10">
      <div className="flex items-start justify-between border-t border-foreground/40 pt-3 text-xs">
        <p>Tarifs</p>
        <p className="text-right text-foreground/50">Vidéo : 80 € / unité<br />Photo : 15 € / unité</p>
      </div>
      <h1 className="mt-6 max-w-[18ch] text-[clamp(2.6rem,9vw,8rem)] font-bold uppercase leading-[.82] tracking-[-0.075em]">Payez selon vos besoins.</h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-foreground/50">Choisissez vos vidéos, vos photos et le niveau de gestion de vos réseaux. L’estimation mensuelle évolue avec vos choix.</p>
    </header>

    <ConfiguratorSection />

    <div className="flex flex-col gap-4 px-4 py-6 md:flex-row md:items-center md:justify-between md:px-10">
      <p className="text-sm text-foreground/50">Vous avez un autre besoin ? Envoyez-nous votre brief, nous vous proposerons un devis.</p>
      <p className="text-xs text-foreground/40">Tarifs mensuels, hors taxes · Altitude Media</p>
    </div>
  </section>;
}
