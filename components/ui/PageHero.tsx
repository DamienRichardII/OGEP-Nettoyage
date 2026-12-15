import { Breadcrumbs } from "./Breadcrumbs";
import { Button } from "./Button";
import { site } from "@/lib/site";

/** En-tête de page secondaire : fond blanc bleuté + formes géométriques du logo. */
export function PageHero({
  crumbs, eyebrow, title, lead, ctas = true, children,
}: { crumbs: { name: string; href: string }[]; eyebrow?: string; title: string; lead?: string; ctas?: boolean; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-linear-to-b from-glacier to-white">
      <svg aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 hidden w-136 text-turq/25 md:block" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="0.6">
        <rect x="40" y="40" width="120" height="120" transform="rotate(45 100 100)" />
        <rect x="55" y="55" width="90" height="90" />
        <rect x="25" y="25" width="150" height="150" transform="rotate(22 100 100)" />
      </svg>
      <div className="container-x relative py-10 md:py-16">
        <Breadcrumbs items={crumbs} />
        {eyebrow && <p className="eyebrow mt-6">{eyebrow}</p>}
        <h1 className="mt-3 max-w-3xl text-[clamp(1.9rem,4.4vw,3.1rem)] leading-[1.08] font-extrabold">{title}</h1>
        {lead && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{lead}</p>}
        {ctas && (
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/devis" icon="arrow">Demander un devis</Button>
            <Button href={site.phoneHref} variant="outline" icon="phone">{site.phone}</Button>
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
