import { zones } from "@/lib/site";

/**
 * Carte SCHÉMATIQUE (non cartographique) : positions relatives réelles des villes, sans tuiles ni traceurs.
 * Projection équirectangulaire simple sur l'emprise du Loiret.
 */
const W = 520, H = 360, lon0 = 1.55, lon1 = 3.0, lat0 = 47.55, lat1 = 48.15;
const px = (lon: number) => 40 + ((lon - lon0) / (lon1 - lon0)) * (W - 80);
const py = (lat: number) => 30 + (1 - (lat - lat0) / (lat1 - lat0)) * (H - 60);

export function LoiretMap({ className }: { className?: string }) {
  const pts = zones.map((z) => ({ ...z, x: px(z.lon), y: py(z.lat) }));
  const label = (n: string) => (n === "Saint-Jean-le-Blanc" ? { dx: -14, dy: 28, a: "middle" as const } : n === "Orléans" ? { dx: -14, dy: -16, a: "middle" as const } : { dx: 0, dy: -18, a: "middle" as const });
  return (
    <figure className={className}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="map-t map-d" className="h-auto w-full">
        <title id="map-t">Carte schématique des zones d&apos;intervention dans le Loiret</title>
        <desc id="map-d">Orléans, Saint-Jean-le-Blanc, Montargis et Gien, reliés par des zones d&apos;intervention couvrant l&apos;ensemble du département du Loiret.</desc>
        <defs>
          <radialGradient id="zg"><stop offset="0" stopColor="#23a9bb" stopOpacity=".35" /><stop offset="1" stopColor="#23a9bb" stopOpacity="0" /></radialGradient>
          <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1.2" fill="#12669d" opacity=".18" /></pattern>
        </defs>
        <rect x="14" y="14" width={W - 28} height={H - 28} rx="28" fill="#edf6fa" />
        <rect x="14" y="14" width={W - 28} height={H - 28} rx="28" fill="url(#dots)" />
        <ellipse cx={W / 2} cy={H / 2 + 6} rx="215" ry="132" fill="none" stroke="#12669d" strokeWidth="1.6" strokeDasharray="3 7" strokeLinecap="round" opacity=".55" />
        <text x={W / 2} y={H - 38} textAnchor="middle" fontFamily="var(--font-manrope)" fontWeight="700" fontSize="15" fill="#12669d" opacity=".75">Département du Loiret (45)</text>
        {pts.map((p) => (<circle key={p.name} cx={p.x} cy={p.y} r="62" fill="url(#zg)" />))}
        <g stroke="#12669d" strokeWidth="1.2" strokeDasharray="4 6" opacity=".45" fill="none">
          <path d={`M${pts[1]!.x} ${pts[1]!.y} L${pts[2]!.x} ${pts[2]!.y}`} /><path d={`M${pts[1]!.x} ${pts[1]!.y} L${pts[3]!.x} ${pts[3]!.y}`} />
        </g>
        {pts.map((p) => {
          const l = label(p.name);
          return (
            <g key={p.name}>
              <circle cx={p.x} cy={p.y} r="13" fill="#fff" stroke="#23a9bb" strokeWidth="2" />
              <circle cx={p.x} cy={p.y} r="5.5" fill="#0b2d55" />
              <text x={p.x + l.dx} y={p.y + l.dy} textAnchor={l.a} fontFamily="var(--font-manrope)" fontWeight="800" fontSize="14.5" fill="#0b2d55" stroke="#edf6fa" strokeWidth="4" paintOrder="stroke">{p.name}</text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-2 text-center text-xs text-muted">Carte schématique — sans suivi ni service tiers.</figcaption>
    </figure>
  );
}
