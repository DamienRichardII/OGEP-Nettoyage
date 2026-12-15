import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHead } from "@/components/ui/Section";
import { ReviewQr } from "@/components/ui/ReviewQr";
import { ReviewForm } from "@/components/forms/SimpleForms";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { GOOGLE_REVIEW_URL } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Avis clients — donnez votre avis sur OGEP NETTOYAGE",
  description: "Vous avez fait appel à OGEP NETTOYAGE ? Partagez votre expérience en laissant un avis, en ligne ou en scannant le QR code.",
  path: "/avis",
});

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ name: "Avis clients", href: "/avis" }]} eyebrow="Avis clients" title="Votre avis compte pour nous" lead="Votre retour nous aide à progresser et rassure les futurs clients. Seuls des avis authentiques sont publiés." ctas={false}>
        {GOOGLE_REVIEW_URL && <div className="mt-8"><Button href={GOOGLE_REVIEW_URL} icon="star">Laisser un avis sur Google</Button></div>}
      </PageHero>

      <Section>
        <SectionHead eyebrow="Témoignages" title="Avis publiés" />
        {/* Aucun avis n'est inventé : état vide tant que de vrais avis n'ont pas été collectés et modérés. */}
        <div className="reveal card grid place-items-center gap-3 p-10 text-center">
          <span className="grid size-14 place-items-center rounded-full bg-glacier text-deep"><Icon name="star" size={28} /></span>
          <p className="font-display text-xl font-bold text-navy">Les premiers avis seront publiés ici.</p>
          <p className="max-w-md text-sm text-muted">Chaque avis est relu avant publication pour vérifier son authenticité, la confidentialité des informations et l&apos;absence de contenu abusif — jamais en fonction de la note attribuée.</p>
        </div>
      </Section>

      <Section tone="glacier">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div className="reveal">
            <SectionHead eyebrow="QR code" title="Scannez pour laisser un avis" lead="Disponible sur nos supports : cartes de visite, factures, flyers, véhicules." />
            <div className="card inline-flex flex-col items-center p-6 text-center">
              <p className="font-display text-lg font-bold text-navy">Votre avis compte pour nous</p>
              <div className="mt-4 rounded-2xl border border-line p-3"><ReviewQr size={200} /></div>
              <p className="mt-3 max-w-56 text-xs text-muted">Scannez ce QR code avec l&apos;appareil photo de votre téléphone.</p>
            </div>
          </div>
          <div className="reveal" id="formulaire" style={{ ["--d" as string]: "100ms" }}>
            <SectionHead eyebrow="Avis sur le site" title="Donner mon avis" />
            <ReviewForm />
          </div>
        </div>
      </Section>
    </>
  );
}
