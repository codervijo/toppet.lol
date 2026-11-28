// Astro port of TanStack Router links. Site uses trailingSlash: 'always',
// so every internal href ends in "/".
import { useEffect, useState } from "react";

export const href = {
  home: "/",
  leaderboard: "/leaderboard/",
  register: "/register/",
  referrals: "/referrals/",
  hallOfFame: "/hall-of-fame/",
  invite: (name?: string) => (name ? `/invite/?name=${encodeURIComponent(name)}` : "/invite/"),
  pet: (id: string) => `/pet/${id}/`,
  share: (id: string) => `/share/${id}/`,
  support: (id: string, mode: "vote" | "bid" = "vote") => `/support/${id}/?mode=${mode}`,
};

// Reads a query param after hydration (static HTML renders `fallback`).
export function useSearchParam(name: string, fallback: string): string {
  const [v, setV] = useState(fallback);
  useEffect(() => {
    const got = new URLSearchParams(window.location.search).get(name);
    if (got !== null) setV(got);
  }, [name]);
  return v;
}
