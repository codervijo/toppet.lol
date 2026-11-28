import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Confetti, RankBadge, SampleTag } from "@/components/toppet/bits";
import { PopLink, popClass } from "@/components/toppet/pop-button";
import { ShareButtons } from "@/components/toppet/share-buttons";
import { bidRank, fmt, getPet, popRank, usd } from "@/lib/sample-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/support/$petId")({
  validateSearch: (search: Record<string, unknown>) => ({ mode: search["mode"] === "bid" ? ("bid" as const) : ("vote" as const) }),
  loader: ({ params }) => {
    const pet = getPet(params.petId);
    if (!pet) throw notFound();
    return { pet };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `Support ${loaderData.pet.name} — TopPet.lol` : "Support — TopPet.lol" },
      { name: "description", content: "Vote free or boost with a bid." },
      { property: "og:title", content: "Support a pet on TopPet.lol" },
      { property: "og:description", content: "Vote free or boost with a bid." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  notFoundComponent: () => <div className="p-10 text-center">Pet not found. <Link to="/" className="text-primary underline">Home</Link></div>,
  errorComponent: () => <div className="p-10 text-center">Something went wrong.</div>,
  component: Support,
});

const AMOUNTS = [5, 10, 25, 50, 100];

function Support() {
  const { pet } = Route.useLoaderData();
  const { mode } = Route.useSearch();
  const [voted, setVoted] = useState(false);
  const [amount, setAmount] = useState(25);
  const [bidDone, setBidDone] = useState(false);
  const votes = pet.votes + (voted ? 1 : 0);
  const done = voted || bidDone;

  return (
    <div className="mx-auto max-w-md px-4 py-6">
      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
        <img src={pet.image} alt={pet.name} className="h-16 w-16 rounded-2xl border-2 border-foreground object-cover" />
        <div className="min-w-0"><div className="truncate font-display text-2xl font-black">{pet.name}</div><div className="text-sm text-muted-foreground">{fmt(votes)} votes · {usd(pet.bidTotal + (bidDone ? amount : 0))}</div></div>
        <RankBadge rank={mode === "vote" ? popRank(pet.id) : bidRank(pet.id)} />
      </div>

      <div className="mt-5 grid grid-cols-2 rounded-2xl border-2 border-foreground bg-card p-1">
        <Link to="/support/$petId" params={{ petId: pet.id }} search={{ mode: "vote" }} className={cn("rounded-xl py-2 text-center font-display font-extrabold", mode === "vote" ? "bg-primary text-primary-foreground" : "")}>❤️ Free vote</Link>
        <Link to="/support/$petId" params={{ petId: pet.id }} search={{ mode: "bid" }} className={cn("rounded-xl py-2 text-center font-display font-extrabold", mode === "bid" ? "bg-gold-grad text-gold-foreground" : "")}>💰 Bid</Link>
      </div>

      {mode === "vote" ? (
        <div className="mt-6 text-center">
          <p className="text-muted-foreground">1 free vote every 24h. Counts toward the <b>Popularity</b> crown.</p>
          <button disabled={voted} onClick={() => { setVoted(true); toast.success(`You voted for ${pet.name}! ❤️`); }} className={cn("animate-pop mx-auto mt-6 flex h-48 w-48 flex-col items-center justify-center rounded-full border-4 border-foreground font-display text-3xl font-black shadow-pop transition-transform active:scale-95", voted ? "bg-secondary text-secondary-foreground" : "bg-primary text-primary-foreground hover:scale-105")}>
            <span className="text-6xl">{voted ? "✅" : "❤️"}</span>{voted ? "Voted!" : "VOTE"}
          </button>
          {!voted && <p className="mt-4 text-xs text-muted-foreground">No sign-up needed for your first vote (prototype)</p>}
        </div>
      ) : (
        <div className="mt-6">
          <p className="text-center text-muted-foreground">Bids count toward the <b>Top Bids</b> crown — a separate leaderboard. Popularity stays free.</p>
          <div className="mt-5 grid grid-cols-5 gap-2">
            {AMOUNTS.map((a) => (
              <button key={a} onClick={() => setAmount(a)} className={cn("rounded-2xl border-2 border-foreground py-3 font-display font-black", amount === a ? "bg-gold-grad text-gold-foreground shadow-pop" : "bg-card")}>${a}</button>
            ))}
          </div>
          <div className="mt-5 rounded-2xl border-2 border-foreground bg-card p-4 text-sm">
            <div className="flex justify-between"><span>Current #1 bid total</span><b>{usd(3260)}</b></div>
            <div className="mt-1 flex justify-between"><span>{pet.name} after your bid</span><b className="text-primary">{usd(pet.bidTotal + amount)}</b></div>
          </div>
          <button disabled={bidDone} onClick={() => { setBidDone(true); toast.success(`${usd(amount)} bid placed (prototype — no payment taken)`); }} className={popClass("gold", "mt-5 w-full py-4 text-lg")}>{bidDone ? "✅ Bid placed!" : `Place ${usd(amount)} bid`}</button>
          <p className="mt-2 text-center text-xs text-muted-foreground">Payments are not connected in this prototype.</p>
        </div>
      )}

      {done && (
        <div className="animate-pop mt-8 rounded-3xl border-2 border-foreground bg-card p-4 shadow-pop">
          <div className="font-display text-xl font-black">Now multiply your impact 🚀</div>
          <p className="mb-4 text-sm text-muted-foreground">Every friend who votes through your link gives {pet.name} +1 and you bonus votes.</p>
          <ShareButtons size="sm" text={`I just voted for ${pet.name}! Help them win 🐾`} />
          <PopLink to="/share/$petId" params={{ petId: pet.id }} variant="primary" className="mt-4 w-full">Get my share card</PopLink>
        </div>
      )}
      <div className="mt-6 text-center"><SampleTag /></div>
      <Confetti show={done} />
    </div>
  );
}
