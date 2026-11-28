import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Download } from "lucide-react";
import { ShareCard, type CardStyle } from "@/components/toppet/share-card";
import { ShareButtons } from "@/components/toppet/share-buttons";
import { popClass } from "@/components/toppet/pop-button";
import { SampleTag } from "@/components/toppet/bits";
import { getPet, popRank } from "@/lib/sample-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/share/$petId")({
  loader: ({ params }) => {
    const pet = getPet(params.petId);
    if (!pet) throw notFound();
    return { pet };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.pet.name}'s ranking card — TopPet.lol` : "Share card — TopPet.lol" },
      { name: "description", content: "Download and share a personalized ranking card." },
      { property: "og:title", content: "My pet's TopPet.lol ranking card" },
      { property: "og:description", content: "Download and share a personalized ranking card." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  notFoundComponent: () => <div className="p-10 text-center">Pet not found. <Link to="/" className="text-primary underline">Home</Link></div>,
  errorComponent: () => <div className="p-10 text-center">Something went wrong.</div>,
  component: SharePage,
});

const STYLES: { id: CardStyle; label: string }[] = [
  { id: "gold", label: "👑 Gold" },
  { id: "festive", label: "🎁 Festive" },
  { id: "story", label: "📱 Story" },
];

function SharePage() {
  const { pet } = Route.useLoaderData();
  const [style, setStyle] = useState<CardStyle>("gold");
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 md:grid md:grid-cols-2 md:gap-10">
      <div>
        <div className="mb-3 flex items-center justify-between"><h1 className="font-display text-3xl font-black">Your ranking card</h1><SampleTag /></div>
        <ShareCard pet={pet} rank={popRank(pet.id)} style={style} className={cn("mx-auto", style === "story" ? "max-w-[280px]" : "max-w-sm")} />
      </div>
      <div className="mt-8 md:mt-14">
        <div className="mb-2 font-bold">Pick a style</div>
        <div className="grid grid-cols-3 gap-2">
          {STYLES.map((s) => (
            <button key={s.id} onClick={() => setStyle(s.id)} className={cn("rounded-2xl border-2 border-foreground py-3 font-display font-extrabold", style === s.id ? "bg-foreground text-background" : "bg-card")}>{s.label}</button>
          ))}
        </div>
        <button onClick={() => toast.success("Card saved! (prototype)", { description: "In the real app this downloads a PNG." })} className={popClass("gold", "mt-6 w-full py-4 text-lg")}><Download className="h-5 w-5" /> Download card</button>
        <h2 className="mb-3 mt-8 font-display text-xl font-black">Or post it straight to</h2>
        <ShareButtons text={`${pet.name} is #${popRank(pet.id)} in the world! Help us win 👑 toppet.lol/p/${pet.id}`} />
        <p className="mt-6 text-sm text-muted-foreground">Tip: Story-sized cards get 3× more taps on Instagram & WhatsApp Status.</p>
      </div>
    </div>
  );
}
