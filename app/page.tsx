import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { TrustBar } from "@/components/home/TrustBar";
import { Section, SectionHead } from "@/components/ui/Section";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { Timeline } from "@/components/ui/Timeline";
import { Accordion } from "@/components/ui/Accordion";
import { LoiretMap } from "@/components/ui/LoiretMap";
import { ReviewQr } from "@/components/ui/ReviewQr";
import { HomeCompare } from "@/components/gallery/Gallery";
import { services } from "@/lib/services";
import { homeFaq } from "@/lib/faq";
import { site, zones } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";

export const metadata = pageMeta({
  title: "Entreprise de nettoyage à Orléans et dans le Loiret — OGEP NETTOYAGE",
  description: "OGEP NETTOYAGE, à Saint-Jean-le-Blanc : nettoyage de logements, débarras, nettoyage Diogène, remise en état et entretien mensuel dans le Loiret. Devis rapide, discrétion, week-end selon disponibilités.",
  path: "/",
});
export const dynamic = "force-static";

const pillars: { icon: IconName; title: string; text: string }[] = [
  { icon: "zap", title: "Rapidité", text: "Des devis transmis rapidement et des interventions planifiées au plus près de votre besoin." },
  { icon: "sparkles", title: "Qualité", text: "Un travail méthodique et soigné, contrôlé avant la fin de chaque intervention." },
  { icon: "lock", title: "Discrétion", text: "Chaque logement et chaque situation sont traités avec la plus grande confidentialité." },
  { icon: "clock", title: "Flexibilité", text: "En semaine comme le week-end, selon les disponibilités." },
  { icon: "pin", title: "Expertise locale", text: "Une entreprise basée à Saint-Jean-le-Blanc, qui connaît le terrain dans le Loiret." },
];
const proPoints = ["Expérience des interventions auprès des mandataires judiciaires", "Respect de la personne et du logement", "Coordination avec le mandataire", "Devis rapides et tarifs partenaires sur devis", "Contrats d'entretien mensuels possibles", "Photographies avant/après lorsque nécessaires et autorisées"];

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />

      <Section label="Nos engagements" className="pt-20">
        <SectionHead eyebrow="Nos engagements" title="Ce sur quoi vous pouvez compter" center />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {pillars.map((p, i) => (
            <li key={p.title} className="reveal card card-hover group p-6" style={{ ["--d" as string]: `${i * 80}ms` }}>
              <span className="grid size-13 place-items-center rounded-2xl bg-linear-to-br from-glacier to-white text-deep ring-1 ring-line transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"><Icon name={p.icon} size={26} /></span>
              <h3 className="mt-5 text-lg font-bold">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="glacier" label="Présentation">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr]">
          <div className="reveal">
            <p className="eyebrow">OGEP NETTOYAGE</p>
            <h2 className="mt-2 text-[clamp(1.7rem,3.6vw,2.6rem)] leading-[1.1] font-extrabold">Votre spécialiste du nettoyage et de la remise en état dans le Loiret</h2>
            <p className="mt-5 text-[1.05rem] leading-relaxed text-ink/85">OGEP NETTOYAGE, entreprise créée en {site.founded}, intervient pour le nettoyage, le débarras et la remise en état de logements, y compris dans des situations complexes : logements très encombrés, situations de type Diogène, après sinistre.</p>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-ink/85">Nous accompagnons les particuliers, les mandataires judiciaires, les services sociaux et les structures médico-sociales avec sérieux, réactivité et discrétion — et une approche avant tout humaine.</p>
            <div className="mt-8"><Button href="/a-propos" icon="arrow">Découvrir notre entreprise</Button></div>
          </div>
          <div className="reveal grid grid-cols-2 gap-4" style={{ ["--d" as string]: "120ms" }}>
            {[["2023", "Année de création"], ["Loiret", "Zone d'intervention"], ["Semaine & week-end", "Selon disponibilités"], ["Sur mesure", "Chaque devis est détaillé"]].map(([k, v], i) => (
              <div key={k} className={`card p-6 ${i % 2 ? "translate-y-6" : ""}`}><p className="grad-text font-display text-2xl font-extrabold [overflow-wrap:anywhere] sm:text-3xl">{k}</p><p className="mt-1.5 text-sm text-muted">{v}</p></div>
            ))}
          </div>
        </div>
      </Section>

      <Section label="Nos prestations" id="prestations">
        <SectionHead eyebrow="Nos prestations" title="Une réponse adaptée à chaque situation" lead="Du nettoyage ponctuel à la remise en état d'un logement très dégradé : tri, évacuation et mise en déchetterie sont proposés selon les besoins du chantier." />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (<li key={s.slug} className="reveal" style={{ ["--d" as string]: `${(i % 3) * 90}ms` }}><ServiceCard s={s} /></li>))}
        </ul>
        <div className="mt-10 text-center"><Button href="/prestations" variant="outline" icon="arrow">Voir toutes les prestations</Button></div>
      </Section>

      <section aria-label="Intervention rapide" className="relative overflow-hidden bg-navy py-16 text-white md:py-24">
        <svg aria-hidden="true" className="pointer-events-none absolute -right-20 -bottom-24 w-136 text-turq/30" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth=".6"><rect x="40" y="40" width="120" height="120" transform="rotate(45 100 100)" /><rect x="58" y="58" width="84" height="84" transform="rotate(45 100 100)" /><rect x="55" y="55" width="90" height="90" /></svg>
        <div className="pointer-events-none absolute -top-40 -left-20 size-120 rounded-full bg-[radial-gradient(closest-side,rgb(35_169_187/.22),transparent)]" aria-hidden="true" />
        <div className="container-x relative grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
          <div className="reveal">
            <p className="eyebrow text-turq">Réactivité</p>
            <h2 className="mt-2 text-[clamp(1.8rem,4vw,2.9rem)] leading-[1.08] font-extrabold text-white">Besoin d&apos;une intervention rapide ?</h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">OGEP NETTOYAGE vous accompagne avec des devis rapides et des interventions adaptées à votre situation, en semaine comme le week-end, selon les disponibilités.</p>
          </div>
          <div className="reveal flex flex-col gap-3 sm:flex-row lg:flex-col" style={{ ["--d" as string]: "120ms" }}>
            <Button href="/devis" variant="light" icon="arrow">Demander un devis</Button>
            <Button href={site.phoneHref} variant="ghost-light" icon="phone">Appeler le {site.phone}</Button>
          </div>
        </div>
      </section>

      <Section label="Professionnels" id="professionnels">
        <div className="reveal relative overflow-hidden rounded-[2rem] bg-linear-to-br from-navy via-[#0d3f73] to-deep p-7 text-white shadow-lift sm:p-12">
          <svg aria-hidden="true" className="pointer-events-none absolute -top-16 -right-16 w-96 text-white/12" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth=".7"><rect x="40" y="40" width="120" height="120" transform="rotate(45 100 100)" /><rect x="55" y="55" width="90" height="90" /></svg>
          <div className="relative grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <p className="eyebrow text-turq">Mandataires & structures</p>
              <h2 className="mt-2 text-[clamp(1.6rem,3.2vw,2.4rem)] leading-[1.12] font-extrabold text-white">Un partenaire de confiance pour les mandataires et structures médico-sociales</h2>
              <p className="mt-5 leading-relaxed text-white/85">Nous intervenons aux côtés des mandataires judiciaires, des associations, des services sociaux et des structures médico-sociales pour des missions de nettoyage, de débarras et de remise en état, avec discrétion, réactivité et suivi.</p>
              <div className="mt-8 flex flex-wrap gap-3"><Button href="/professionnels" variant="light" icon="arrow">Devenir partenaire</Button></div>
            </div>
            <ul className="grid gap-3">
              {proPoints.map((t) => (<li key={t} className="flex items-start gap-3 rounded-xl bg-white/8 p-3.5 text-[0.95rem] ring-1 ring-white/12 backdrop-blur"><Icon name="checkcircle" size={20} className="mt-0.5 shrink-0 text-turq" />{t}</li>))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="glacier" label="Déroulement d'une intervention">
        <SectionHead eyebrow="Notre méthode" title="Comment se déroule une intervention ?" center />
        <Timeline />
      </Section>

      <Section label="Avant / Après" id="avant-apres">
        <SectionHead eyebrow="Avant / Après" title="Des résultats concrets, sur de vrais chantiers" lead="Faites glisser le curseur pour comparer l'état du logement avant et après l'intervention." />
        <HomeCompare />
        <div className="mt-10"><Button href="/realisations" variant="outline" icon="arrow">Toutes nos réalisations</Button></div>
      </Section>

      <Section tone="glacier" label="Zones d'intervention et avis">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHead eyebrow="Zones d'intervention" title="Au plus près de chez vous dans le Loiret" />
            <LoiretMap className="reveal" />
            <ul className="mt-5 flex flex-wrap gap-2">
              {[...zones.map((z) => z.name), "Agglomération orléanaise", "Tout le Loiret (45)"].map((z) => (<li key={z} className="flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-semibold text-navy"><Icon name="pin" size={15} className="text-turq-700" />{z}</li>))}
            </ul>
            <div className="mt-6"><Link href="/zones-intervention" className="font-semibold text-deep underline-offset-4 hover:underline">Voir le détail des zones →</Link></div>
          </div>
          <div>
            <SectionHead eyebrow="Avis clients" title="Votre avis compte pour nous" />
            <div className="grid gap-5 sm:grid-cols-[1.2fr_1fr]">
              <div className="card flex flex-col justify-center p-6">
                <Icon name="star" size={28} className="text-amber-500" />
                <p className="mt-3 font-display text-lg font-bold text-navy">Les avis clients publiés apparaîtront ici.</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">Vous avez fait appel à OGEP NETTOYAGE ? Partagez votre expérience : seuls des avis authentiques sont publiés.</p>
                <div className="mt-5"><Button href="/avis" size="sm" icon="arrow">Donner mon avis</Button></div>
              </div>
              <div className="card flex flex-col items-center p-6 text-center">
                <p className="font-display font-bold text-navy">Donnez votre avis !</p>
                <div className="mt-3 rounded-xl border border-line p-2"><ReviewQr size={132} /></div>
                <p className="mt-3 text-xs text-muted">Scannez le QR code pour laisser un avis</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section label="Questions fréquentes">
        <SectionHead eyebrow="FAQ" title="Questions fréquentes" lead="Les réponses aux questions les plus courantes." />
        <Accordion items={homeFaq} columns />
        <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: homeFaq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      </Section>

      <section aria-label="Demander un devis" className="relative overflow-hidden bg-linear-to-r from-navy via-deep to-turq-700 py-14 text-white md:py-20">
        <svg aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 w-40 -translate-y-1/2 text-white/25" viewBox="-12 -12 24 24" fill="currentColor"><path d="M0-11 2.4-2.4 11 0 2.4 2.4 0 11-2.4 2.4-11 0-2.4-2.4Z" /></svg>
        <div className="container-x relative flex flex-col items-center gap-7 text-center lg:flex-row lg:justify-between lg:text-left">
          <h2 className="reveal max-w-xl text-[clamp(1.7rem,3.6vw,2.6rem)] leading-[1.1] font-extrabold text-white">Retrouvez un logement propre et remis en état.</h2>
          <div className="reveal flex flex-col gap-3 sm:flex-row"><Button href="/devis" variant="light" icon="arrow">Demander un devis</Button><Button href="/contact" variant="ghost-light" icon="mail">Nous contacter</Button></div>
        </div>
      </section>
    </>
  );
}
