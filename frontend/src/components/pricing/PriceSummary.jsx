export default function PriceSummary({ lines }) {
  return <div className="pt-7">
    <h3 className="text-xl font-semibold leading-tight tracking-[-0.02em] text-foreground">Détail de l’estimation</h3>
    <ul className="mt-4 grid gap-3 text-sm">
      {lines.map((line) => <li key={line.label} className="flex items-baseline justify-between gap-4">
        <span className="text-foreground/60">{line.label}</span>
        <span className="whitespace-nowrap text-foreground tabular-nums">{line.amount < 0 ? `−${-line.amount}` : line.amount} €</span>
      </li>)}
    </ul>
    <p className="mt-6 text-sm leading-relaxed text-foreground/60">Estimation indicative, sans engagement. Chaque projet est confirmé avant son lancement. Plus vous ajoutez de contenus, plus le prix unitaire baisse : −10 % dès 5 contenus, −20 % dès 10.</p>
  </div>;
}
