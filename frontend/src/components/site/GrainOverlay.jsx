const noise = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E\")";

// Black specks only: visible on light sections, and black stays truly black.
export default function GrainOverlay() {
  return <div
    aria-hidden="true"
    className="pointer-events-none fixed inset-0 z-[80] opacity-[0.05]"
    style={{ backgroundImage: noise, backgroundSize: "160px 160px" }}
  />;
}