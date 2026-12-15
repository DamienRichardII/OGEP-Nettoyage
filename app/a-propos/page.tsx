import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHead } from "@/components/ui/Section";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "À propos — entreprise de nettoyage à Saint-Jean-le-Blanc",
  description: "OGEP NETTOYAGE, entreprise créée en 2023 par Olivier Abena à Saint-Jean-le-Blanc : nettoyage, débarras et remise en état de logements dans le Loiret, avec discrétion et professionnalisme.",
  path: "/a-propos",
});

const values: { icon: IconName; title: string; text: string }[] = [
  { icon: "heartshake", title: "Une approche humaine", text: "Derrière chaque logement, il y a des personnes. Nous intervenons avec respect, écoute et sans jugement." },
  { icon: "sparkles", title: "Le souci du travail bien fait", text: "« Parce que la qualité est nécessaire » : c'est notre signature, et une exigence à chaque chantier." },
  { icon: "lock", title: "La discrétion", text: "Les situations auxquelles nous sommes confrontés sont parfois délicates. La confidentialité est un principe, pas une option." },
  { icon: "zap", title: "La réactivité", text: "Des devis transmis rapidement et des interventions planifiées en semaine ou le week-end selon disponibilités." },
];

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ name: "À propos", href: "/a-propos" }]} eyebrow="À propos" title="Une entreprise locale, au service des logements et de ceux qui y vivent" lead={`Créée en ${site.founded} par ${site.legalOwner} et basée à ${site.city}, OGEP NETTOYAGE intervient dans tout le Loiret.`} />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_.9fr]">
          <div className="reveal space-y-5 text-[1.05rem] leading-relaxed text-ink/85">
            <h2 className="text-3xl font-extrabold">Notre histoire</h2>
            <p>OGEP NETTOYAGE est une entreprise de nettoyage fondée en {site.founded} à {site.city}, dans le Loiret, par {site.legalOwner}. Son activité s&apos;est construite autour d&apos;une idée simple : prendre en charge, avec sérieux, les interventions que d&apos;autres hésitent à accepter.</p>
            <p>Nettoyage complet de logements, débarras, remise en état avant relogement, après sinistre ou dans des situations de logements très encombrés : nous adaptons chaque intervention à la situation réelle, avec le souci du détail et du respect des personnes.</p>
            <p>Nous travaillons pour les particuliers, mais aussi pour des mandataires judiciaires, des services sociaux et des structures médico-sociales, pour lesquels la discrétion, la coordination et le suivi sont essentiels.</p>
          </div>
          <aside className="reveal card self-start p-7" style={{ ["--d" as string]: "100ms" }}>
            <h3 className="text-lg font-bold">En bref</h3>
            <dl className="mt-4 grid gap-4 text-sm">
              {[["Responsable", site.legalOwner], ["Création", String(site.founded)], ["Statut", site.status], ["Siège", `${site.postalCode} ${site.city} (Loiret)`], ["Disponibilité", "Semaine et week-end selon disponibilités"]].map(([k, v]) => (<div key={k} className="grid grid-cols-[7.5rem_1fr] gap-2 border-b border-line pb-3 last:border-0 last:pb-0"><dt className="font-semibold text-navy">{k}</dt><dd className="text-muted">{v}</dd></div>))}
            </dl>
          </aside>
        </div>
      </Section>
      <Section tone="glacier">
        <SectionHead eyebrow="Nos valeurs" title="Ce qui guide chacune de nos interventions" center />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (<li key={v.title} className="reveal card p-6" style={{ ["--d" as string]: `${i * 80}ms` }}><span className="grid size-12 place-items-center rounded-xl bg-glacier text-deep"><Icon name={v.icon} size={24} /></span><h3 className="mt-4 text-lg font-bold">{v.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{v.text}</p></li>))}
        </ul>
      </Section>
      <Section>
        <div className="reveal card flex flex-col items-center gap-6 p-8 text-center sm:p-12">
          <h2 className="max-w-xl text-3xl font-extrabold">Parlons de votre logement</h2>
          <p className="max-w-lg text-muted">Décrivez-nous votre situation : nous vous répondons avec un devis détaillé, dans les meilleurs délais.</p>
          <div className="flex flex-wrap justify-center gap-3"><Button href="/devis" icon="arrow">Demander un devis</Button><Button href="/professionnels" variant="outline">Espace professionnels</Button></div>
        </div>
      </Section>
    </>
  );
}
