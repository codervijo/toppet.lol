import { byVotes } from "../../lib/sample-data";
import { PetRow } from "./pet-row";

export function Leaderboards({ limit = 5 }: { limit?: number }) {
  return (
    <div className="space-y-3">
      {byVotes.slice(0, limit).map((p, i) => <PetRow key={p.id} pet={p} rank={i + 1} />)}
    </div>
  );
}
