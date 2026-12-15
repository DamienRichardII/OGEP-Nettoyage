import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta({ title: "Page introuvable", description: "Cette page n'existe pas ou a été déplacée.", path: "/404", noindex: true });

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-glacier to-white py-20 md:py-28">
      <svg aria-hidden="true" className="absolute top-1/2 left-1/2 w-[46rem] max-w-none -translate-x-1/2 -translate-y-1/2 text-turq/20" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth=".4"><rect x="40" y="40" width="120" height="120" transform="rotate(45 100 100)" /><rect x="55" y="55" width="90" height="90" /></svg>
      <div className="container-x relative flex flex-col items-center text-center">
        <Image src="/brand/logo-800.webp" alt="OGEP NETTOYAGE" width={220} height={207} className="mix-blend-multiply" />
        <p className="eyebrow mt-8">Erreur 404</p>
        <h1 className="mt-2 text-4xl font-extrabold md:text-5xl">Cette page est introuvable</h1>
        <p className="mt-4 max-w-md text-lg text-muted">Le lien est peut-être erroné ou la page a été déplacée. Revenez à l&apos;accueil ou parcourez nos prestations.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3"><Button href="/" icon="arrow">Retour à l&apos;accueil</Button><Button href="/prestations" variant="outline">Nos prestations</Button></div>
      </div>
    </section>
  );
}
