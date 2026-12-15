import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/forms/SimpleForms";
import { LoiretMap } from "@/components/ui/LoiretMap";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact — OGEP NETTOYAGE, Saint-Jean-le-Blanc",
  description: "Contactez OGEP NETTOYAGE au 06 19 36 80 22 ou par email. Basée à Saint-Jean-le-Blanc (45650), l'entreprise intervient dans tout le Loiret.",
  path: "/contact",
});

export default function Page() {
  const rows = [
    { icon: "phone" as const, k: "Téléphone", v: site.phone, href: site.phoneHref },
    { icon: "mail" as const, k: "Email", v: site.email, href: `mailto:${site.email}` },
    { icon: "pin" as const, k: "Localisation", v: `${site.postalCode} ${site.city}, Loiret` },
    { icon: "clock" as const, k: "Disponibilités", v: "Semaine et week-end selon disponibilités" },
  ];
  return (
    <>
      <PageHero crumbs={[{ name: "Contact", href: "/contact" }]} eyebrow="Contact" title="Parlons de votre projet" lead="Un appel, un message ou une demande de devis : choisissez le moyen le plus simple pour vous." ctas={false}>
        <div className="mt-8 flex flex-wrap gap-3"><Button href={site.phoneHref} icon="phone">Appeler le {site.phone}</Button><Button href="/devis" variant="outline" icon="arrow">Demander un devis</Button></div>
      </PageHero>
      <Section>
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div className="grid content-start gap-5">
            <ul className="grid gap-3">
              {rows.map((r) => (<li key={r.k} className="reveal card flex items-center gap-4 p-5"><span className="grid size-12 shrink-0 place-items-center rounded-xl bg-glacier text-deep"><Icon name={r.icon} size={22} /></span><div className="min-w-0"><p className="text-xs font-semibold tracking-wide text-muted uppercase">{r.k}</p>{r.href ? <a href={r.href} className="font-display font-bold break-all text-navy hover:text-deep">{r.v}</a> : <p className="font-display font-bold text-navy">{r.v}</p>}</div></li>))}
            </ul>
            <LoiretMap className="reveal" />
          </div>
          <div className="reveal"><ContactForm /></div>
        </div>
      </Section>
    </>
  );
}
