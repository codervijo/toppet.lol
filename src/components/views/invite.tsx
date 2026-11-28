import { href, useSearchParam } from "../../lib/links";
import { Root } from "../toppet/root";
import { useState } from "react";
import { Confetti } from "../toppet/bits";
import { PopLink } from "../toppet/pop-button";
import { ShareButtons } from "../toppet/share-buttons";
import { MILESTONES } from "../../lib/sample-data";


function Invite() {
  const name = useSearchParam("name", "Your pet");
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
        <PopLink href={href.referrals} variant="gold">See my rewards</PopLink>
        <PopLink href={href.home} variant="light">I'll do it later</PopLink>
      </div>
    </div>
  );
}

export default function InviteView() {
  return <Root currentPath="/invite/"><Invite /></Root>;
}
