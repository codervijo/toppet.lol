// SAMPLE DATA — all names, numbers and activity are fictional placeholders for the prototype.
// Images live in public/pets/ (ported from genai/src/assets/).
const biscuit = "/pets/pet-biscuit.jpg";
const mochi = "/pets/pet-mochi.jpg";
const waffles = "/pets/pet-waffles.jpg";
const snowball = "/pets/pet-snowball.jpg";
const nugget = "/pets/pet-nugget.jpg";
const duchess = "/pets/pet-duchess.jpg";

export interface Pet {
  id: string;
  name: string;
  species: string;
  breed: string;
  owner: string;
  city: string;
  image: string;
  votes: number;
  bidTotal: number; // USD
  votesToday: number;
  bio: string;
}

export const PETS: Pet[] = [
  { id: "biscuit", name: "Biscuit", species: "Dog", breed: "Golden Retriever", owner: "@sarah.k", city: "Austin, TX", image: biscuit, votes: 48213, bidTotal: 1840, votesToday: 3120, bio: "Professional tree guardian. Will trade paw for cookie." },
  { id: "duchess", name: "Duchess", species: "Cat", breed: "Persian", owner: "@lord.whiskers", city: "London, UK", image: duchess, votes: 41077, bidTotal: 3260, votesToday: 2210, bio: "Born royalty. Accepts tributes in tuna." },
  { id: "waffles", name: "Waffles", species: "Dog", breed: "French Bulldog", owner: "@mike.dz", city: "Toronto, CA", image: waffles, votes: 39540, bidTotal: 2410, votesToday: 2890, bio: "Part reindeer, part potato. 100% snorts." },
  { id: "mochi", name: "Mochi", species: "Cat", breed: "Ginger Tabby", owner: "@yuki.n", city: "Osaka, JP", image: mochi, votes: 35902, bidTotal: 960, votesToday: 1980, bio: "Scarf model. Nap enthusiast. Tiny tiger." },
  { id: "nugget", name: "Nugget", species: "Dog", breed: "Corgi", owner: "@thecorgicrew", city: "Denver, CO", image: nugget, votes: 30118, bidTotal: 1530, votesToday: 1650, bio: "Low rider, high spirits. Snow zoomies champion." },
  { id: "snowball", name: "Snowball", species: "Bunny", breed: "Lionhead", owner: "@bunbun.ana", city: "Lisbon, PT", image: snowball, votes: 24660, bidTotal: 720, votesToday: 1410, bio: "Fluffiest cloud in Lisbon. Hops for presents." },
];

export const byVotes = [...PETS].sort((a, b) => b.votes - a.votes);
export const byBids = [...PETS].sort((a, b) => b.bidTotal - a.bidTotal);

export function getPet(id: string): Pet | undefined {
  return PETS.find((p) => p.id === id);
}
export function popRank(id: string): number {
  return byVotes.findIndex((p) => p.id === id) + 1;
}
export function bidRank(id: string): number {
  return byBids.findIndex((p) => p.id === id) + 1;
}

export interface Activity {
  who: string;
  petId: string;
  kind: "bid" | "vote" | "join";
  amount?: number;
  ago: string;
}

export const ACTIVITY: Activity[] = [
  { who: "Emma R.", petId: "duchess", kind: "bid", amount: 50, ago: "12s" },
  { who: "Leo M.", petId: "biscuit", kind: "vote", ago: "28s" },
  { who: "Priya S.", petId: "waffles", kind: "bid", amount: 25, ago: "41s" },
  { who: "Tom H.", petId: "mochi", kind: "vote", ago: "1m" },
  { who: "Ana P.", petId: "snowball", kind: "join", ago: "2m" },
  { who: "Kofi A.", petId: "biscuit", kind: "bid", amount: 100, ago: "3m" },
  { who: "Jules B.", petId: "nugget", kind: "vote", ago: "4m" },
];

export interface HallEntry {
  season: string;
  petId: string;
  name: string;
  image: string;
  votes: number;
  emoji: string;
}

export const HALL_OF_FAME: HallEntry[] = [
  { season: "Summer 2026", petId: "nugget", name: "Nugget", image: nugget, votes: 61204, emoji: "🌴" },
  { season: "Spring 2026", petId: "snowball", name: "Snowball", image: snowball, votes: 52890, emoji: "🌸" },
  { season: "Valentine 2026", petId: "mochi", name: "Mochi", image: mochi, votes: 47333, emoji: "💘" },
  { season: "Christmas 2025", petId: "duchess", name: "Duchess", image: duchess, votes: 70112, emoji: "🎄" },
];

export interface Milestone {
  friends: number;
  reward: string;
  emoji: string;
}
export const MILESTONES: Milestone[] = [
  { friends: 1, reward: "+50 bonus votes", emoji: "🗳️" },
  { friends: 3, reward: "Golden frame on your pet", emoji: "🖼️" },
  { friends: 5, reward: "Homepage spotlight for 1 hour", emoji: "🔦" },
  { friends: 10, reward: "Free $10 bid credit", emoji: "💰" },
  { friends: 25, reward: "VIP Crown badge forever", emoji: "👑" },
];

export const SAMPLE_REFERRALS = [
  { name: "Jess T.", status: "Joined + voted", ago: "2h" },
  { name: "Marco P.", status: "Registered a pet", ago: "5h" },
  { name: "Aisha K.", status: "Joined + voted", ago: "1d" },
  { name: "Ben W.", status: "Invite opened", ago: "1d" },
];
export const SAMPLE_REFERRAL_COUNT = 3;

export const fmt = (n: number) => new Intl.NumberFormat("en-US").format(n);
export const usd = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
