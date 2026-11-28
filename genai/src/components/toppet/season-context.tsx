import { createContext, useContext, useState, type ReactNode } from "react";
import { DEFAULT_SEASON, SEASONS, type Season, type SeasonId } from "@/lib/season";

interface Ctx { season: Season; setSeason: (id: SeasonId) => void }
const SeasonCtx = createContext<Ctx | null>(null);

export function SeasonProvider({ children }: { children: ReactNode }) {
  const [id, setId] = useState<SeasonId>(DEFAULT_SEASON);
  return (
    <SeasonCtx.Provider value={{ season: SEASONS[id], setSeason: setId }}>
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
