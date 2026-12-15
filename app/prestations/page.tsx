import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { services } from "@/lib/services";
import { SITE_URL } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Nos prestations de nettoyage, débarras et remise en état",
  description: "Nettoyage de logements, débarras, nettoyage Diogène, remise en état, nettoyage après sinistre et entretien mensuel à Orléans et dans le Loiret. Devis rapide.",
  path: "/prestations",
});

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ name: "Prestations", href: "/prestations" }]} eyebrow="Nos prestations" title="Nettoyage, débarras et remise en état de logements" lead="Six prestations complémentaires, du nettoyage ponctuel à l'entretien régulier, pour les particuliers comme pour les professionnels." />
      <Section>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{services.map((s, i) => (<li key={s.slug} className="reveal" style={{ ["--d" as string]: `${(i % 3) * 90}ms` }}><ServiceCard s={s} priority={i < 3} /></li>))}</ul>
        <div className="reveal card mt-14 flex flex-col items-center gap-5 p-8 text-center">
          <h2 className="text-2xl font-extrabold">Vous ne savez pas quelle prestation choisir ?</h2>
          <p className="max-w-lg text-muted">Décrivez votre situation : nous vous conseillons et chiffrons l&apos;intervention adaptée.</p>
          <Button href="/devis" icon="arrow">Demander un devis</Button>
        </div>
      </Section>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}/prestations/${s.slug}`, name: s.title })) }} />
    </>
  );
}
