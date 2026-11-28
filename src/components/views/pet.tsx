import { href } from "../../lib/links";
import { Root } from "../toppet/root";
import { Crown, RankBadge, SampleTag } from "../toppet/bits";
import { PopLink } from "../toppet/pop-button";
import { ShareButtons } from "../toppet/share-buttons";
import { bidRank, byVotes, fmt, getPet, popRank, usd } from "../../lib/sample-data";


function PetPage({ petId }: { petId: string }) {
  const pet = getPet(petId)!; // getStaticPaths only emits known ids
  const rank = popRank(pet.id);
  const ahead = byVotes[rank - 2];
  const gap = ahead ? ahead.votes - pet.votes : 0;
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 md:grid md:grid-cols-2 md:gap-10 md:py-10">
      <div className="relative">
        {rank === 1 && <Crown className="animate-float absolute -top-8 left-1/2 z-10 h-16 w-20 -translate-x-1/2" />}
        <img src={pet.image} alt={pet.name} width={1024} height={1024} className={`aspect-square w-full rounded-[2rem] border-4 object-cover shadow-pop ${rank === 1 ? "border-gold" : "border-foreground"}`} />
        <RankBadge rank={rank} className="absolute left-4 top-4 h-14 min-w-14 text-xl" />
        <SampleTag className="absolute right-4 top-4" />
      </div>
      <div className="mt-6 md:mt-0">
        <div className="text-sm font-bold text-muted-foreground">{pet.breed} · {pet.city} · by {pet.owner}</div>
        <h1 className="font-display text-6xl font-black leading-none">{pet.name}</h1>
        <p className="mt-2 text-lg">{pet.bio}</p>
        <div className="mt-5 grid grid-cols-3 gap-2">
          {[["❤️ Votes", fmt(pet.votes)], ["💰 Bids", usd(pet.bidTotal)], ["🔥 Today", `+${fmt(pet.votesToday)}`]].map(([k, v]) => (
            <div key={k} className="rounded-2xl border-2 border-foreground bg-card p-3 text-center shadow-pop">
              <div className="font-display text-xl font-black tabular-nums">{v}</div>
              <div className="text-[11px] font-bold text-muted-foreground">{k}</div>
            </div>
          ))}
        </div>
        <div className="mt-3 flex gap-2 text-sm font-bold">
          <span className="rounded-full bg-muted px-3 py-1">Popularity #{rank}</span>
          <span className="rounded-full bg-muted px-3 py-1">Top Bids #{bidRank(pet.id)}</span>
        </div>
        {ahead && <div className="mt-4 rounded-2xl border-2 border-dashed border-primary bg-primary/10 p-3 text-sm font-bold">Only <span className="text-primary">{fmt(gap)} votes</span> behind {ahead.name} for #{rank - 1}! 😱</div>}
        <div className="mt-5 grid gap-3">
          <PopLink href={href.support(pet.id, "vote")} variant="primary" className="py-4 text-lg">❤️ Help {pet.name} win — vote free</PopLink>
          <div className="grid grid-cols-2 gap-3">
            <PopLink href={href.support(pet.id, "bid")} variant="gold">💰 Boost bid</PopLink>
            <PopLink href={href.invite()} variant="light">🥊 Challenge</PopLink>
          </div>
        </div>
        <div className="mt-8 rounded-3xl border-2 border-foreground bg-card p-4 shadow-pop">
          <div className="mb-3 flex items-center justify-between"><h2 className="font-display text-xl font-black">Share to get votes</h2><a href={href.share(pet.id)} className="text-sm font-bold text-primary">Make a card →</a></div>
          <ShareButtons text={`Help ${pet.name} become the cutest pet in the world! 🐾 toppet.lol/p/${pet.id}`} />
        </div>
      </div>
    </div>
  );
}

export default function PetView({ petId }: { petId: string }) {
  return <Root currentPath="/pet/"><PetPage petId={petId} /></Root>;
}
