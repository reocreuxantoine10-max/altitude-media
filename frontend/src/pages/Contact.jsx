import { Phone, Mail } from "lucide-react";
import usePageMeta from "@/hooks/usePageMeta";

const details = [
{ icon: Phone, label: "Téléphone", value: "07 68 59 33 84", href: "tel:+33768593384" },
{ icon: Mail, label: "E-mail", value: "contact@altitudemedia.fr", href: "mailto:contact@altitudemedia.fr" }];


export default function Contact() {
  usePageMeta("Contact et demandes de projet", "Parlons de votre projet avec Altitude Media.");

  return <section className="min-h-screen bg-surface font-editorial text-foreground">
    <header className="flex min-h-[43.2svh] flex-col gap-3 justify-end bg-surface px-4 pb-8 pt-10 md:px-10 md:pb-12">
      <h1 className="text-[clamp(2.4rem,11vw,10rem)] font-bold leading-[.82] tracking-[-.075em]">DONNONS VIE<br />À VOTRE PROJET</h1>
    </header>

    <div className="grid grid-cols-1 gap-3 px-3 pb-16 lg:grid-cols-2 md:gap-4 md:px-10 md:pb-28">
      {details.map(({ icon: Icon, label, value, href }) => <a key={label} href={href} className="pressable flex min-w-0 items-center gap-3 rounded-[28px] bg-background p-4 sm:gap-4 sm:p-5 shadow-[0_1px_2px_rgba(10,18,50,.05),0_16px_40px_-20px_rgba(10,18,50,.18)] md:p-8">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-electric text-primary-foreground"><Icon className="h-5 w-5" strokeWidth={1.75} /></span>
        <span className="min-w-0"><span className="block text-sm text-foreground/60">{label}</span><span className="block break-words text-base font-semibold tracking-[-0.02em] min-[360px]:text-lg xl:text-2xl">{value}</span></span>
      </a>)}
    </div>
  </section>;
}
