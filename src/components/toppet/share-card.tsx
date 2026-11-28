import type { Pet } from "../../lib/sample-data";
import { fmt } from "../../lib/sample-data";
import { useSeason } from "./season-context";
import { Crown } from "./bits";
import { cn } from "../../lib/utils";

export type CardStyle = "gold" | "festive" | "story";

export function ShareCard({ pet, rank, style = "gold", className }: { pet: Pet; rank: number; style?: CardStyle; className?: string }) {
  const { season } = useSeason();
  const frame = style === "gold" ? "bg-gold-grad" : style === "festive" ? "bg-primary-grad" : "bg-stage";
  return (
    <div className={cn("relative overflow-hidden rounded-[2rem] border-4 border-foreground p-3 shadow-pop", frame, style === "story" ? "aspect-[9/16]" : "aspect-[4/5]", className)}>
      <div className="relative h-full overflow-hidden rounded-[1.5rem] border-2 border-foreground">
        <img src={pet.image} alt={pet.name} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-stage via-stage/10 to-transparent" />
        <div className="absolute left-3 top-3 rounded-full border-2 border-foreground bg-card px-3 py-1 font-display text-xs font-extrabold">{season.emoji} {season.shortTitle}</div>
        <div className="absolute right-3 top-2 text-center">
          <Crown className="mx-auto h-8 w-10" />
          <div className="font-display text-3xl font-black text-gold [text-shadow:0_2px_0_var(--foreground)]">#{rank}</div>
        </div>
        <div className="absolute inset-x-0 bottom-0 p-4 text-stage-foreground">
          <div className="text-xs font-bold uppercase tracking-widest text-gold">World ranking</div>
          <div className="font-display text-4xl font-black leading-none">{pet.name}</div>
          <div className="mt-1 text-sm opacity-90">{fmt(pet.votes)} votes · {pet.city}</div>
          <div className="mt-3 flex items-center justify-between rounded-xl bg-card/95 px-3 py-2 text-foreground">
            <span className="font-display text-sm font-extrabold">Help me win! 🗳️</span>
            <span className="font-display text-sm font-black text-primary">TopPet.lol</span>
          </div>
        </div>
      </div>
    </div>
  );
}
