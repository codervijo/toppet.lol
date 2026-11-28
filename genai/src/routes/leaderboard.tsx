import { createFileRoute } from "@tanstack/react-router";
import { Leaderboards } from "@/components/toppet/leaderboards";
import { Countdown, SampleTag } from "@/components/toppet/bits";
import { useSeason } from "@/components/toppet/season-context";

export const Route = createFileRoute("/leaderboard")({
  head: () => ({
    meta: [
      { title: "Leaderboard — TopPet.lol" },
      { name: "description", content: "Live popularity and bidding rankings for the cutest pets on earth." },
      { property: "og:title", content: "TopPet.lol Leaderboard" },
      { property: "og:description", content: "Live popularity and bidding rankings." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Board,
});

function Board() {
  const { season } = useSeason();
  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <div className="flex items-center justify-between gap-2"><h1 className="font-display text-4xl font-black">Rankings 🏆</h1><SampleTag /></div>
      <p className="mt-1 text-muted-foreground">Two races, two crowns. Free votes decide Popularity; bids decide Top Bids.</p>
      <div className="my-6"><Countdown to={season.endsAt} compact /></div>
      <Leaderboards limit={20} />
    </div>
  );
}
