"use client";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { gallery, pairSrc, type Pair } from "@/lib/gallery";
import { services } from "@/lib/services";
import { cn } from "@/lib/cn";
import { Compare } from "./Compare";
import { Icon } from "@/components/ui/Icon";

const filters = [{ value: "all", label: "Toutes" }, ...services.filter((s) => gallery.some((g) => g.service === s.slug)).map((s) => ({ value: s.slug, label: s.title }))];

export function Gallery() {
  const [f, setF] = useState("all");
  const [open, setOpen] = useState<number | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const items = useMemo(() => (f === "all" ? gallery : gallery.filter((g) => g.service === f)), [f]);
  const current: Pair | undefined = open !== null ? items[open] : undefined;

  useEffect(() => {
    const d = dlg.current; if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);
  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" && (e.altKey || e.ctrlKey)) setOpen((o) => (o === null ? o : (o + 1) % items.length));
      if (e.key === "ArrowLeft" && (e.altKey || e.ctrlKey)) setOpen((o) => (o === null ? o : (o - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, [open, items.length]);

  if (!gallery.length) return null;
  return (
    <div>
      <div role="group" aria-label="Filtrer par prestation" className="mb-8 flex flex-wrap gap-2">
        {filters.map((x) => (
          <button key={x.value} type="button" aria-pressed={f === x.value} onClick={() => { setF(x.value); setOpen(null); }}
            className={cn("min-h-11 cursor-pointer rounded-full border px-4 text-sm font-semibold transition-colors", f === x.value ? "border-navy bg-navy text-white" : "border-line bg-white text-navy hover:border-deep hover:bg-glacier")}>
            {x.label}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{items.length} réalisation{items.length > 1 ? "s" : ""} affichée{items.length > 1 ? "s" : ""}</p>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p, i) => (
          <li key={p.id} className="card card-hover overflow-hidden">
            <div className="relative">
              <Compare pair={p} rounded={false} sizes="(min-width:1024px) 400px, (min-width:640px) 45vw, 92vw" className="max-h-[28rem]" />
            </div>
            <div className="flex items-center justify-between gap-3 p-4">
              <div>
                <p className="font-display text-[0.95rem] font-bold text-navy">{p.title}</p>
                <p className="text-xs text-muted">{services.find((s) => s.slug === p.service)?.title}</p>
              </div>
              <button type="button" onClick={() => setOpen(i)} aria-label={`Ouvrir en plein écran : ${p.title}`} className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-line text-navy hover:bg-glacier">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" /></svg>
              </button>
            </div>
          </li>
        ))}
      </ul>

      <dialog ref={dlg} onClose={() => setOpen(null)} onClick={(e) => { if (e.target === dlg.current) setOpen(null); }} aria-label="Comparaison avant / après en plein écran" className="m-auto max-h-[96svh] w-[min(96vw,64rem)] overflow-auto rounded-3xl bg-white p-0 backdrop:bg-navy/80 backdrop:backdrop-blur-sm">
        {current && (
          <div className="p-3 sm:p-5">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div><p className="font-display font-bold text-navy">{current.title}</p><p className="text-xs text-muted">Glissez le curseur — Alt + ← / → pour changer de photo</p></div>
              <button type="button" onClick={() => setOpen(null)} aria-label="Fermer" className="grid size-11 cursor-pointer place-items-center rounded-full border border-line text-navy hover:bg-glacier"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
            </div>
            <div className="mx-auto" style={{ maxWidth: `min(100%, calc(76svh * ${current.ratio}))` }}>
              <Compare key={current.id} pair={current} priority sizes="(min-width:1024px) 900px, 96vw" />
            </div>
            <div className="mt-3 flex justify-between">
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setOpen((open! - 1 + items.length) % items.length)}><Icon name="arrow" size={16} className="rotate-180" />Précédente</button>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setOpen((open! + 1) % items.length)}>Suivante<Icon name="arrow" size={16} /></button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}

/** Sélecteur compact pour la page d'accueil. */
export function HomeCompare() {
  const set = [16, 1, 7, 8, 15, 2].map((id) => gallery.find((g) => g.id === id)).filter((g): g is Pair => !!g);
  const [i, setI] = useState(0);
  if (!set.length) return null;
  const p = set[i]!;
  return (
    <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_.9fr] lg:gap-14">
      <div className="mx-auto w-full" style={{ maxWidth: `min(100%, calc(68svh * ${p.ratio}))` }}>
        <Compare key={p.id} pair={p} sizes="(min-width:1024px) 600px, 92vw" className="shadow-lift" />
      </div>
      <div>
        <p className="font-display text-xl font-bold text-navy">{p.title}</p>
        <p className="mt-1 text-sm text-muted">{services.find((s) => s.slug === p.service)?.title} · glissez le curseur pour comparer</p>
        <ul className="mt-6 grid grid-cols-3 gap-2.5" aria-label="Choisir une réalisation">
          {set.map((x, k) => (
            <li key={x.id}>
              <button type="button" onClick={() => setI(k)} aria-label={`Afficher : ${x.title}`} aria-pressed={i === k}
                className={cn("relative block aspect-4/3 w-full cursor-pointer overflow-hidden rounded-xl border-2 transition-all", i === k ? "border-turq shadow-soft" : "border-transparent opacity-70 hover:opacity-100")}>
                <Image src={pairSrc(x.id).before} alt="" fill sizes="140px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm text-muted">Photographies réelles de chantiers OGEP NETTOYAGE.</p>
      </div>
    </div>
  );
}
