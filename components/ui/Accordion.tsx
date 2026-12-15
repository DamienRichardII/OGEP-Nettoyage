"use client";
import { useId, useState } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

export function Accordion({ items, columns = false }: { items: { q: string; a: string }[]; columns?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  const id = useId();
  return (
    <div className={cn("grid items-start gap-3", columns && "lg:grid-cols-2")}>
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q} className={cn("card overflow-hidden", isOpen && "border-turq/60")}>
            <h3 className="m-0 text-base font-semibold">
              <button type="button" id={`${id}-b${i}`} aria-expanded={isOpen} aria-controls={`${id}-p${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left font-display text-[0.97rem] font-semibold text-navy">
                <span>{it.q}</span>
                <span className={cn("grid size-7 shrink-0 place-items-center rounded-full bg-glacier text-deep transition-transform duration-300", isOpen && "rotate-180 bg-turq/20")}>
                  <Icon name="chevron" size={16} />
                </span>
              </button>
            </h3>
            <div id={`${id}-p${i}`} role="region" aria-labelledby={`${id}-b${i}`} data-open={isOpen} className="acc-panel">
              <div><p className="px-5 pb-5 text-[0.95rem] leading-relaxed text-muted">{it.a}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
