import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHead } from "@/components/ui/Section";
import { Icon, type IconName } from "@/components/ui/Icon";
import { ProForm } from "@/components/forms/SimpleForms";
import { Button } from "@/components/ui/Button";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Mandataires judiciaires et structures partenaires — nettoyage de logements",
  description: "Nettoyage, débarras et remise en état de logements pour mandataires judiciaires, associations tutélaires, services sociaux et structures médico-sociales dans le Loiret. Discrétion, coordination, tarifs partenaires sur devis.",
  path: "/professionnels",
  
});
const commitments: { icon: IconName; title: string; text: string }[] = [
  { icon: "lock", title: "Discrétion et professionnalisme", text: "Chaque dossier est traité avec confidentialité, dans le respect de la personne et de son logement." },
  { icon: "zap", title: "Interventions rapides et adaptées", text: "Devis rapide et planification au plus près de vos contraintes, en semaine ou le week-end selon disponibilités." },
  { icon: "sparkles", title: "Travail soigné", text: "Un nettoyage méthodique, contrôlé avant la fin de l'intervention." },
  { icon: "file", title: "Tarifs partenaires", text: "Des conditions adaptées aux professionnels, établies sur devis." },
  { icon: "route", title: "Connaissance du terrain", text: "Nous connaissons les réalités des logements et des situations rencontrées dans les mesures de protection." },
  { icon: "handshake", title: "Coordination avec les structures", text: "Un échange direct avec le mandataire ou le référent avant, pendant et après l'intervention." },
  { icon: "clipboard", title: "Suivi des dossiers", text: "Un suivi clair de chaque intervention, avec photographies avant/après lorsque nécessaire et autorisé." },
  { icon: "calendar", title: "Contrats d'entretien mensuels", text: "Des passages réguliers pour maintenir le logement en bon état et éviter une dégradation progressive." },
];

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ name: "Professionnels", href: "/professionnels" }]} eyebrow="Mandataires & structures partenaires" title="Un partenaire de confiance pour vos interventions sociales" lead="Mandataires judiciaires, associations tutélaires, services sociaux, structures médico-sociales : OGEP NETTOYAGE vous accompagne dans le nettoyage, le débarras et la remise en état de logements." ctas={false}>
        <div className="mt-8 flex flex-wrap gap-3"><Button href="#partenariat" icon="arrow">Échanger sur un partenariat</Button><Button href={site.phoneHref} variant="outline" icon="phone">{site.phone}</Button></div>
      </PageHero>

      <Section>
        <SectionHead eyebrow="Nos engagements" title="Ce que vous pouvez attendre de notre collaboration" />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {commitments.map((c, i) => (<li key={c.title} className="reveal card card-hover p-6" style={{ ["--d" as string]: `${(i % 4) * 70}ms` }}><span className="grid size-12 place-items-center rounded-xl bg-glacier text-deep"><Icon name={c.icon} size={24} /></span><h3 className="mt-4 text-[1.05rem] font-bold">{c.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{c.text}</p></li>))}
        </ul>
      </Section>

      <Section tone="glacier">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="reveal">
            <SectionHead eyebrow="Notre manière de travailler" title="Visite préalable, devis détaillé, intervention suivie" />
            <ol className="grid gap-4">
              {["Vous nous contactez avec les éléments de base : secteur, nature du besoin, délai.", "Nous pouvons réaliser une visite préalable du logement, en lien avec vous.", "Nous vous transmettons un devis détaillé rapidement.", "L'intervention est réalisée avec coordination et discrétion ; un suivi est assuré jusqu'au contrôle final."].map((t, i) => (<li key={t} className="flex gap-4"><span className="grid size-9 shrink-0 place-items-center rounded-full bg-navy font-display text-sm font-bold text-white">{i + 1}</span><p className="pt-1 text-[0.98rem] text-ink/85">{t}</p></li>))}
            </ol>
          </div>
          <div className="reveal card self-start p-7" style={{ ["--d" as string]: "100ms" }}>
            <h3 className="text-lg font-bold">Confidentialité des données</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">Le formulaire ci-contre est volontairement limité aux informations professionnelles de votre structure. Merci de ne <strong className="text-navy">pas</strong> y indiquer de données médicales ni d&apos;informations relatives aux personnes protégées : elles ne sont pas nécessaires pour une première prise de contact.</p>
          </div>
        </div>
      </Section>

      <Section id="partenariat">
        <div className="mx-auto max-w-3xl">
          <SectionHead eyebrow="Formulaire professionnel" title="Échanger sur un partenariat" lead="Présentez-nous votre structure et votre besoin, nous vous recontactons rapidement." />
          <ProForm />
        </div>
      </Section>
    </>
  );
}
