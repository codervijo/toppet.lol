// Seasonal campaign config. Swap the active season to re-theme copy + colors without redesigning.
export type SeasonId = "christmas" | "valentine" | "summer";

export interface Season {
  id: SeasonId;
  title: string;
  shortTitle: string;
  emoji: string;
  decor: string[];
  endsAt: string; // ISO date the round closes
  prize: string;
}

export const SEASONS: Record<SeasonId, Season> = {
  christmas: {
    id: "christmas",
    title: "World's Cutest Christmas Pet 2026",
    shortTitle: "Christmas 2026",
    emoji: "🎄",
    decor: ["❄️", "🎁", "⭐", "🎄", "🔔"],
    endsAt: "2026-12-25T00:00:00Z",
    prize: "$5,000 + the Golden Stocking",
  },
  valentine: {
    id: "valentine",
    title: "Most Lovable Valentine Pet 2027",
    shortTitle: "Valentine 2027",
    emoji: "💘",
    decor: ["💖", "🌹", "💌", "💘", "✨"],
    endsAt: "2027-02-14T00:00:00Z",
    prize: "$3,000 + the Heart Crown",
  },
  summer: {
    id: "summer",
    title: "Hottest Summer Pet 2027",
    shortTitle: "Summer 2027",
    emoji: "🌴",
    decor: ["☀️", "🌴", "🍉", "🏖️", "😎"],
    endsAt: "2027-07-31T00:00:00Z",
    prize: "$4,000 + the Sun Crown",
  },
};

export const DEFAULT_SEASON: SeasonId = "christmas";
