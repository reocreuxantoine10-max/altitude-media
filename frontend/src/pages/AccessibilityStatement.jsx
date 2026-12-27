import usePageMeta from "@/hooks/usePageMeta";

const sections = [
  ["Our commitment", "Altitude Media is committed to providing a website that is accessible to the widest possible audience, including people with disabilities."],
  ["Accessibility standard", "We aim to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA and continue improving the usability and accessibility of this website."],
  ["Ongoing improvements", "We regularly review content, navigation, colour contrast, keyboard access, and compatibility with assistive technologies as part of our ongoing accessibility work."],
  ["Feedback", "If you experience an accessibility barrier while using this website, please contact us through the contact page and describe the issue. We will make reasonable efforts to provide the information or service in an accessible format."],
];

export default function AccessibilityStatement() {
  usePageMeta("Accessibility Statement", "Read Altitude Media's accessibility commitment.");

  return <main className="min-h-screen bg-surface text-foreground">
    <header className="flex flex-col gap-6 p-3">
      <p className="font-editorial text-xs uppercase">Accessibility / Updated July 2026</p>
      <h1 className="max-w-[12ch] font-editorial text-[clamp(3rem,11.5vw,10rem)] font-semibold uppercase leading-[0.82] tracking-[-0.07em]">Accessibility Statement</h1>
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
