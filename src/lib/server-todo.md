# Server / framework code dropped in the Astro port

Source: `genai/` (TanStack Start). Astro build is `output: 'static'`.

- TODO: `genai/src/server.ts` — TanStack Start SSR fetch entry + h3 error-body
  normalization. No equivalent needed for static output; Cloudflare serves
  `dist/` and `404.astro`.
- TODO: `genai/src/start.ts`, `genai/src/router.tsx`, `genai/src/routeTree.gen.ts`
  — TanStack router/QueryClient bootstrap. Replaced by Astro file routing
  (`src/pages/`) + per-page React islands (`src/components/views/`).
- TODO: `genai/src/lib/error-capture.ts`, `lib/error-page.ts`,
  `lib/lovable-error-reporting.ts`, and the root `ErrorComponent` — Lovable
  runtime error reporting. Not ported; add client error reporting later if wanted.
- TODO: `@tanstack/react-query` — `QueryClientProvider` wrapped the app but no
  route used a query (all data is `src/lib/sample-data.ts`). Dropped.
- TODO: route `loader` + `notFound()` for `/pet|share|support/$petId` — replaced
  by `getStaticPaths()` over `PETS`; unknown ids hit `404.astro`. Real data
  (votes, registrations, referrals) needs a backend / API — none exists
  in the prototype either.
- TODO: `/invite` `?name=` — now read client-side via `useSearchParam`
  (`src/lib/links.ts`); static HTML renders "Your pet" until hydration.
  (`/support/$petId` `?mode=` was dropped with the bidding UI; bidding is post-v4.)
- TODO: unused shadcn/ui components (`genai/src/components/ui/*` except
  `sonner.tsx`) and `hooks/use-mobile.tsx` — not imported by any route; not
  ported to avoid ~25 unused Radix deps. Copy from `genai/` if needed.
