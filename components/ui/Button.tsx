import Link from "next/link";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "./Icon";

type Variant = "primary" | "outline" | "light" | "ghost-light";
export function Button({
  href, variant = "primary", children, icon, size, className, ...rest
}: {
  href: string; variant?: Variant; icon?: IconName | "arrow"; size?: "sm"; className?: string; children: React.ReactNode;
} & Omit<React.ComponentProps<"a">, "href">) {
  const cls = cn("btn", `btn-${variant}`, size === "sm" && "btn-sm", className);
  const inner = (<>{icon && icon !== "arrow" && <Icon name={icon} size={18} />}{children}{icon === "arrow" && <Icon name="arrow" size={18} className="arrow" />}</>);
  if (/^(tel:|mailto:|https?:)/.test(href)) {
    const ext = href.startsWith("http");
    return <a href={href} className={cls} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>{inner}</a>;
  }
  return <Link href={href} className={cls} {...rest}>{inner}</Link>;
}
