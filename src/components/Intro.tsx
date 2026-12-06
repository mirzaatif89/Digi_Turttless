import { useEffect, useRef, useState } from "react";
import { chime, windChord } from "@/lib/chime";

// Opening sequence modelled on 197historiasilustradas.com:
// typewriter lines -> typed title -> label cards pop into a diamond -> blast outward -> site opens
const lines = [
  "Since 1985, in Faisalabad, we have woven one thing: identity.",
  "Every brand you love carries a small thread of its story inside the collar.",
  "This is where those stories are woven.",
];
const title = "HSONS — 41 years of woven labels";

// HSONS sits in the centre of the diamond
const tags = ["NIKE", "ZARA", "LEVI'S", "TOMMY HILFIGER", "HSONS", "ADIDAS", "PUMA", "H&M", "UNIQLO"];
const pos: [number, number][] = [[0, -2], [-1, -1], [1, -1], [-2, 0], [0, 0], [2, 0], [-1, 1], [1, 1], [0, 2]];
const popOrder = [4, 1, 7, 0, 5, 2, 8, 3, 6];
const looks = ["bg-primary text-primary-foreground", "border border-border bg-secondary text-secondary-foreground"];

const SPEED = 30;
const HOLD = 1100;
const typeMs = (t: string) => t.length * SPEED + HOLD;
// phases: 0-2 lines, 3 title, 4 cards pop, 5 blast, 6 transition, 7 starter video, 8 gone
const durations = [typeMs(lines[0]!), typeMs(lines[1]!), typeMs(lines[2]!), typeMs(title), tags.length * 160 + 900, 750, 900];
const total = durations.slice(0, 5).reduce((a, b) => a + b, 0);

function Typed({ text, className }: { text: string; className: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setN((v) => (v >= text.length ? v : v + 1)), SPEED);
    return () => clearInterval(id);
  }, [text]);
  return (
    <p aria-label={text} className={`type-out ${className}`} style={{ "--out": `${typeMs(text) - 350}ms` } as React.CSSProperties}>
      <span aria-hidden>{text.slice(0, n)}</span>
      <span aria-hidden className="type-caret" />
      <span aria-hidden className="invisible">{text.slice(n)}</span>
    </p>
  );
}

export function Intro({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState(0);
  const [year, setYear] = useState(1985);
  const done = useRef(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { onDone(); setPhase(7); return; }
    document.documentElement.style.overflow = "hidden";
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      if (done.current) return;
      const p = Math.min(1, (now - start) / total);
      setYear(Math.round(1985 + (2026 - 1985) * p));
      if (p < 1 && !done.current) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); document.documentElement.style.overflow = ""; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (phase >= 5) { done.current = true; setYear(2026); }
    const d = durations[phase];
    if (d === undefined) return;
    const id = setTimeout(() => setPhase(phase + 1), d);
    return () => clearTimeout(id);
  }, [phase]);

  useEffect(() => {
    const active = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation?.hasBeenActive;
    if (phase === 4 && active) popOrder.forEach((_, k) => setTimeout(() => chime(k), k * 160));
    if (phase === 5 && active) windChord();
    if (phase === 6) document.documentElement.style.overflow = "hidden";
  }, [phase, onDone]);

  if (phase >= 8) return null;

  const skip = () => setPhase((p) => Math.max(p, 5));
  const finishVideo = () => {
    document.documentElement.style.overflow = "";
    onDone();
    setPhase(8);
  };

  return (
    <div className={`intro-overlay fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-background font-mono text-foreground ${phase === 6 ? "intro-out" : ""}`} aria-hidden={phase === 6}>
      {phase <= 5 && <div className="absolute inset-x-0 top-0 flex items-center justify-between px-5 py-5 text-[11px] tracking-[0.2em] sm:px-8 sm:text-xs">
        <span><span className="text-gold">{year}</span> / 2026</span>
        <span className="text-muted-foreground">HSONS · EST. 1985</span>
      </div>}

      {phase < 3 && (
        <Typed key={phase} text={lines[phase]!} className="max-w-md px-8 text-center text-xs leading-relaxed sm:max-w-lg sm:text-sm" />
      )}
      {phase === 3 && (
        <Typed key="title" text={title} className="max-w-xs px-6 text-center text-sm font-medium uppercase leading-relaxed tracking-[0.25em] sm:max-w-none sm:text-base" />
      )}

      {phase >= 4 && phase <= 5 && (
        <div className="relative size-0 [--u:60px] sm:[--u:96px]">
          {tags.map((t, i) => {
            const [x, y] = pos[i]!;
            const k = popOrder.indexOf(i);
            const ang = x === 0 && y === 0 ? -90 : (Math.atan2(y, x) * 180) / Math.PI;
            return (
              <div key={t} className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `calc(${x} * var(--u))`, top: `calc(${y} * var(--u))` }}>
                <div className={`flex flex-col items-start gap-1 ${phase >= 5 ? "tag-fly" : "tag-pop"}`}
                  style={{
                    "--k": k,
                    "--bx": `${Math.cos((ang * Math.PI) / 180) * 75}vw`,
                    "--by": `${Math.sin((ang * Math.PI) / 180) * 75}vh`,
                    "--br": `${(i % 2 ? 1 : -1) * (90 + i * 25)}deg`,
                  } as React.CSSProperties}>
                  <span className="text-[8px] tracking-wider text-muted-foreground sm:text-[10px]">{String(i + 1).padStart(2, "0")}.</span>
                  <span className={`flex h-[calc(var(--u)*0.5)] w-[calc(var(--u)*0.86)] items-center justify-center rounded-[2px] px-1 text-center font-sans text-[7px] font-bold leading-tight tracking-[0.12em] shadow-lg sm:text-[10px] ${t === "HSONS" ? "bg-gold text-accent-foreground" : looks[i % 2]}`}>
                    {t}
                  </span>
                </div>
              </div>
            );
          })}
          {phase === 5 && <span className="intro-ring pointer-events-none absolute left-0 top-0 size-24 rounded-full border-2 border-gold" />}
        </div>
      )}
      {phase === 5 && <span className="intro-flash pointer-events-none fixed inset-0 bg-gold" />}

      {phase === 7 && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black p-4 sm:p-8">
          <video
            aria-label="Hsons starter animation"
            autoPlay
            muted
            playsInline
            controls
            preload="auto"
            onEnded={finishVideo}
            className="max-h-[calc(100dvh-6rem)] w-full max-w-6xl object-contain"
          >
            <source src="/animations/starter%20animation.mp4" type="video/mp4" />
            Your browser does not support video playback.
          </video>
          <button onClick={finishVideo} className="text-xs uppercase tracking-[0.3em] text-white/70 transition-colors hover:text-white">
            [ Continue to website ]
          </button>
        </div>
      )}

      {phase < 5 && (
        <button onClick={skip} className="absolute bottom-10 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-muted-foreground transition-colors hover:text-gold">
          [ Skip ]
        </button>
      )}
    </div>
  );
}
