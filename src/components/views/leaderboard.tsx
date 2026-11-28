import { href } from "../../lib/links";
import { Root } from "../toppet/root";
import { Leaderboards } from "../toppet/leaderboards";
import { Countdown, SampleTag } from "../toppet/bits";
import { useSeason } from "../toppet/season-context";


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

export default function LeaderboardView() {
  return <Root currentPath="/leaderboard/"><Board /></Root>;
}
