import { cn } from "@/lib/cn";
export function Reveal({ children, delay = 0, className, as: Tag = "div" }: { children: React.ReactNode; delay?: number; className?: string; as?: "div" | "li" | "section" | "article" }) {
  return <Tag className={cn("reveal", className)} style={{ ["--d" as string]: `${delay}ms` }}>{children}</Tag>;
}
