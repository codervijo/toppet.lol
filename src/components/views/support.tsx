import { href } from "../../lib/links";
import { Root } from "../toppet/root";
import { useState } from "react";
import { toast } from "sonner";
import { Confetti, RankBadge, SampleTag } from "../toppet/bits";
import { PopLink } from "../toppet/pop-button";
import { ShareButtons } from "../toppet/share-buttons";
import { fmt, getPet, popRank } from "../../lib/sample-data";
import { cn } from "../../lib/utils";


function Support({ petId }: { petId: string }) {
  const pet = getPet(petId)!; // getStaticPaths only emits known ids
  const [voted, setVoted] = useState(false);
  const votes = pet.votes + (voted ? 1 : 0);
  const done = voted;

  return (
    <div className="mx-auto max-w-md px-4 py-6">
      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
        <img src={pet.image} alt={pet.name} className="h-16 w-16 rounded-2xl border-2 border-foreground object-cover" />
        <div className="min-w-0"><div className="truncate font-display text-2xl font-black">{pet.name}</div><div className="text-sm text-muted-foreground">{fmt(votes)} votes</div></div>
        <RankBadge rank={popRank(pet.id)} />
      </div>

      <div className="mt-6 text-center">
        <p className="text-muted-foreground">1 free vote every 24h. Counts toward the <b>Popularity</b> crown.</p>
        <button disabled={voted} onClick={() => { setVoted(true); toast.success(`You voted for ${pet.name}! ❤️`); }} className={cn("animate-pop mx-auto mt-6 flex h-48 w-48 flex-col items-center justify-center rounded-full border-4 border-foreground font-display text-3xl font-black shadow-pop transition-transform active:scale-95", voted ? "bg-secondary text-secondary-foreground" : "bg-primary text-primary-foreground hover:scale-105")}>
          <span className="text-6xl">{voted ? "✅" : "❤️"}</span>{voted ? "Voted!" : "VOTE"}
        </button>
        {!voted && <p className="mt-4 text-xs text-muted-foreground">No sign-up needed for your first vote (prototype)</p>}
      </div>

      {done && (
        <div className="animate-pop mt-8 rounded-3xl border-2 border-foreground bg-card p-4 shadow-pop">
          <div className="font-display text-xl font-black">Now multiply your impact 🚀</div>
          <p className="mb-4 text-sm text-muted-foreground">Every friend who votes through your link gives {pet.name} +1 and you bonus votes.</p>
          <ShareButtons size="sm" text={`I just voted for ${pet.name}! Help them win 🐾`} />
          <PopLink href={href.share(pet.id)} variant="primary" className="mt-4 w-full">Get my share card</PopLink>
        </div>
      )}
      <div className="mt-6 text-center"><SampleTag /></div>
      <Confetti show={done} />
    </div>
  );
}

export default function SupportView({ petId }: { petId: string }) {
  return <Root currentPath="/support/"><Support petId={petId} /></Root>;
}
