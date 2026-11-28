import { useEffect, useState } from "react";
import { cn } from "../../lib/utils";

export function Crown({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 48" className={cn("drop-shadow-md", className)} aria-hidden>
      <path d="M4 14l14 12L32 4l14 22 14-12-6 30H10z" fill="var(--gold)" stroke="var(--gold-deep)" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="32" cy="30" r="4" fill="var(--primary)" />
      <circle cx="18" cy="34" r="3" fill="var(--secondary)" />
      <circle cx="46" cy="34" r="3" fill="var(--secondary)" />
    </svg>
  );
}

export function SampleTag({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full border border-dashed border-muted-foreground/50 bg-card/70 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground", className)}>
      Sample data
    </span>
  );
}

export function RankBadge({ rank, className }: { rank: number; className?: string }) {
  const medal = rank === 1 ? "bg-gold-grad text-gold-foreground" : rank === 2 ? "bg-muted text-foreground" : rank === 3 ? "bg-accent text-accent-foreground" : "bg-card text-foreground";
  return (
    <span className={cn("inline-flex h-9 min-w-9 items-center justify-center rounded-full border-2 border-foreground px-2 font-display text-sm font-extrabold", medal, className)}>
      #{rank}
    </span>
  );
}

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}

export function Countdown({ to, compact }: { to: string; compact?: boolean }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const p = now === null ? null : parts(new Date(to).getTime() - now);
  const cells: [string, number | undefined][] = [["days", p?.d], ["hrs", p?.h], ["min", p?.m], ["sec", p?.s]];
  return (
    <div className="flex gap-2" aria-label="Time left in this round">
      {cells.map(([label, v]) => (
        <div key={label} className={cn("rounded-2xl border-2 border-foreground bg-card text-center text-foreground shadow-pop", compact ? "w-12 py-1" : "w-16 py-2")}>
          <div className={cn("font-display font-extrabold tabular-nums", compact ? "text-lg" : "text-2xl")}>{v === undefined ? "--" : String(v).padStart(2, "0")}</div>
          <div className="text-[10px] font-bold uppercase text-muted-foreground">{label}</div>
        </div>
      ))}
    </div>
  );
}

export function Confetti({ show, onDone }: { show: boolean; onDone?: () => void }) {
  const [pieces, setPieces] = useState<{ left: number; delay: number; color: string; size: number }[]>([]);
  useEffect(() => {
    if (!show) return;
    const colors = ["var(--gold)", "var(--primary)", "var(--secondary)", "var(--accent)"];
    setPieces(Array.from({ length: 80 }, (_, i) => ({ left: Math.random() * 100, delay: Math.random() * 0.8, color: colors[i % 4] ?? "var(--gold)", size: 6 + Math.random() * 8 })));
    const t = setTimeout(() => onDone?.(), 3200);
    return () => clearTimeout(t);
  }, [show, onDone]);
  if (!show) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden" aria-hidden>
      {pieces.map((p, i) => (
        <span key={i} className="animate-confetti absolute top-0 rounded-sm" style={{ left: `${p.left}%`, animationDelay: `${p.delay}s`, background: p.color, width: p.size, height: p.size * 1.6 }} />
      ))}
    </div>
  );
}
