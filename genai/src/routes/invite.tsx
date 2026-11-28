import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Confetti } from "@/components/toppet/bits";
import { PopLink } from "@/components/toppet/pop-button";
import { ShareButtons } from "@/components/toppet/share-buttons";
import { MILESTONES } from "@/lib/sample-data";

export const Route = createFileRoute("/invite")({
  validateSearch: (s: Record<string, unknown>) => ({ name: typeof s["name"] === "string" ? s["name"] : "Your pet" }),
  head: () => ({
    meta: [
      { title: "Recruit your squad — TopPet.lol" },
      { name: "description", content: "Invite friends to vote and unlock rewards." },
      { property: "og:title", content: "Recruit your squad on TopPet.lol" },
      { property: "og:description", content: "Invite friends to vote and unlock rewards." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Invite,
});

function Invite() {
  const { name } = Route.useSearch();
  const [boom] = useState(true);
  return (
    <div className="mx-auto max-w-md px-4 py-8 text-center">
      <Confetti show={boom} />
      <div className="animate-pop text-7xl">🎉</div>
      <h1 className="mt-2 font-display text-4xl font-black">{name} is in!</h1>
      <p className="mt-2 text-lg text-muted-foreground">Pets with 5+ friends voting on day one are <b className="text-foreground">8× more likely</b> to reach the top 10.</p>

      <div className="mt-6 rounded-3xl border-2 border-foreground bg-stage p-5 text-left text-stage-foreground shadow-pop">
        <div className="text-xs font-bold uppercase tracking-widest text-gold">Your first goal</div>
        <div className="font-display text-2xl font-black">Get 3 friends to vote</div>
        <div className="mt-3 flex gap-2">
          {[0, 1, 2].map((i) => <div key={i} className="flex h-14 flex-1 items-center justify-center rounded-2xl border-2 border-dashed border-gold text-2xl">❔</div>)}
        </div>
        <div className="mt-3 text-sm">Unlock: <b className="text-gold">{MILESTONES[1]?.emoji} {MILESTONES[1]?.reward}</b></div>
      </div>

      <h2 className="mt-8 mb-3 font-display text-xl font-black">Send to your people</h2>
      <ShareButtons text={`Vote for ${name} on TopPet.lol! 🐾 Every vote counts`} />

      <div className="mt-8 grid gap-3">
        <PopLink to="/referrals" variant="gold">See my rewards</PopLink>
        <PopLink to="/" variant="light">I'll do it later</PopLink>
      </div>
    </div>
  );
}
