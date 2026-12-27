import { Phone, Mail } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import InquiryForm from "@/components/site/InquiryForm";
import usePageMeta from "@/hooks/usePageMeta";

const details = [
{ icon: Phone, label: "Téléphone", value: "07 68 59 33 84" },
{ icon: Mail, label: "E-mail", value: "contact@altitudemedia.fr" }];


export default function Contact() {
  usePageMeta("Contact et demandes de projet", "Parlons de votre projet avec Altitude Media.");
  const [params] = useSearchParams();
  const type = params.get("type") === "quote" ? "Devis" : "Contact";

  return <section className="min-h-screen bg-surface font-editorial text-foreground">
    <header className="flex min-h-[43.2svh] flex-col gap-3 border-b border-foreground/40 bg-surface px-4 pb-3 pt-4 md:px-3 md:pt-3">
      <div className="flex items-start justify-between border-t border-foreground/40 pt-3 text-xs">
        <p>Contact</p>
        <p className="text-right text-foreground/50">Dublin, Irlande<br />53.3498° N / 6.2603° W</p>
      </div>
      <h1 className="max-w-[12ch] text-[clamp(4rem,11vw,10rem)] font-bold leading-[.82] tracking-[-.075em]">DONNONS VIE<br />À VOTRE PROJET</h1>
    </header>

    <div className="grid border-b border-foreground/30 lg:grid-cols-2">
      <div className="border-b border-foreground/30 px-4 pb-3 md:px-3 lg:border-b-0 lg:border-r">
        <p className="mb-20 text-xs hidden">Parlons de votre projet</p>
        <div className="grid">
          {details.map(({ icon: Icon, label, value }) => <div key={label} className="grid grid-cols-[1fr_2fr] items-start border-b border-foreground/30 py-3 text-sm last:border-b-0">
            <p className="flex items-center gap-2"><Icon className="h-3.5 w-3.5" />{label}</p>
            <p>{value}</p>
          </div>)}
        </div>
      </div>

      







      
    </div>
  </section>;
}
