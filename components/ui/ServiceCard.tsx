import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/lib/services";
import { pairSrc } from "@/lib/gallery";
import { Icon } from "./Icon";

export function ServiceCard({ s, priority = false }: { s: Service; priority?: boolean }) {
  return (
    <Link href={`/prestations/${s.slug}`} className="card card-hover group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-16/10 overflow-hidden bg-navy">
        {s.photoPair ? (
          <Image src={pairSrc(s.photoPair).after} alt={`Résultat d'une intervention — ${s.title}`} fill priority={priority} sizes="(min-width:1024px) 360px, (min-width:640px) 45vw, 92vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
        ) : (
          <div aria-hidden="true" className="absolute inset-0 grid place-items-center bg-linear-to-br from-navy via-deep to-turq">
            <svg className="absolute inset-0 size-full text-white/20" viewBox="0 0 200 125" fill="none" stroke="currentColor" strokeWidth=".6"><rect x="70" y="22" width="80" height="80" transform="rotate(45 110 62)" /><rect x="86" y="38" width="48" height="48" transform="rotate(45 110 62)" /></svg>
            <Icon name="droplets" size={54} className="relative text-white/90" />
          </div>
        )}
        <span className="absolute bottom-3 left-3 grid size-11 place-items-center rounded-xl bg-white/95 text-deep shadow-soft"><Icon name={s.icon} size={22} /></span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold">{s.title}</h3>
        <p className="mt-1.5 flex-1 text-[0.92rem] leading-relaxed text-muted">{s.cardText}</p>
        <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-deep">En savoir plus<span className="grid size-7 place-items-center rounded-full bg-deep text-white transition-transform group-hover:translate-x-1"><Icon name="arrow" size={15} /></span></span>
      </div>
    </Link>
  );
}
