import usePageMeta from "@/hooks/usePageMeta";

const sections = [
  ["Notre engagement", "Altitude Media s’engage à proposer un site accessible au plus grand nombre, y compris aux personnes en situation de handicap."],
  ["Normes d’accessibilité", "Nous visons la conformité au niveau AA des Règles pour l’accessibilité des contenus Web (WCAG) 2.1 et continuons d’améliorer l’accessibilité et l’ergonomie du site."],
  ["Améliorations continues", "Nous réexaminons régulièrement les contenus, la navigation, les contrastes, l’utilisation au clavier et la compatibilité avec les technologies d’assistance."],
  ["Nous contacter", "Si vous rencontrez un obstacle d’accessibilité sur ce site, contactez-nous via la page Contact en décrivant le problème. Nous ferons notre possible pour vous fournir les informations ou le service dans un format accessible."],
];

export default function AccessibilityStatement() {
  usePageMeta("Déclaration d’accessibilité", "Découvrez les engagements d’Altitude Media en matière d’accessibilité.");

  return <main className="min-h-screen bg-surface text-foreground">
    <header className="flex flex-col gap-6 p-3">
      <p className="font-editorial text-xs uppercase">Accessibilité / Mise à jour : juillet 2026</p>
      <h1 className="max-w-[12ch] font-editorial text-[clamp(2.2rem,10.4vw,10rem)] font-semibold uppercase leading-[0.82] tracking-[-0.07em]">Déclaration d’accessibilité</h1>
    </header>

    <article className="px-3 pb-24 md:pb-32">
      <div className="border-t border-foreground">
        {sections.map(([title, body], index) => <section key={title} className="grid gap-6 border-b border-foreground py-6 md:grid-cols-12 md:gap-8 md:py-8">
          <p className="font-editorial text-xs md:col-span-2">0{index + 1}</p>
          <div className="max-w-4xl font-editorial text-xl font-normal leading-[1.15] tracking-[-0.025em] md:col-span-8 md:text-[clamp(1.5rem,2.6vw,2.75rem)]">
            <h2 className="mb-3 font-semibold">{title}</h2>
            <p>{body}</p>
          </div>
        </section>)}
      </div>
    </article>
  </main>;
}
