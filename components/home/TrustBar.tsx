import { reassurance } from "@/lib/site";
import { Icon, type IconName } from "@/components/ui/Icon";

export function TrustBar() {
  return (
    <section aria-label="Nos garanties" className="relative z-10 -mt-14 md:-mt-16">
      <div className="container-x">
        <ul className="card grid grid-cols-2 gap-x-4 gap-y-5 p-5 shadow-lift sm:p-6 lg:grid-cols-5 lg:divide-x lg:divide-line lg:items-stretch lg:gap-y-0 lg:p-0">
          {reassurance.map((r, i) => (
            <li key={r.title} className={`flex items-start gap-3 lg:flex-col lg:items-center lg:p-5 lg:text-center ${i === reassurance.length - 1 ? "col-span-2 lg:col-span-1" : ""}`}>
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-glacier text-deep lg:size-11"><Icon name={r.icon as IconName} size={22} /></span>
              <span className="min-w-0 hyphens-auto [overflow-wrap:break-word]"><span className="block font-display text-[0.86rem] sm:text-[0.9rem] leading-snug font-bold text-navy">{r.title}</span><span className="mt-0.5 block text-[0.8rem] leading-snug text-muted">{r.text}</span></span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
