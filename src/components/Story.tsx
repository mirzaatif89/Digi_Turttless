import { useEffect, useRef, useState } from "react";

const chapters = [
  { k: "1985", tag: "The beginning", t: "The first thread", d: "Hsons begins weaving labels in Faisalabad with one promise that still holds today: quality." },
  { k: "Loom", tag: "Made in Switzerland", t: "Swiss precision", d: "Muller jacquard looms from Switzerland arrive, bringing finer detail, sharper colours and faster lead times." },
  { k: "Trust", tag: "Our customers", t: "Brands come calling", d: "Towels, denim, uniforms and fashion houses choose Hsons to carry their name inside every collar." },
  { k: "2026", tag: "Today", t: "Still weaving identity", d: "OEKO-TEX® certified, with a factory in Faisalabad and an office in Karachi — still weaving for leading brands." },
];

function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { setInView(true); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, inView] as const;
}

function Words({ text, charClass = "" }: { text: string; charClass?: string }) {
  return (
    <>
      {text.split(" ").map((w, wi, arr) => (
        <span key={wi} className="inline-block whitespace-nowrap">
          {[...w].map((c, ci) => (
            <span key={ci} className={`story-char ${charClass}`} style={{ "--i": wi * 5 + ci } as React.CSSProperties}>{c}</span>
          ))}
          {wi < arr.length - 1 && "\u00a0"}
        </span>
      ))}
    </>
  );
}

function Chapter({ c, i }: { c: (typeof chapters)[number]; i: number }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  const right = i % 2 === 1;
  return (
    <div ref={ref} className={`story-step relative grid pl-14 sm:grid-cols-2 sm:gap-16 sm:pl-0 ${inView ? "in" : ""}`}>
      <span className="thread-node absolute left-5 top-8 z-10 grid h-10 w-10 -translate-x-1/2 place-items-center rounded-full font-mono text-xs text-primary-foreground/60 sm:left-1/2">
        0{i + 1}
      </span>
      <div
        className={`story-slide ${right ? "sm:col-start-2" : ""}`}
        style={{ "--from": right ? "48px" : "-48px" } as React.CSSProperties}
      >
        <article className="label-card weave rounded-3xl p-7 sm:p-9">
          <div className="flex items-center justify-between gap-4">
            <span className="rounded-full bg-gold/15 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-gold">{c.tag}</span>
            <span className="h-3 w-3 rounded-full border-2 border-primary-foreground/25" aria-hidden />
          </div>
          <p className="thread-gradient-text mt-6 text-5xl font-extrabold leading-none tracking-tight sm:text-6xl">{c.k}</p>
          <h3 className="mt-5 text-2xl font-bold sm:text-3xl"><Words text={c.t} /></h3>
          <p className="story-fade mt-3 leading-relaxed text-primary-foreground/70">{c.d}</p>
        </article>
      </div>
    </div>
  );
}

export function Story() {
  const [ref, inView] = useInView<HTMLHeadingElement>();
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = lineRef.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - r.top) / r.height));
      el.style.setProperty("--p", p.toFixed(3));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section id="story" className="story-bg relative overflow-hidden py-20 text-primary-foreground sm:py-32">
      <div className="weave pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.3em] text-gold">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" /> Our story · 1985 / 2026
          </span>
          <h2 ref={ref} className={`story-step mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl ${inView ? "in" : ""}`}>
            <Words text="Every label carries a story." />{" "}
            <Words text="This is ours." charClass="thread-gradient-text" />
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-primary-foreground/60">Four chapters, one thread — from a single loom in Faisalabad to labels inside leading brands.</p>
        </div>

        <div ref={lineRef} className="relative mt-16 sm:mt-24">
          <div className="stitch-line absolute bottom-0 left-5 top-0 w-0.5 -translate-x-1/2 sm:left-1/2" aria-hidden />
          <div className="thread-fill absolute bottom-0 left-5 top-0 w-0.5 -translate-x-1/2 rounded-full sm:left-1/2" aria-hidden />
          <div className="space-y-10 sm:space-y-4">
            {chapters.map((c, i) => <Chapter key={c.k} c={c} i={i} />)}
          </div>
        </div>

        <figure className="mx-auto mt-16 w-full max-w-5xl sm:mt-24">
          <video
            aria-label="Hsons starter animation"
            autoPlay
            loop
            muted
            playsInline
            controls
            preload="metadata"
            className="block aspect-video max-h-[70vh] w-full rounded-2xl border border-primary-foreground/15 bg-black/40 object-contain shadow-xl sm:rounded-3xl"
          >
            <source src="/animations/starter%20animation.mp4" type="video/mp4" />
            Your browser does not support video playback.
          </video>
        </figure>
      </div>
    </section>
  );
}
