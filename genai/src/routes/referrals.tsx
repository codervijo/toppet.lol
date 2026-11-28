import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { SampleTag } from "@/components/toppet/bits";
import { ShareButtons } from "@/components/toppet/share-buttons";
import { MILESTONES, SAMPLE_REFERRALS, SAMPLE_REFERRAL_COUNT } from "@/lib/sample-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/referrals")({
  head: () => ({
    meta: [
      { title: "My squad & rewards — TopPet.lol" },
      { name: "description", content: "Track recruited friends and unlock referral rewards." },
      { property: "og:title", content: "TopPet.lol referral rewards" },
      { property: "og:description", content: "Track recruited friends and unlock rewards." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Referrals,
});

function Referrals() {
  const count = SAMPLE_REFERRAL_COUNT;
  const next = MILESTONES.find((m) => m.friends > count);
  const max = MILESTONES[MILESTONES.length - 1]?.friends ?? 1;
  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <div className="flex items-center justify-between gap-2"><h1 className="font-display text-4xl font-black">My squad 🐾</h1><SampleTag /></div>

      <div className="mt-5 grid grid-cols-3 gap-2">
        {[["Friends joined", String(count)], ["Bonus votes", "+150"], ["Bid credit", "$0"]].map(([k, v]) => (
          <div key={k} className="rounded-2xl border-2 border-foreground bg-card p-3 text-center shadow-pop">
            <div className="font-display text-3xl font-black">{v}</div>
            <div className="text-[11px] font-bold text-muted-foreground">{k}</div>
          </div>
        ))}
      </div>

      {next && (
        <div className="mt-6 rounded-3xl border-2 border-foreground bg-primary-grad p-5 text-primary-foreground shadow-pop">
          <div className="font-display text-2xl font-black">{next.friends - count} more friends → {next.emoji} {next.reward}</div>
          <div className="mt-3 h-4 overflow-hidden rounded-full border-2 border-foreground bg-card">
            <div className="h-full bg-gold-grad" style={{ width: `${(count / next.friends) * 100}%` }} />
          </div>
        </div>
      )}

      <h2 className="mt-8 font-display text-2xl font-black">Reward road</h2>
      <ol className="relative mt-4 space-y-3 before:absolute before:bottom-4 before:left-7 before:top-4 before:w-1 before:bg-border">
        {MILESTONES.map((m) => {
          const got = count >= m.friends;
          return (
            <li key={m.friends} className="relative grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
              <span className={cn("z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 border-foreground text-2xl", got ? "bg-gold-grad shadow-glow" : "bg-muted grayscale")}>{m.emoji}</span>
              <div className="min-w-0"><div className="font-display font-extrabold">{m.reward}</div><div className="text-xs text-muted-foreground">{m.friends} friend{m.friends > 1 ? "s" : ""}</div></div>
              <span className={cn("rounded-full px-2 py-1 text-xs font-bold", got ? "bg-secondary text-secondary-foreground" : "bg-muted text-muted-foreground")}>{got ? "Unlocked" : `${Math.round((count / m.friends) * 100)}%`}</span>
            </li>
          );
        })}
      </ol>
      <p className="mt-2 text-xs text-muted-foreground">Progress bar visual scale: up to {max} friends.</p>

      <div className="mt-8 rounded-3xl border-2 border-foreground bg-card p-4 shadow-pop">
        <div className="mb-2 font-display text-xl font-black">Your invite link</div>
        <button onClick={() => toast("Link copied! (prototype)")} className="mb-4 w-full truncate rounded-xl border-2 border-dashed border-foreground bg-muted px-3 py-2 text-left font-mono text-sm">toppet.lol/r/sarah-biscuit</button>
        <ShareButtons size="sm" text="Vote for Biscuit on TopPet.lol 🐾" />
      </div>

      <h2 className="mt-8 font-display text-2xl font-black">Recent recruits</h2>
      <ul className="mt-3 space-y-2">
        {SAMPLE_REFERRALS.map((r) => (
          <li key={r.name} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border-2 border-foreground/15 bg-card p-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent font-bold text-accent-foreground">{r.name[0]}</span>
            <div className="min-w-0"><div className="font-bold">{r.name}</div><div className="text-xs text-muted-foreground">{r.status}</div></div>
            <span className="text-xs text-muted-foreground">{r.ago}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
