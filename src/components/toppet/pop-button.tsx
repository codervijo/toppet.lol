import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

const variants = {
  primary: "bg-primary text-primary-foreground",
  gold: "bg-gold-grad text-gold-foreground",
  green: "bg-secondary text-secondary-foreground",
  light: "bg-card text-foreground",
};
export type PopVariant = keyof typeof variants;
export const popClass = (v: PopVariant = "primary", extra?: string) =>
  cn("inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-foreground px-5 py-3 font-display text-base font-extrabold shadow-pop transition-transform hover:-translate-y-0.5 active:translate-y-1 active:shadow-none", variants[v], extra);

export function PopLink({ href, variant, className, children }: { href: string; variant?: PopVariant; className?: string; children: ReactNode }) {
  return <a href={href} className={popClass(variant, className)}>{children}</a>;
}
