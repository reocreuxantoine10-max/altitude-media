import { useLocation } from "react-router-dom";
import usePageMeta from "@/hooks/usePageMeta";

export default function Legal() {
  const isPrivacy = useLocation().pathname.includes("privacy");
  const title = isPrivacy ? "Privacy Policy" : "Terms of Use";
  usePageMeta(title, `${title} for Altitude Media.`);

  const paragraphs = [
    isPrivacy
      ? "We collect information you submit through project, contact, and career forms solely to respond to your enquiry and manage our relationship with you."
      : "This website provides general information about Altitude Media, its capabilities and completed work. Content is provided in good faith and may change without notice.",
    "Information is retained only as long as necessary for its stated purpose and protected using appropriate organisational and technical controls. To request access, correction or deletion, contact contact@altitudemedia.fr.",
    "By using this website, you agree not to misuse its content, disrupt its operation, or reproduce proprietary project material without written permission.",
  ];

  return <main className="min-h-screen bg-surface text-foreground">
    <header className="flex flex-col gap-6 p-3">
      <p className="font-editorial text-xs uppercase">Legal / Updated July 2026</p>
      <h1 className="max-w-[12ch] font-editorial text-[clamp(3rem,11.5vw,10rem)] font-semibold uppercase leading-[0.82] tracking-[-0.07em]">{title}</h1>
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
