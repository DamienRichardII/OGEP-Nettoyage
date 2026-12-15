import Link from "next/link";
import { site } from "@/lib/site";
import { Icon } from "@/components/ui/Icon";

export function MobileBar() {
  return (
    <div className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/92 backdrop-blur-lg md:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
      <div className="grid grid-cols-2 gap-2 p-2.5">
        <a href={site.phoneHref} className="btn btn-outline"><Icon name="phone" size={18} />Appeler</a>
        <Link href="/devis" className="btn btn-primary">Demander un devis<Icon name="arrow" size={18} /></Link>
      </div>
    </div>
  );
}
