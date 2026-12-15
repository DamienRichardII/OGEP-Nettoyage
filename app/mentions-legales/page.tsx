import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Todo } from "@/components/ui/Todo";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Mentions légales", description: "Mentions légales du site OGEP NETTOYAGE.", path: "/mentions-legales" });
const h = "mt-10 text-2xl font-bold";

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ name: "Mentions légales", href: "/mentions-legales" }]} title="Mentions légales" ctas={false} />
      <Section>
        <div className="mx-auto max-w-3xl space-y-4 leading-relaxed text-ink/85">
          <p role="note" className="rounded-xl border border-dashed border-amber-500 bg-amber-50 p-4 text-sm text-amber-950">Version de travail : les éléments signalés « À compléter » doivent être fournis par le client avant toute mise en ligne publique.</p>
          <h2 className={h}>Éditeur du site</h2>
          <ul className="list-disc space-y-1 pl-6">
            <li>Nom commercial : {site.name}</li>
            <li>Responsable de la publication : {site.legalOwner}</li>
            <li>Statut : {site.status}</li>
            <li>SIRET : <Todo>numéro SIRET</Todo></li>
            <li>Adresse du siège : <Todo>adresse légale complète</Todo>, {site.postalCode} {site.city}</li>
            <li>Téléphone : <a className="text-deep underline" href={site.phoneHref}>{site.phone}</a></li>
            <li>Email : <a className="text-deep underline" href={`mailto:${site.email}`}>{site.email}</a></li>
            <li>TVA : <Todo>mention applicable (ex. franchise en base de TVA)</Todo></li>
          </ul>
          <h2 className={h}>Conception et réalisation</h2>
          <p>Site internet créé par <a className="text-deep underline" href={site.credit.href} target="_blank" rel="noopener noreferrer">{site.credit.label}</a>.</p>
          <h2 className={h}>Hébergement</h2>
          <p>Hébergeur : <Todo>raison sociale, adresse et contact de l&apos;hébergeur</Todo></p>
          <h2 className={h}>Médiation de la consommation</h2>
          <p>Médiateur de la consommation : <Todo>coordonnées du médiateur, si applicable à l&apos;activité</Todo></p>
          <h2 className={h}>Propriété intellectuelle</h2>
          <p>Le logo, les textes et les photographies de ce site sont la propriété d&apos;OGEP NETTOYAGE ou utilisés avec autorisation. Toute reproduction sans accord préalable est interdite.</p>
          <h2 className={h}>Responsabilité</h2>
          <p>Les informations de ce site sont données à titre indicatif et peuvent être modifiées. Les devis sont établis après étude de chaque situation ; aucun prix n&apos;est contractuel sans devis écrit.</p>
          <h2 className={h}>Autres mentions</h2>
          <p><Todo>autres mentions obligatoires selon l&apos;activité (assurance, etc.)</Todo></p>
        </div>
      </Section>
    </>
  );
}
