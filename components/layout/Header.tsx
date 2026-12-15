"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/lib/site";
import { services } from "@/lib/services";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";

export function Header() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  // L'état est lié à la page courante : il se referme tout seul à chaque navigation.
  const [menuAt, setMenuAt] = useState<string | null>(null);
  const [dropAt, setDropAt] = useState<string | null>(null);
  const menu = menuAt === path, drop = dropAt === path;
  const setMenu = (v: boolean | ((x: boolean) => boolean)) => setMenuAt((cur) => ((typeof v === "function" ? v(cur === path) : v) ? path : null));
  const setDrop = (v: boolean | ((x: boolean) => boolean)) => setDropAt((cur) => ((typeof v === "function" ? v(cur === path) : v) ? path : null));
  const dropRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    if (!menu) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setMenu(false); burgerRef.current?.focus(); } };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [menu]);
  useEffect(() => {
    if (!drop) return;
    const out = (e: MouseEvent) => { if (!dropRef.current?.contains(e.target as Node)) setDrop(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setDrop(false); };
    document.addEventListener("mousedown", out); document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", out); document.removeEventListener("keydown", esc); };
  }, [drop]);

  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <>
      <div className="hidden bg-navy text-[0.82rem] text-white md:block">
        <div className="container-x flex items-center justify-between gap-6 py-2">
          <p className="flex items-center gap-2"><Icon name="calendar" size={15} className="text-turq" />Entreprise créée en {site.founded}</p>
          <p className="flex items-center gap-2"><Icon name="zap" size={15} className="text-turq" />{site.availability}</p>
          <p className="flex items-center gap-2 text-white/85"><Icon name="pin" size={15} className="text-turq" />{site.region} · Orléans, Montargis, Gien</p>
          <a href={site.phoneHref} className="flex items-center gap-2 font-display font-bold tracking-wide hover:text-turq"><Icon name="phone" size={15} className="text-turq" />{site.phone}</a>
        </div>
      </div>

      <header className={cn("sticky top-0 z-50 border-b transition-all duration-300", scrolled ? "border-line bg-white/80 shadow-soft backdrop-blur-xl" : "border-transparent bg-white")}>
        <div className={cn("container-x flex items-center justify-between gap-4 transition-all duration-300", scrolled ? "h-14 md:h-16" : "h-16 md:h-22")}>
          <Link href="/" aria-label="OGEP NETTOYAGE — accueil" className="shrink-0">
            <Image src="/brand/logo-800.webp" alt="OGEP NETTOYAGE" width={800} height={752} priority sizes="120px"
              className={cn("w-auto mix-blend-multiply transition-all duration-300", scrolled ? "h-11 md:h-12" : "h-14 md:h-16")} />
          </Link>

          <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
            {nav.map((n) =>
              "children" in n ? (
                <div key={n.href} ref={dropRef} className="relative" onMouseEnter={() => setDrop(true)} onMouseLeave={() => setDrop(false)}>
                  <div className="flex items-center">
                    <Link href={n.href} aria-current={active(n.href) ? "page" : undefined} className={cn("rounded-lg px-3 py-2 text-[0.93rem] font-medium text-navy hover:text-deep", active(n.href) && "text-deep")}>{n.label}</Link>
                    <button type="button" aria-label="Afficher les prestations" aria-expanded={drop} aria-haspopup="true" onClick={() => setDrop((v) => !v)} className="-ml-1.5 cursor-pointer rounded-md p-1.5 text-navy hover:text-deep">
                      <Icon name="chevron" size={15} className={cn("transition-transform", drop && "rotate-180")} />
                    </button>
                  </div>
                  <div className={cn("absolute top-full left-1/2 w-88 -translate-x-1/2 pt-3 transition-all duration-200", drop ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0")}>
                    <ul className="card grid gap-0.5 p-2">
                      {services.map((s) => (
                        <li key={s.slug}>
                          <Link href={`/prestations/${s.slug}`} tabIndex={drop ? 0 : -1} className="flex items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-glacier">
                            <span className="grid size-9 place-items-center rounded-lg bg-glacier text-deep"><Icon name={s.icon === "home" ? "home" : s.icon === "truck" ? "truck" : s.icon === "heart" ? "heart" : s.icon === "sparkles" ? "sparkles" : s.icon === "droplets" ? "droplets" : "calendar"} size={18} /></span>
                            <span><span className="block text-sm font-semibold text-navy">{s.title}</span><span className="block text-xs text-muted">{s.short}</span></span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <Link key={n.href} href={n.href} aria-current={active(n.href) ? "page" : undefined} className={cn("relative rounded-lg px-3 py-2 text-[0.93rem] font-medium text-navy hover:text-deep after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-turq after:transition-transform hover:after:scale-x-100", active(n.href) && "text-deep after:scale-x-100")}>{n.label}</Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-2">
            <Button href="/devis" size="sm" icon="arrow" className="hidden lg:inline-flex">Demander un devis</Button>
            <a href={site.phoneHref} aria-label={`Appeler le ${site.phone}`} className="pulse-ring grid size-11 place-items-center rounded-full bg-turq text-white lg:hidden"><Icon name="phone" size={20} /></a>
            <button ref={burgerRef} type="button" aria-label={menu ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={menu} aria-controls="mobile-menu" onClick={() => setMenu((v) => !v)} className="grid size-11 cursor-pointer place-items-center rounded-xl border border-line text-navy lg:hidden">
              <span className="relative block h-3.5 w-5">
                <span className={cn("absolute left-0 h-0.5 w-5 rounded bg-current transition-all duration-300", menu ? "top-1.5 rotate-45" : "top-0")} />
                <span className={cn("absolute top-1.5 left-0 h-0.5 w-5 rounded bg-current transition-opacity duration-200", menu && "opacity-0")} />
                <span className={cn("absolute left-0 h-0.5 w-5 rounded bg-current transition-all duration-300", menu ? "top-1.5 -rotate-45" : "top-3")} />
              </span>
            </button>
          </div>
        </div>

        <div id="mobile-menu" hidden={!menu} className={cn("fixed inset-x-0 top-14 bottom-0 z-40 overflow-y-auto bg-white lg:hidden", menu ? "animate-[rise_.3s_ease_both]" : "")}>
          <nav aria-label="Navigation mobile" className="container-x grid gap-1 py-6 pb-32">
            {nav.map((n) => (
              <div key={n.href}>
                <Link href={n.href} className={cn("flex min-h-12 items-center justify-between rounded-xl px-3 font-display text-lg font-bold text-navy", active(n.href) && "bg-glacier text-deep")}>{n.label}</Link>
                {"children" in n && (
                  <ul className="mb-2 ml-3 grid gap-0.5 border-l-2 border-line pl-3">
                    {services.map((s) => (<li key={s.slug}><Link href={`/prestations/${s.slug}`} className="flex min-h-11 items-center rounded-lg px-3 text-[0.95rem] text-muted hover:text-deep">{s.title}</Link></li>))}
                  </ul>
                )}
              </div>
            ))}
            <div className="mt-4 grid gap-3">
              <Button href="/devis" icon="arrow">Demander un devis</Button>
              <Button href={site.phoneHref} variant="outline" icon="phone">{site.phone}</Button>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
