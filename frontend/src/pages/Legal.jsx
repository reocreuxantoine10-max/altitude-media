import { useLocation } from "react-router-dom";
import usePageMeta from "@/hooks/usePageMeta";

export default function Legal() {
  const isPrivacy = useLocation().pathname.includes("privacy");
  const title = isPrivacy ? "Politique de confidentialité" : "Conditions d’utilisation";
  usePageMeta(title, `${title} for Altitude Media.`);

  const paragraphs = [
    isPrivacy
      ? "Nous recueillons les informations transmises via les formulaires de projet, de contact et de candidature uniquement pour répondre à votre demande et assurer le suivi de notre relation."
      : "Ce site présente Altitude Media, ses compétences et ses réalisations. Les contenus sont publiés de bonne foi et peuvent être modifiés à tout moment.",
    "Les informations sont conservées uniquement le temps nécessaire à leur traitement et protégées par des mesures adaptées. Pour demander leur accès, leur rectification ou leur suppression, écrivez à contact@altitudemedia.fr.",
    "En utilisant ce site, vous vous engagez à ne pas détourner ses contenus, perturber son fonctionnement ni reproduire des éléments de projets protégés sans autorisation écrite.",
  ];

  return <main className="min-h-screen bg-surface text-foreground">
    <header className="flex flex-col gap-6 p-3">
      <p className="font-editorial text-xs uppercase">Informations légales / Mise à jour : juillet 2026</p>
      <h1 className="max-w-[12ch] font-editorial text-[clamp(2.2rem,10.4vw,10rem)] font-semibold uppercase leading-[0.82] tracking-[-0.07em]">{title}</h1>
    </header>

    <article className="px-3 pb-24 md:pb-32">
      <div className="border-t border-foreground">
        {paragraphs.map((paragraph, index) => <section key={paragraph} className="grid gap-6 border-b border-foreground py-6 md:grid-cols-12 md:gap-8 md:py-8">
          <p className="font-editorial text-xs md:col-span-2">0{index + 1}</p>
          <p className="max-w-4xl font-editorial text-xl font-normal leading-[1.15] tracking-[-0.025em] md:col-span-8 md:text-[clamp(1.5rem,2.6vw,2.75rem)]">{paragraph}</p>
        </section>)}
      </div>
    </article>
  </main>;
}
