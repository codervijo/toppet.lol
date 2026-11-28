import type { ReactNode } from "react";
import { Home, PlusCircle, Trophy, Users, Crown as CrownIcon } from "lucide-react";
import { SEASONS, type SeasonId } from "../../lib/season";
import { href } from "../../lib/links";
import { useSeason } from "./season-context";
import { cn } from "../../lib/utils";

const NAV = [
  { to: href.home, label: "Home", icon: Home },
  { to: href.leaderboard, label: "Ranks", icon: Trophy },
  { to: href.register, label: "Enter", icon: PlusCircle },
  { to: href.referrals, label: "Invite", icon: Users },
  { to: href.hallOfFame, label: "Legends", icon: CrownIcon },
] as const;

// Replaces TanStack's activeOptions={{ exact: to === "/" }}.
const isActive = (to: string, path: string) => (to === "/" ? path === "/" : path.startsWith(to));

export function Shell({ children, currentPath }: { children: ReactNode; currentPath: string }) {
  const { season, setSeason } = useSeason();
  return (
    <div className="pb-24 md:pb-0">
      <div className="overflow-hidden border-b-2 border-foreground bg-secondary py-1.5 text-secondary-foreground">
        <div className="animate-ticker flex w-max gap-8 whitespace-nowrap text-xs font-bold">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k} className="flex gap-8">
              {season.decor.map((d, i) => <span key={i}>{d} {season.title} · Trophy: {season.prize}</span>)}
            </span>
          ))}
        </div>
      </div>
      <header className="sticky top-0 z-40 border-b-2 border-foreground bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
          <a href={href.home} className="flex items-center font-display text-2xl font-black tracking-tight">
            <span className="text-primary">Top</span>Pet<span className="text-gold-deep">.lol</span>
          </a>
          <nav className="hidden items-center gap-1 md:flex">
            {NAV.map((n) => (
              <a key={n.to} href={n.to} className={cn("rounded-xl px-3 py-2 text-sm font-bold hover:bg-muted", isActive(n.to, currentPath) && "bg-muted")}>{n.label}</a>
            ))}
          </nav>
          <a href={href.register} className="rounded-xl border-2 border-foreground bg-primary px-3 py-1.5 font-display text-sm font-extrabold text-primary-foreground shadow-pop">+ Enter pet</a>
        </div>
      </header>
      <main>{children}</main>
      <footer className="mt-16 border-t-2 border-foreground bg-stage px-4 py-10 text-stage-foreground">
        <div className="mx-auto max-w-5xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="font-display text-2xl font-black">TopPet<span className="text-gold">.lol</span></div>
              <p className="text-sm opacity-75">The internet decides who's cutest. Every single season.</p>
            </div>
            <a href="https://lamill.com" target="_blank" rel="noreferrer" className="rounded-2xl border-2 border-gold bg-gold-grad px-4 py-2 font-display font-extrabold text-gold-foreground">Built by LaMill</a>
          </div>
          <div>
            <div className="mb-2 text-xs font-bold uppercase tracking-widest opacity-70">Preview seasonal theme</div>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(SEASONS) as SeasonId[]).map((id) => (
                <button key={id} onClick={() => setSeason(id)} className={cn("rounded-full border-2 px-3 py-1 text-sm font-bold", season.id === id ? "border-gold bg-gold text-gold-foreground" : "border-stage-foreground/40")}>
                  {SEASONS[id].emoji} {SEASONS[id].shortTitle}
                </button>
              ))}
            </div>
          </div>
          <p className="text-xs opacity-60">Prototype · all pets, people, votes and amounts shown are sample data.</p>
        </div>
      </footer>
      <nav className="fixed inset-x-0 bottom-0 z-50 border-t-2 border-foreground bg-card md:hidden" aria-label="Main">
        <div className="grid grid-cols-5">
          {NAV.map((n) => (
            <a key={n.to} href={n.to} className={cn("flex flex-col items-center gap-0.5 py-2 text-[11px] font-bold text-muted-foreground", isActive(n.to, currentPath) && "text-primary")}>
              <n.icon className={cn("h-6 w-6", n.to === href.register && "h-8 w-8 text-primary")} />
              {n.label}
            </a>
          ))}
        </div>
      </nav>
    </div>
  );
}
