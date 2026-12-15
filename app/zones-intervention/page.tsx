import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHead } from "@/components/ui/Section";
import { LoiretMap } from "@/components/ui/LoiretMap";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { site, zones } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Zones d'intervention — Orléans, Montargis, Gien et tout le Loiret",
  description: "OGEP NETTOYAGE intervient à Saint-Jean-le-Blanc, Orléans et son agglomération, Montargis, Gien et dans l'ensemble du Loiret (45) pour le nettoyage, le débarras et la remise en état de logements.",
  path: "/zones-intervention",
});
const detail: Record<string, string> = {
  "Saint-Jean-le-Blanc": "Notre commune d'implantation, aux portes d'Orléans : proximité immédiate pour des interventions rapides.",
  Orléans: "Orléans et son agglomération : appartements, maisons et logements gérés par des professionnels.",
  Montargis: "Le Montargois : nous intervenons notamment auprès de mandataires et de services sociaux du secteur.",
  Gien: "Le secteur de Gien : nettoyage, débarras et remise en état de logements.",
};

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ name: "Zones d'intervention", href: "/zones-intervention" }]} eyebrow="Zones d'intervention" title="Intervention dans tout le Loiret, depuis Saint-Jean-le-Blanc" lead="Basés à Saint-Jean-le-Blanc, nous nous déplaçons à Orléans, Montargis, Gien et dans l'ensemble du département." />
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <ul className="grid gap-4">
            {zones.map((z, i) => (<li key={z.name} className="reveal card flex gap-4 p-5" style={{ ["--d" as string]: `${i * 80}ms` }}><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-glacier text-deep"><Icon name="pin" size={22} /></span><div><h2 className="text-lg font-bold">{z.name}</h2><p className="mt-1 text-sm text-muted">{detail[z.name]}</p></div></li>))}
            <li className="reveal card flex gap-4 border-turq/50 p-5"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-turq/15 text-turq-700"><Icon name="route" size={22} /></span><div><h2 className="text-lg font-bold">Ensemble du Loiret (45)</h2><p className="mt-1 text-sm text-muted">Pour toute autre commune du département, contactez-nous : nous étudions votre demande.</p></div></li>
          </ul>
          <LoiretMap className="reveal" />
        </div>
      </Section>
      <Section tone="glacier">
        <SectionHead eyebrow="Prestations disponibles" title="Les mêmes prestations, partout dans le département" center />
        <div className="reveal mx-auto flex max-w-3xl flex-wrap justify-center gap-2.5">
          {["nettoyage-logements", "debarras", "nettoyage-diogene", "remise-en-etat", "nettoyage-apres-sinistre", "entretien-mensuel"].map((s) => (<Link key={s} href={`/prestations/${s}`} className="rounded-full border border-line bg-white px-4 py-2.5 text-sm font-semibold text-navy hover:border-deep hover:bg-glacier">{s.replace(/-/g, " ").replace(/^./, (c) => c.toUpperCase()).replace("etat", "état").replace("apres", "après").replace("diogene", "Diogène").replace("debarras", "Débarras")}</Link>))}
        </div>
        <div className="reveal mt-10 flex flex-wrap justify-center gap-3"><Button href="/devis" icon="arrow">Demander un devis</Button><Button href={site.phoneHref} variant="outline" icon="phone">{site.phone}</Button></div>
      </Section>
    </>
  );
}
