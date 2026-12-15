import { cn } from "@/lib/cn";
export function Section({ children, className, tone = "white", id, label }: { children: React.ReactNode; className?: string; tone?: "white" | "glacier" | "navy"; id?: string; label?: string }) {
  return (
    <section id={id} aria-label={label} className={cn("relative py-16 md:py-24", tone === "glacier" && "bg-glacier", tone === "navy" && "bg-navy text-white", className)}>
      <div className="container-x">{children}</div>
    </section>
  );
}
export function SectionHead({ eyebrow, title, lead, center, light }: { eyebrow?: string; title: string; lead?: string; center?: boolean; light?: boolean }) {
  return (
    <header className={cn("reveal mb-10 max-w-3xl md:mb-14", center && "mx-auto text-center")}>
      {eyebrow && <p className={cn("eyebrow", light && "text-turq")}>{eyebrow}</p>}
      <h2 className={cn("mt-2 text-[clamp(1.6rem,3.4vw,2.5rem)] leading-[1.12] font-extrabold", light && "text-white")}>{title}</h2>
      {lead && <p className={cn("mt-4 text-[1.05rem] leading-relaxed", light ? "text-white/80" : "text-muted")}>{lead}</p>}
    </header>
  );
}
