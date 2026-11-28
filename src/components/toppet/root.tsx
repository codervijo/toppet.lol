// Astro port of genai/src/routes/__root.tsx RootComponent (minus TanStack
// QueryClientProvider / Outlet). Every page island wraps its content in this.
import type { ReactNode } from "react";
import { Toaster } from "../ui/sonner";
import { SeasonProvider } from "./season-context";
import { Shell } from "./shell";

export function Root({ currentPath, children }: { currentPath: string; children: ReactNode }) {
  return (
    <SeasonProvider>
      <Shell currentPath={currentPath}>{children}</Shell>
      <Toaster position="top-center" richColors />
    </SeasonProvider>
  );
}
