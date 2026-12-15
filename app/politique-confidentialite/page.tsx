import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Todo } from "@/components/ui/Todo";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Politique de confidentialité", description: "Politique de confidentialité et protection des données personnelles — OGEP NETTOYAGE.", path: "/politique-confidentialite" });
const h = "mt-10 text-2xl font-bold";

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ name: "Politique de confidentialité", href: "/politique-confidentialite" }]} title="Politique de confidentialité" ctas={false} />
      <Section>
        <div className="mx-auto max-w-3xl space-y-4 leading-relaxed text-ink/85">
          <p role="note" className="rounded-xl border border-dashed border-amber-500 bg-amber-50 p-4 text-sm text-amber-950">Version de travail, à valider avec le client avant mise en ligne. Les éléments signalés « À compléter » ne sont pas encore connus.</p>
          <h2 className={h}>Responsable du traitement</h2>
          <p>{site.name} — {site.legalOwner}, {site.postalCode} {site.city}. Contact : <a className="text-deep underline" href={`mailto:${site.email}`}>{site.email}</a>.</p>
          <h2 className={h}>Données collectées</h2>
          <p>Via les formulaires du site (devis, contact, partenariat, avis), nous pouvons collecter : identité, coordonnées, description du besoin, informations sur le logement et, si vous le choisissez, des photographies. Nous vous demandons de ne transmettre aucune donnée de santé, aucun document d&apos;identité et aucune information sur des tiers.</p>
          <h2 className={h}>Finalités et bases légales</h2>
          <ul className="list-disc space-y-1 pl-6"><li>Répondre à votre demande de devis ou de contact (mesures précontractuelles, intérêt légitime).</li><li>Gérer la relation avec les structures partenaires (intérêt légitime).</li><li>Publier un avis, uniquement avec votre autorisation (consentement).</li></ul>
          <h2 className={h}>Destinataires et sous-traitants</h2>
          <p>Les données sont destinées à OGEP NETTOYAGE. Les prestataires techniques utilisés pour héberger le site, stocker les demandes et envoyer les emails : <Todo>liste définitive des sous-traitants et localisation des données</Todo>.</p>
          <h2 className={h}>Photographies</h2>
          <p>Les photographies jointes à une demande de devis sont stockées de manière privée, ne sont jamais publiées et sont débarrassées de leurs métadonnées (EXIF) avant envoi.</p>
          <h2 className={h}>Durées de conservation</h2>
          <p><Todo>durées de conservation à définir (demandes de devis, photographies, avis)</Todo></p>
          <h2 className={h}>Vos droits</h2>
          <p>Vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement, d&apos;opposition, de limitation et de portabilité. Pour l&apos;exercer, écrivez à <a className="text-deep underline" href={`mailto:${site.email}`}>{site.email}</a>. Vous pouvez aussi introduire une réclamation auprès de la CNIL (cnil.fr).</p>
          <h2 className={h}>Cookies et traceurs</h2>
          <p>Ce site n&apos;utilise aucun traceur publicitaire ni outil de mesure d&apos;audience. Aucun cookie non essentiel n&apos;est déposé. La carte des zones est schématique et ne charge aucun service tiers. Si un outil de mesure est ajouté ultérieurement, un consentement préalable sera demandé.</p>
        </div>
      </Section>
    </>
  );
}
