import { useState } from "react";
import { byBids, byVotes } from "../../lib/sample-data";
import { PetRow } from "./pet-row";
import { cn } from "../../lib/utils";

export function Leaderboards({ limit = 5 }: { limit?: number }) {
  const [tab, setTab] = useState<"votes" | "bids">("votes");
  const list = (tab === "votes" ? byVotes : byBids).slice(0, limit);
  return (
    <div>
      <div role="tablist" className="mb-4 grid grid-cols-2 rounded-2xl border-2 border-foreground bg-card p-1">
        {([["votes", "❤️ Popularity", "Free votes"], ["bids", "💰 Top Bids", "Paid boosts"]] as const).map(([id, label, sub]) => (
          <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className={cn("rounded-xl px-3 py-2 text-left transition-colors", tab === id ? "bg-foreground text-background" : "hover:bg-muted")}>
            <div className="font-display text-sm font-extrabold">{label}</div>
            <div className="text-[10px] opacity-70">{sub}</div>
          </button>
        ))}
      </div>
      <div className="space-y-3">
        {list.map((p, i) => <PetRow key={p.id} pet={p} rank={i + 1} metric={tab} />)}
      </div>
    </div>
  );
}
