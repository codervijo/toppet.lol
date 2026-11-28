import { createFileRoute, Link } from "@tanstack/react-router";
import { Crown, SampleTag } from "@/components/toppet/bits";
import { HALL_OF_FAME, fmt } from "@/lib/sample-data";

export const Route = createFileRoute("/hall-of-fame")({
  head: () => ({
    meta: [
      { title: "Hall of Fame — TopPet.lol" },
      { name: "description", content: "Every champion ever crowned on TopPet.lol." },
      { property: "og:title", content: "TopPet.lol Hall of Fame" },
      { property: "og:description", content: "Every champion ever crowned." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Hall,
});

function Hall() {
  return (
    <div>
      <section className="bg-stage px-4 py-12 text-center text-stage-foreground">
        <Crown className="animate-float mx-auto h-16 w-20" />
        <h1 className="mt-2 font-display text-5xl font-black"><span className="text-shine">Hall of Fame</span></h1>
        <p className="mt-2 opacity-80">Legends who wore the crown.</p>
        <SampleTag className="mt-3" />
      </section>
      <div className="mx-auto grid max-w-5xl gap-6 px-4 py-10 sm:grid-cols-2">
        {HALL_OF_FAME.map((h) => (
          <Link key={h.season} to="/pet/$petId" params={{ petId: h.petId }} className="group relative overflow-hidden rounded-[2rem] border-4 border-gold bg-card shadow-pop">
            <img src={h.image} alt={h.name} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform group-hover:scale-105" />
            <div className="absolute left-3 top-3 rounded-full border-2 border-foreground bg-gold-grad px-3 py-1 font-display text-sm font-extrabold text-gold-foreground">{h.emoji} {h.season}</div>
            <div className="flex items-center justify-between p-4">
              <div className="font-display text-3xl font-black">{h.name}</div>
              <div className="text-right text-sm"><b>{fmt(h.votes)}</b><div className="text-xs text-muted-foreground">final votes</div></div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
