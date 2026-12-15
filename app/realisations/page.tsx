import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Gallery } from "@/components/gallery/Gallery";
import { Button } from "@/components/ui/Button";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Réalisations avant / après — nettoyage et remise en état",
  description: "Découvrez des photographies avant/après de chantiers réels d'OGEP NETTOYAGE : nettoyage de logements, débarras, remise en état et situations complexes dans le Loiret.",
  path: "/realisations",
});

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ name: "Réalisations", href: "/realisations" }]} eyebrow="Réalisations" title="Avant / après : des chantiers réels" lead="Glissez le curseur pour comparer chaque logement avant et après notre intervention. Filtrez par prestation et ouvrez les photos en plein écran." ctas={false} />
      <Section>
        <Gallery />
        <p className="mt-8 text-sm text-muted">Photographies de chantiers réalisés par OGEP NETTOYAGE, sans visage ni élément permettant d&apos;identifier les occupants.</p>
        <div className="reveal card mt-12 flex flex-col items-center gap-4 p-8 text-center"><h2 className="text-2xl font-extrabold">Un logement dans cet état ?</h2><p className="max-w-lg text-muted">Décrivez-nous votre situation, nous vous répondons avec un devis détaillé.</p><Button href="/devis" icon="arrow">Demander un devis</Button></div>
      </Section>
    </>
  );
}
