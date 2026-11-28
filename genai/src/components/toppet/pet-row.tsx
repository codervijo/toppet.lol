import { Link } from "@tanstack/react-router";
import type { Pet } from "@/lib/sample-data";
import { fmt, usd } from "@/lib/sample-data";
import { RankBadge } from "./bits";

export function PetRow({ pet, rank, metric }: { pet: Pet; rank: number; metric: "votes" | "bids" }) {
  return (
    <Link to="/pet/$petId" params={{ petId: pet.id }} className="grid grid-cols-[auto_auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border-2 border-foreground bg-card p-2 pr-4 shadow-pop transition-transform hover:-translate-y-0.5">
      <RankBadge rank={rank} />
      <img src={pet.image} alt={pet.name} loading="lazy" width={56} height={56} className="h-14 w-14 shrink-0 rounded-xl border-2 border-foreground object-cover" />
      <div className="min-w-0">
        <div className="truncate font-display text-lg font-extrabold">{pet.name}</div>
        <div className="truncate text-xs text-muted-foreground">{pet.breed} · {pet.city}</div>
      </div>
      <div className="text-right">
        <div className="font-display text-lg font-black tabular-nums">{metric === "votes" ? fmt(pet.votes) : usd(pet.bidTotal)}</div>
        <div className="text-[10px] font-bold uppercase text-muted-foreground">{metric === "votes" ? "votes" : "bid total"}</div>
      </div>
    </Link>
  );
}
