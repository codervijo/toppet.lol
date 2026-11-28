import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useState } from "react";
import { Countdown, Crown, Confetti, SampleTag } from "@/components/toppet/bits";
import { Leaderboards } from "@/components/toppet/leaderboards";
import { PopLink } from "@/components/toppet/pop-button";
import { useSeason } from "@/components/toppet/season-context";
import { ACTIVITY, byVotes, fmt, getPet, usd } from "@/lib/sample-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TopPet.lol — Think your pet is the cutest in the world? Prove it." },
      { name: "description", content: "Enter your pet, rally your friends and climb the world's cutest pet leaderboard." },
      { property: "og:title", content: "TopPet.lol — Prove your pet is the cutest" },
      { property: "og:description", content: "Enter your pet, rally your friends and climb the leaderboard." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { season } = useSeason();
  const champ = byVotes[0]!;
  const [celebrate, setCelebrate] = useState(false);
  const done = useCallback(() => {}, []);

  return (
    <div>
      {/* Hero / reigning champion */}
      <section className="relative overflow-hidden bg-stage text-stage-foreground">
        <div className="pointer-events-none absolute inset-0 select-none text-4xl opacity-20" aria-hidden>
          {season.decor.map((d, i) => <span key={i} className="animate-float absolute" style={{ left: `${8 + i * 20}%`, top: `${10 + (i % 3) * 28}%`, animationDelay: `${i * 0.4}s` }}>{d}</span>)}
        </div>
        <div className="relative mx-auto grid max-w-5xl gap-8 px-4 pb-12 pt-8 md:grid-cols-2 md:items-center md:pt-14">
          <div className="order-2 md:order-1">
            <div className="mb-3 inline-flex rounded-full border-2 border-gold bg-stage px-3 py-1 text-xs font-bold text-gold">{season.emoji} {season.title}</div>
            <h1 className="font-display text-5xl font-black leading-[0.95] tracking-tight md:text-7xl">
              Think your pet is the cutest in the world? <span className="text-shine">Prove it.</span>
            </h1>
            <p className="mt-4 max-w-md text-lg opacity-85">Enter in 30 seconds. Rally your friends. Steal the crown. Winner takes {season.prize}.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <PopLink to="/register" variant="gold" className="text-lg">🐾 Enter my pet — free</PopLink>
              <PopLink to="/leaderboard" variant="light">See rankings</PopLink>
            </div>
            <div className="mt-8">
              <div className="mb-2 text-xs font-bold uppercase tracking-widest text-gold">Round ends in</div>
              <Countdown to={season.endsAt} />
            </div>
          </div>
          <div className="order-1 md:order-2">
            <div className="relative mx-auto max-w-sm">
              <Crown className="animate-float absolute -top-10 left-1/2 z-10 h-20 w-24 -translate-x-1/2" />
              <Link to="/pet/$petId" params={{ petId: champ.id }} className="block overflow-hidden rounded-[2rem] border-4 border-gold shadow-glow">
                <img src={champ.image} alt={`${champ.name}, reigning champion`} width={1024} height={1280} fetchPriority="high" className="aspect-[4/5] w-full object-cover" />
              </Link>
              <div className="absolute -bottom-6 left-1/2 w-[90%] -translate-x-1/2 rounded-2xl border-2 border-foreground bg-card p-3 text-center text-foreground shadow-pop">
                <div className="text-[10px] font-bold uppercase tracking-widest text-primary">👑 Reigning champion</div>
                <div className="font-display text-2xl font-black">{champ.name}</div>
                <div className="text-sm text-muted-foreground">{fmt(champ.votes)} votes · {champ.city}</div>
              </div>
              <SampleTag className="absolute right-3 top-3" />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4">
        {/* Quick CTAs */}
        <section className="mt-12 grid gap-3 sm:grid-cols-3">
          <PopLink to="/support/$petId" params={{ petId: champ.id }} search={{ mode: "vote" }} variant="primary" className="py-4">❤️ Vote free</PopLink>
          <PopLink to="/support/$petId" params={{ petId: byVotes[1]!.id }} search={{ mode: "bid" }} variant="gold" className="py-4">💰 Boost with a bid</PopLink>
          <button onClick={() => setCelebrate(true)} className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-foreground bg-secondary px-5 py-4 font-display font-extrabold text-secondary-foreground shadow-pop">🎉 Preview new-champion moment</button>
        </section>

        <div className="mt-12 grid gap-10 md:grid-cols-[1.3fr_1fr]">
          <section>
            <div className="mb-4 flex items-end justify-between gap-2">
              <h2 className="font-display text-3xl font-black">Leaderboard</h2>
              <SampleTag />
            </div>
            <Leaderboards />
            <Link to="/leaderboard" className="mt-4 block text-center font-bold text-primary underline-offset-4 hover:underline">See full rankings →</Link>
          </section>
          <section>
            <div className="mb-4 flex items-end justify-between gap-2">
              <h2 className="font-display text-3xl font-black">Live activity</h2>
              <span className="flex items-center gap-1 text-xs font-bold text-primary"><span className="h-2 w-2 animate-pulse rounded-full bg-primary" /> LIVE</span>
            </div>
            <ul className="space-y-2">
              {ACTIVITY.map((a, i) => {
                const pet = getPet(a.petId);
                if (!pet) return null;
                return (
                  <li key={i} className="animate-pop grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border-2 border-foreground/15 bg-card p-2" style={{ animationDelay: `${i * 80}ms` }}>
                    <img src={pet.image} alt="" loading="lazy" className="h-10 w-10 rounded-full border-2 border-foreground object-cover" />
                    <div className="min-w-0 text-sm">
                      <b>{a.who}</b>{" "}
                      {a.kind === "bid" ? <>bid <b className="text-gold-deep">{usd(a.amount ?? 0)}</b> on</> : a.kind === "vote" ? <>voted for</> : <>entered</>}{" "}
                      <b>{pet.name}</b>
                    </div>
                    <span className="text-xs text-muted-foreground">{a.ago}</span>
                  </li>
                );
              })}
            </ul>
            <div className="mt-6 rounded-3xl border-2 border-foreground bg-primary-grad p-5 text-primary-foreground shadow-pop">
              <div className="font-display text-xl font-black">Challenge a friend's pet 🥊</div>
              <p className="mt-1 text-sm opacity-90">Think your pet beats theirs? Send a head-to-head dare.</p>
              <PopLink to="/invite" variant="light" className="mt-3 w-full">Send a challenge</PopLink>
            </div>
          </section>
        </div>
      </div>

      <Confetti show={celebrate} onDone={done} />
      {celebrate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stage/80 p-6 backdrop-blur-sm" role="dialog" aria-label="New champion">
          <div className="animate-pop w-full max-w-sm rounded-[2rem] border-4 border-gold bg-card p-6 text-center shadow-glow">
            <Crown className="animate-float mx-auto h-16 w-20" />
            <div className="mt-2 text-xs font-bold uppercase tracking-widest text-primary">New champion!</div>
            <img src={champ.image} alt={champ.name} className="mx-auto mt-3 h-40 w-40 rounded-full border-4 border-gold object-cover" />
            <div className="mt-3 font-display text-4xl font-black">{champ.name}</div>
            <p className="text-sm text-muted-foreground">just took the crown with {fmt(champ.votes)} votes!</p>
            <div className="mt-5 grid gap-2">
              <PopLink to="/share/$petId" params={{ petId: champ.id }} variant="gold">Share the moment</PopLink>
              <button onClick={() => setCelebrate(false)} className="py-2 text-sm font-bold text-muted-foreground">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
