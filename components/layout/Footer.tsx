import Image from "next/image";
import Link from "next/link";
import { site, zones } from "@/lib/site";
import { services } from "@/lib/services";
import { Icon } from "@/components/ui/Icon";
import { ReviewQr } from "@/components/ui/ReviewQr";

const col = "grid content-start gap-2.5 text-sm text-white/75 [&_a:hover]:text-white";
export function Footer() {
  return (
    <footer className="relative bg-navy text-white" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
      <div className="container-x grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.3fr_.8fr_1fr_1.1fr_.9fr]">
        <div className="grid content-start gap-4">
          <Link href="/" aria-label="OGEP NETTOYAGE — accueil" className="w-fit rounded-2xl bg-white p-3">
            <Image src="/brand/logo-800.webp" alt="OGEP NETTOYAGE" width={800} height={752} sizes="200px" className="h-28 w-auto" />
          </Link>
          <p className="font-display text-base font-semibold text-turq">« {site.tagline} »</p>
          <p className="max-w-xs text-sm leading-relaxed text-white/70">Nettoyage, débarras et remise en état de logements dans le Loiret, pour les particuliers et les professionnels.</p>
        </div>
        <nav aria-label="Navigation du pied de page" className={col}>
          <h2 className="mb-1 text-sm font-bold tracking-wide text-white uppercase">Navigation</h2>
          {[["Accueil", "/"], ["À propos", "/a-propos"], ["Prestations", "/prestations"], ["Professionnels", "/professionnels"], ["Réalisations", "/realisations"], ["Avis clients", "/avis"], ["Zones d'intervention", "/zones-intervention"], ["Contact", "/contact"]].map(([l, h]) => (<Link key={h} href={h!}>{l}</Link>))}
        </nav>
        <nav aria-label="Prestations" className={col}>
          <h2 className="mb-1 text-sm font-bold tracking-wide text-white uppercase">Nos prestations</h2>
          {services.map((s) => (<Link key={s.slug} href={`/prestations/${s.slug}`}>{s.title}</Link>))}
        </nav>
        <div className={col}>
          <h2 className="mb-1 text-sm font-bold tracking-wide text-white uppercase">Contact</h2>
          <a href={site.phoneHref} className="flex items-center gap-2.5"><Icon name="phone" size={16} className="text-turq" />{site.phone}</a>
          <a href={`mailto:${site.email}`} className="flex items-center gap-2.5 break-all"><Icon name="mail" size={16} className="shrink-0 text-turq" />{site.email}</a>
          <p className="flex items-center gap-2.5"><Icon name="pin" size={16} className="text-turq" />{site.postalCode} {site.city}</p>
          <h2 className="mt-3 mb-1 text-sm font-bold tracking-wide text-white uppercase">Zones d&apos;intervention</h2>
          <p className="leading-relaxed">{zones.map((z) => z.name).join(", ")} et tout le Loiret (45)</p>
        </div>
        <div className="grid content-start gap-3">
          <h2 className="text-sm font-bold tracking-wide text-white uppercase">Votre avis compte</h2>
          <Link href="/avis" className="w-fit rounded-xl bg-white p-2.5" aria-label="Laisser un avis — QR code">
            <ReviewQr size={112} />
          </Link>
          <p className="text-xs text-white/65">Scannez pour laisser un avis</p>
        </div>
      </div>
      <div className="border-t border-white/12">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-5 text-xs text-white/65 md:flex-row">
          <p>© {new Date().getFullYear()} {site.name} · <Link href="/mentions-legales" className="underline-offset-2 hover:text-white hover:underline">Mentions légales</Link> · <Link href="/politique-confidentialite" className="underline-offset-2 hover:text-white hover:underline">Politique de confidentialité</Link></p>
          <p>Site internet créé par <a href={site.credit.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-white/85 underline-offset-2 hover:text-white hover:underline">{site.credit.label}</a></p>
        </div>
      </div>
      <div className="h-20 md:hidden" aria-hidden="true" />
    </footer>
  );
}
