import { Button } from "@/components/ui/Button";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta({ title: "Administration", description: "Espace d'administration OGEP NETTOYAGE.", path: "/admin", noindex: true });

/** Phase 1 : l'espace d'administration (Supabase Auth) sera développé après validation du frontend. */
export default function AdminPlaceholder() {
  return (
    <section className="py-24"><div className="container-x mx-auto max-w-xl text-center">
      <p className="eyebrow">Espace réservé</p>
      <h1 className="mt-2 text-3xl font-extrabold">Administration</h1>
      <p className="mt-4 text-muted">L&apos;espace d&apos;administration sécurisé sera mis en service dans la phase suivante du projet, après validation du frontend.</p>
      <div className="mt-8"><Button href="/" variant="outline">Retour au site</Button></div>
    </div></section>
  );
}
