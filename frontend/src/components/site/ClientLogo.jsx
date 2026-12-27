import { Image } from "@/components/ui/image";

export default function ClientLogo({ name, image }) {
  if (image) return <div aria-label={`${name} logo`} className="relative h-14 w-14 shrink-0 overflow-hidden rounded-[5px] shadow-sm">
    <Image src={image} alt="" className="block h-full w-full bg-transparent [&>img]:bg-transparent" fittingType="fill" />
    <span className="pointer-events-none absolute inset-0 bg-logo-overlay/10" aria-hidden="true" />
  </div>;

  const hash = [...name].reduce((total, character) => total + character.charCodeAt(0), 0);
  const rise = 10 + (hash % 9);
  const offset = 7 + (hash % 6);
  const block = 8 + (hash % 5);

  return <div aria-label={`${name} logo`} className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[5px] bg-complexity text-foreground shadow-sm">
    <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
      <path d={`M7 ${37 - offset} L24 ${rise} L41 ${37 - offset}`} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x={20 - block / 2} y={23} width={block} height={block} rx="1" fill="currentColor" />
      <circle cx={34 - (hash % 7)} cy={34 + (hash % 4)} r="4" fill="currentColor" />
    </svg>
  </div>;
}