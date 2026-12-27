import usePageMeta from "@/hooks/usePageMeta";
import ConfiguratorSection from "@/components/pricing/ConfiguratorSection";

export default function Pricing() {
  usePageMeta("Pricing & Estimate", "Build your video and photo package and get an instant estimate.");

  return <section className="min-h-screen bg-surface font-editorial text-foreground">
    <header className="border-b border-foreground/40 px-4 pb-6 pt-3 md:px-10">
      <div className="flex items-start justify-between border-t border-foreground/40 pt-3 text-xs">
        <p>Pricing</p>
        <p className="text-right text-foreground/50">Video 80 € / unit<br />Photo 15 € / unit</p>
      </div>
      <h1 className="mt-6 max-w-[18ch] text-[clamp(2.6rem,9vw,8rem)] font-bold uppercase leading-[.82] tracking-[-0.075em]">Pay for what you need.</h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-foreground/50">Set your videos, your photos and the level of account management. The estimate is per month and follows as you scroll.</p>
    </header>

    <ConfiguratorSection />

    <div className="flex flex-col gap-4 px-4 py-6 md:flex-row md:items-center md:justify-between md:px-10">
      <p className="text-sm text-foreground/50">A mix we have not listed? Send the brief, we quote it.</p>
      <p className="text-xs text-foreground/40">Monthly prices, excluding VAT · Altitude Media</p>
    </div>
  </section>;
}