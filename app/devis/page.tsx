import { Suspense } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { QuoteWizard } from "@/components/forms/QuoteWizard";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Demande de devis — nettoyage, débarras, remise en état",
  description: "Demandez un devis détaillé à OGEP NETTOYAGE en quelques étapes : nettoyage de logement, débarras, remise en état, entretien mensuel à Orléans et dans le Loiret.",
  path: "/devis",
});

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ name: "Devis", href: "/devis" }]} eyebrow="Demande de devis" title="Décrivez votre besoin, nous vous répondons rapidement" lead="Quelques étapes suffisent. La demande ne vous engage à rien et aucun prix n'est fixé sans étude de votre situation." ctas={false} />
      <Section className="pt-10 md:pt-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_20rem]">
          <Suspense fallback={<div aria-hidden="true" className="min-h-[46rem] animate-pulse rounded-3xl bg-glacier" />}><QuoteWizard /></Suspense>
          <aside className="grid content-start gap-4 lg:sticky lg:top-28 lg:self-start">
            <div className="card p-6"><h2 className="text-lg font-bold">Préférez-vous nous appeler ?</h2><p className="mt-2 text-sm text-muted">Semaine et week-end selon disponibilités.</p><a href={site.phoneHref} className="btn btn-primary mt-4 w-full"><Icon name="phone" size={18} />{site.phone}</a></div>
            <ul className="card grid gap-3 p-6 text-sm text-muted">
              {["Devis détaillé et rapide", "Visite du logement si nécessaire", "Discrétion garantie", "Photographies facultatives, jamais publiées"].map((t) => (<li key={t} className="flex items-start gap-2.5"><Icon name="checkcircle" size={18} className="mt-0.5 shrink-0 text-turq-700" />{t}</li>))}
            </ul>
          </aside>
        </div>
      </Section>
    </>
  );
}
