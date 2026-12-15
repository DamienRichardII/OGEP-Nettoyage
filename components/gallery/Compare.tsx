"use client";
import Image from "next/image";
import { useId, useRef, useState } from "react";
import { pairSrc, type Pair } from "@/lib/gallery";
import { cn } from "@/lib/cn";

/** Comparateur avant/après : glisser (souris/tactile), clavier (flèches), lecteurs d'écran (input range). */
export function Compare({ pair, priority = false, sizes = "(min-width:1024px) 520px, 92vw", className, rounded = true }: {
  pair: Pair; priority?: boolean; sizes?: string; className?: string; rounded?: boolean;
}) {
  const [pos, setPos] = useState(50);
  const [touched, setTouched] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const id = useId();
  const src = pairSrc(pair.id);

  const fromPointer = (clientX: number) => {
    const r = box.current!.getBoundingClientRect();
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
    setTouched(true);
  };

  return (
    <div
      ref={box}
      className={cn("group relative w-full touch-pan-y overflow-hidden bg-glacier select-none", rounded && "rounded-2xl", className)}
      style={{ aspectRatio: pair.ratio }}
      onPointerDown={(e) => { if (e.pointerType === "mouse") { (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); fromPointer(e.clientX); } }}
      onPointerMove={(e) => { if (e.pointerType === "mouse" && e.buttons === 1) fromPointer(e.clientX); }}
      onTouchStart={(e) => fromPointer(e.touches[0]!.clientX)}
      onTouchMove={(e) => fromPointer(e.touches[0]!.clientX)}
    >
      <Image src={src.after} alt={`Après intervention : ${pair.title}`} fill sizes={sizes} priority={priority} className="object-cover" draggable={false} />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={src.before} alt={`Avant intervention : ${pair.title}`} fill sizes={sizes} priority={priority} className="object-cover" draggable={false} />
      </div>
      <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-navy/85 px-3 py-1 font-display text-xs font-bold tracking-wider text-white uppercase backdrop-blur">Avant</span>
      <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-turq-700/90 px-3 py-1 font-display text-xs font-bold tracking-wider text-white uppercase backdrop-blur">Après</span>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_0_1px_rgb(11_45_85/.25)]" style={{ left: `${pos}%` }}>
        <span className={cn("absolute top-1/2 left-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-navy shadow-lift", !touched && "pulse-ring")}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 7-5 5 5 5M15 7l5 5-5 5" /></svg>
        </span>
      </div>
      <label htmlFor={id} className="sr-only">Curseur de comparaison avant / après — {pair.title}</label>
      <input id={id} type="range" min={0} max={100} step={1} value={pos} onChange={(e) => { setPos(Number(e.target.value)); setTouched(true); }}
        className="absolute inset-0 size-full cursor-ew-resize opacity-0" aria-valuetext={`${Math.round(pos)} % avant`} tabIndex={0} />
      <span className="pointer-events-none absolute inset-0 rounded-[inherit] ring-0 ring-turq group-has-focus-visible:ring-4" />
    </div>
  );
}
