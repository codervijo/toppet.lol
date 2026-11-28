import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { DEFAULT_SEASON, SEASONS, type Season, type SeasonId } from "../../lib/season";

interface Ctx { season: Season; setSeason: (id: SeasonId) => void }
const SeasonCtx = createContext<Ctx | null>(null);

// Astro port: each page is its own island, so the previewed season is persisted
// in localStorage to survive navigation (the TanStack SPA kept it in memory).
const KEY = "toppet:season";

export function SeasonProvider({ children }: { children: ReactNode }) {
  const [id, setId] = useState<SeasonId>(DEFAULT_SEASON);
  useEffect(() => {
    const saved = window.localStorage.getItem(KEY);
    if (saved && saved in SEASONS) setId(saved as SeasonId);
  }, []);
  const setSeason = (next: SeasonId) => {
    setId(next);
    window.localStorage.setItem(KEY, next);
  };
  return (
    <SeasonCtx.Provider value={{ season: SEASONS[id], setSeason }}>
      <div data-season={id} className="min-h-screen bg-background text-foreground">
        {children}
      </div>
    </SeasonCtx.Provider>
  );
}

export function useSeason() {
  const c = useContext(SeasonCtx);
  if (!c) throw new Error("useSeason outside SeasonProvider");
  return c;
}
