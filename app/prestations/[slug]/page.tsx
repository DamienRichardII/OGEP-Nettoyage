import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHead } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { JsonLd } from "@/components/ui/JsonLd";
import { Compare } from "@/components/gallery/Compare";
import { getService, services } from "@/lib/services";
import { getPair, gallery } from "@/lib/gallery";
import { SITE_URL, site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const s = getService((await params).slug);
  return s ? { ...pageMeta({ title: s.metaTitle, description: s.metaDescription, path: `/prestations/${s.slug}` }), keywords: s.keywords } : {};
}

export default async function Page({ params }: P) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const pair = s.photoPair ? getPair(s.photoPair) : undefined;
  const sameService = gallery.filter((g) => g.service === s.slug).slice(0, 2);
  const related = s.related.map((r) => services.find((x) => x.slug === r)!).filter(Boolean);
  return (
    <>
      <PageHero crumbs={[{ name: "Prestations", href: "/prestations" }, { name: s.title, href: `/prestations/${s.slug}` }]} eyebrow={s.title} title={s.h1} lead={s.intro[0]}>
        <p className="mt-6 flex items-center gap-2 text-sm text-muted"><Icon name="clock" size={16} className="text-turq-700" />Semaine et week-end selon disponibilités · Devis rapide</p>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:items-start">
          <div className="reveal space-y-5 text-[1.05rem] leading-relaxed text-ink/85">
            <h2 className="text-3xl font-extrabold">La prestation</h2>
            {s.intro.map((t) => (<p key={t.slice(0, 20)}>{t}</p>))}
            <h3 className="pt-4 text-xl font-bold">Situations prises en charge</h3>
            <ul className="grid gap-2.5">{s.situations.map((x) => (<li key={x} className="flex items-start gap-3"><Icon name="checkcircle" size={20} className="mt-1 shrink-0 text-turq-700" /><span>{x}</span></li>))}</ul>
          </div>
          <div className="reveal lg:sticky lg:top-28" style={{ ["--d" as string]: "100ms" }}>
            {pair ? (
              <figure><Compare pair={pair} priority sizes="(min-width:1024px) 480px, 92vw" className="shadow-lift" /><figcaption className="mt-3 text-center text-sm text-muted">Chantier réel OGEP NETTOYAGE — faites glisser pour comparer.</figcaption></figure>
            ) : (
              <div aria-hidden="true" className="relative grid aspect-4/3 place-items-center overflow-hidden rounded-2xl bg-linear-to-br from-navy via-deep to-turq text-white shadow-lift">
                <svg className="absolute inset-0 size-full text-white/20" viewBox="0 0 200 150" fill="none" stroke="currentColor" strokeWidth=".6"><rect x="60" y="25" width="90" height="90" transform="rotate(45 105 70)" /><rect x="78" y="43" width="54" height="54" transform="rotate(45 105 70)" /></svg>
                <Icon name={s.icon} size={72} className="relative" />
                <p className="absolute bottom-3 left-4 text-xs text-white/75">Illustration — photographies de chantier sur demande</p>
              </div>
            )}
          </div>
        </div>
      </Section>

      <Section tone="glacier">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="reveal"><h2 className="text-3xl font-extrabold">{s.approachTitle}</h2>{s.approach.map((t) => (<p key={t.slice(0, 20)} className="mt-4 text-[1.05rem] leading-relaxed text-ink/85">{t}</p>))}</div>
          <div className="reveal" style={{ ["--d" as string]: "100ms" }}><h3 className="text-xl font-bold">Les avantages</h3><ul className="mt-5 grid gap-3">{s.benefits.map((b) => (<li key={b} className="card flex items-start gap-3 p-4"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-turq/15 text-turq-700"><Icon name="check" size={17} /></span><span className="text-[0.95rem]">{b}</span></li>))}</ul></div>
        </div>
      </Section>

      <Section>
        <SectionHead eyebrow="Déroulement" title={`Comment se déroule l'intervention`} />
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {s.steps.map((st, i) => (<li key={st.title} className="reveal card relative p-6" style={{ ["--d" as string]: `${i * 80}ms` }}><span className="grad-text font-display text-4xl font-extrabold">{String(i + 1).padStart(2, "0")}</span><h3 className="mt-2 text-lg font-bold">{st.title}</h3><p className="mt-1.5 text-sm leading-relaxed text-muted">{st.text}</p></li>))}
        </ol>
      </Section>

      {sameService.length > 1 && (
        <Section tone="glacier">
          <SectionHead eyebrow="Réalisations" title="Quelques chantiers réels" />
          <div className="grid gap-6 md:grid-cols-2">{sameService.map((p) => (<figure key={p.id} className="reveal"><Compare pair={p} sizes="(min-width:768px) 560px, 92vw" /><figcaption className="mt-2 text-sm text-muted">{p.title}</figcaption></figure>))}</div>
        </Section>
      )}

      <Section>
        <div className="mx-auto max-w-3xl"><SectionHead eyebrow="FAQ" title={`Questions sur : ${s.title.toLowerCase()}`} /><Accordion items={s.faq} /></div>
        <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: s.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
        <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: s.title, description: s.metaDescription, url: `${SITE_URL}/prestations/${s.slug}`, provider: { "@id": `${SITE_URL}/#business` }, areaServed: { "@type": "AdministrativeArea", name: "Loiret" }, serviceType: s.title }} />
      </Section>

      <section className="bg-navy py-14 text-white md:py-16">
        <div className="container-x reveal flex flex-col items-center gap-6 text-center lg:flex-row lg:justify-between lg:text-left">
          <div><h2 className="text-3xl font-extrabold text-white">Un devis pour : {s.title.toLowerCase()}</h2><p className="mt-2 text-white/80">Réponse rapide · Semaine et week-end selon disponibilités</p></div>
          <div className="flex flex-col gap-3 sm:flex-row"><Button href={`/devis?prestation=${encodeURIComponent(s.quoteValue)}`} variant="light" icon="arrow">Demander un devis</Button><Button href={site.phoneHref} variant="ghost-light" icon="phone">{site.phone}</Button></div>
        </div>
      </section>

      <Section>
        <SectionHead eyebrow="À découvrir aussi" title="Prestations complémentaires" />
        <ul className="grid gap-6 md:grid-cols-3">{related.map((r) => (<li key={r.slug} className="reveal"><ServiceCard s={r} /></li>))}</ul>
      </Section>
    </>
  );
}
