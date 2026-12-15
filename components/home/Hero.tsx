import Image from "next/image";
import { Button } from "@/components/ui/Button";

/** Hero : logo dominant, fond blanc bleuté, deux CTA. Aucun titre marketing, aucune photo. */
export function Hero() {
  return (
    <section aria-label="OGEP NETTOYAGE" className="relative isolate overflow-hidden max-md:flex max-md:min-h-[calc(100svh-4.25rem)] max-md:items-center bg-[radial-gradient(70%_60%_at_50%_38%,#ffffff_0%,#f3f9fc_55%,#e6f2f8_100%)]">
      <h1 className="sr-only">OGEP NETTOYAGE — Nettoyage, débarras et remise en état de logements à Orléans et dans le Loiret</h1>

      {/* lumières douces */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 -left-24 size-120 rounded-full bg-[radial-gradient(closest-side,rgb(35_169_187/.22),transparent)] md:[animation:drift_16s_ease-in-out_infinite]" />
        <div className="absolute -right-24 -bottom-32 size-136 rounded-full bg-[radial-gradient(closest-side,rgb(18_102_157/.16),transparent)] md:[animation:drift_20s_ease-in-out_infinite_reverse]" />
      </div>

      {/* formes géométriques inspirées du logo */}
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 size-full" viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" fill="none">
        <defs>
          <linearGradient id="hg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#23a9bb" /><stop offset="1" stopColor="#12669d" /></linearGradient>
        </defs>
        <g stroke="url(#hg)" strokeWidth="1.4" opacity=".5">
          <g style={{ transformOrigin: "190px 190px", animation: "spin-slow 140s linear infinite" }}>
            <rect className="hero-line" pathLength={1} x="70" y="70" width="240" height="240" transform="rotate(45 190 190)" style={{ animationDelay: ".2s" }} />
            <rect className="hero-line" pathLength={1} x="105" y="105" width="170" height="170" style={{ animationDelay: ".5s" }} />
          </g>
          <g style={{ transformOrigin: "1250px 570px", animation: "spin-rev 170s linear infinite" }}>
            <rect className="hero-line" pathLength={1} x="1100" y="420" width="300" height="300" transform="rotate(45 1250 570)" style={{ animationDelay: ".4s" }} />
            <rect className="hero-line" pathLength={1} x="1140" y="460" width="220" height="220" transform="rotate(20 1250 570)" style={{ animationDelay: ".7s" }} />
          </g>
          <path className="hero-line" pathLength={1} d="M0 640 L430 330 L560 400" style={{ animationDelay: ".6s" }} opacity=".7" />
          <path className="hero-line" pathLength={1} d="M1440 140 L1010 430 L900 372" style={{ animationDelay: ".9s" }} opacity=".7" />
        </g>
        {[[330, 120, 14], [1090, 200, 10], [250, 560, 9], [1180, 360, 16]].map(([x, y, s], i) => (
          <path key={i} d="M0 -1 L.22 -.22 L1 0 L.22 .22 L0 1 L-.22 .22 L-1 0 L-.22 -.22Z" fill="#23a9bb" transform={`translate(${x} ${y}) scale(${s})`} style={{ transformBox: "fill-box", transformOrigin: "center", animation: `twinkle ${3.6 + i * 0.7}s ease-in-out ${i * 0.6}s infinite` }} />
        ))}
      </svg>

      <div className="container-x flex w-full flex-col items-center pt-8 pb-28 text-center max-md:pb-32 md:pt-12 md:pb-28">
        <div className="hero-logo relative w-[min(86vw,34rem,calc((100svh-18rem)*1.056))] min-w-[15rem]" style={{ aspectRatio: "1172 / 1110", ["--logo" as string]: "url(/brand/logo-mask.webp)" }}>
          <Image src="/brand/logo-transparent.webp" alt="OGEP NETTOYAGE — Parce que la qualité est nécessaire" fill priority sizes="(min-width:640px) 544px, 86vw" className="object-contain" />
          <span aria-hidden="true" className="hero-shine" />
        </div>
        <div className="mt-6 flex w-full max-w-md flex-col items-stretch gap-3 sm:max-w-none sm:flex-row sm:items-center sm:justify-center md:mt-8">
          <div className="hero-cta"><Button href="/devis" icon="arrow" className="w-full sm:w-auto sm:min-w-56">Demander un devis</Button></div>
          <div className="hero-cta"><Button href="/prestations" variant="outline" className="w-full sm:w-auto sm:min-w-56">Découvrir nos prestations</Button></div>
        </div>
      </div>
    </section>
  );
}
