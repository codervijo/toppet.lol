import { toast } from "sonner";
import { Link2 } from "lucide-react";
import { cn } from "../../lib/utils";

const NETWORKS = [
  { id: "facebook", label: "Facebook", glyph: "f", cls: "bg-fb" },
  { id: "instagram", label: "Instagram", glyph: "◎", cls: "bg-ig" },
  { id: "whatsapp", label: "WhatsApp", glyph: "✆", cls: "bg-wa" },
  { id: "messenger", label: "Messenger", glyph: "ϟ", cls: "bg-ms" },
  { id: "x", label: "X", glyph: "𝕏", cls: "bg-xx" },
] as const;

export function ShareButtons({ text, size = "lg", className }: { text: string; size?: "lg" | "sm"; className?: string }) {
  const share = (label: string) => toast.success(`Opening ${label}…`, { description: `Prototype only — would share: “${text}”` });
  return (
    <div className={cn("grid grid-cols-6 gap-2", className)}>
      {NETWORKS.map((n) => (
        <button key={n.id} type="button" onClick={() => share(n.label)} className="group flex flex-col items-center gap-1" aria-label={`Share on ${n.label}`}>
          <span className={cn("flex items-center justify-center rounded-2xl border-2 border-foreground font-display font-black text-social-foreground shadow-pop transition-transform group-hover:-translate-y-0.5 group-active:translate-y-1", n.cls, size === "lg" ? "h-14 w-14 text-2xl" : "h-10 w-10 text-lg")}>{n.glyph}</span>
          <span className="text-[10px] font-bold">{n.label}</span>
        </button>
      ))}
      <button type="button" onClick={() => toast("Link copied!", { description: "toppet.lol/p/sample (prototype)" })} className="group flex flex-col items-center gap-1" aria-label="Copy link">
        <span className={cn("flex items-center justify-center rounded-2xl border-2 border-foreground bg-card shadow-pop transition-transform group-hover:-translate-y-0.5", size === "lg" ? "h-14 w-14" : "h-10 w-10")}><Link2 className="h-5 w-5" /></span>
        <span className="text-[10px] font-bold">Copy</span>
      </button>
    </div>
  );
}
