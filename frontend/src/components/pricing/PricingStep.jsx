export default function PricingStep({ title, children }) {
  return <div className="border-b border-foreground/10 py-7">
    <h3 className="text-xl font-semibold leading-tight tracking-[-0.02em] text-foreground">{title}</h3>
    {children}
  </div>;
}
