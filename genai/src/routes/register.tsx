import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Camera } from "lucide-react";
import { popClass } from "@/components/toppet/pop-button";
import { useSeason } from "@/components/toppet/season-context";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "Enter your pet — TopPet.lol" },
      { name: "description", content: "Enter your pet in 30 seconds and start collecting votes." },
      { property: "og:title", content: "Enter your pet on TopPet.lol" },
      { property: "og:description", content: "Enter in 30 seconds and start collecting votes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Register,
});

const SPECIES = ["🐶 Dog", "🐱 Cat", "🐰 Bunny", "🐦 Bird", "🦎 Other"];

function Register() {
  const { season } = useSeason();
  const navigate = useNavigate();
  const [photo, setPhoto] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [species, setSpecies] = useState("🐶 Dog");
  const [contact, setContact] = useState("");
  const ready = photo !== null && name.trim().length > 0 && contact.trim().length > 0;

  return (
    <div className="mx-auto max-w-md px-4 py-6">
      <div className="text-xs font-bold uppercase tracking-widest text-primary">{season.emoji} {season.title}</div>
      <h1 className="font-display text-4xl font-black leading-tight">Enter your pet<br />in 30 seconds</h1>
      <form className="mt-6 space-y-5" onSubmit={(e) => { e.preventDefault(); if (ready) void navigate({ to: "/invite", search: { name: name.trim() } }); }}>
        <label className={cn("relative flex aspect-square cursor-pointer flex-col items-center justify-center overflow-hidden rounded-[2rem] border-4 border-dashed border-foreground bg-card text-center", photo && "border-solid")}>
          {photo ? <img src={photo} alt="Your pet" className="absolute inset-0 h-full w-full object-cover" /> : (
            <>
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-primary-foreground"><Camera className="h-9 w-9" /></span>
              <span className="mt-3 font-display text-xl font-black">Add the cutest photo</span>
              <span className="text-sm text-muted-foreground">Tap to choose · stays on your device</span>
            </>
          )}
          <input type="file" accept="image/*" className="sr-only" aria-label="Pet photo" onChange={(e) => { const f = e.target.files?.[0]; if (f) setPhoto(URL.createObjectURL(f)); }} />
        </label>
        <div>
          <label htmlFor="pname" className="mb-1 block font-bold">Pet's name</label>
          <input id="pname" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Sir Fluffington" className="w-full rounded-2xl border-2 border-foreground bg-card px-4 py-3 text-lg font-bold outline-hidden focus:ring-3 focus:ring-ring" />
        </div>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Species">
          {SPECIES.map((s) => (
            <button type="button" key={s} role="radio" aria-checked={species === s} onClick={() => setSpecies(s)} className={cn("rounded-full border-2 border-foreground px-3 py-1.5 text-sm font-bold", species === s ? "bg-foreground text-background" : "bg-card")}>{s}</button>
          ))}
        </div>
        <div>
          <label htmlFor="contact" className="mb-1 block font-bold">Your email or phone</label>
          <input id="contact" value={contact} onChange={(e) => setContact(e.target.value)} placeholder="So we can tell you when you win 👑" className="w-full rounded-2xl border-2 border-foreground bg-card px-4 py-3 outline-hidden focus:ring-3 focus:ring-ring" />
        </div>
        <button type="submit" disabled={!ready} className={popClass("primary", "w-full py-4 text-lg disabled:opacity-50")}>🚀 Enter the contest — free</button>
        <p className="text-center text-xs text-muted-foreground">Prototype: nothing is uploaded or saved.</p>
      </form>
    </div>
  );
}
