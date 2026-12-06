import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Intro } from "@/components/Intro";
import { Story } from "@/components/Story";
import { chime, windChord } from "@/lib/chime";

const images = {
  cover: "/images/cover.jpg",
  woven: "/images/woven.jpg",
  satin: "/images/satin.jpg",
  hd: "/images/hd.jpg",
  badges: "/images/badges.jpg",
  loom: "/images/loom.jpg",
  cutfold: "/images/cutfold.jpg",
  laser: "/images/laser.jpg",
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hsons Label & Printing Industries — Woven Labels since 1985" },
      { name: "description", content: "Faisalabad-based maker of OEKO-TEX® certified woven labels, satin labels, HD print labels and woven badges." },
      { property: "og:title", content: "Hsons Label & Printing Industries" },
      { property: "og:description", content: "Premium woven labels, tapes and badges, trusted by leading brands since 1985." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const tags = [
  { n: "NIKE", l: 90 }, { n: "TOMMY HILFIGER", l: 150 }, { n: "ZARA", l: 60 },
  { n: "LEVI'S", l: 120 }, { n: "ADIDAS", l: 80 }, { n: "PUMA", l: 135 },
];

const products = [
  { t: "Woven Labels", img: images.woven, d: "Made on jacquard looms that weave threads to match your design — higher, sturdier quality, best for twelve or fewer colors. Available with regular, gold or silver metallic thread." },
  { t: "Woven Satin Labels", img: images.satin, d: "A classic, timeless look. Thicker satin with a light sheen in black or white; design slightly raised for a unique embroidered look." },
  { t: "HD Print Labels", img: images.hd, d: "Dye-sublimation printing in full color on soft woven material, ultrasonically cut for soft sealed edges that won't itch or fray." },
  { t: "Woven Badges", img: images.badges, d: "Fine detail patches, laser cut or merrowed border, up to 8 thread colors. Iron-on, Peel & Stick or Hook & Loop backing." },
];

const nav = [["Story", "#story"], ["Products", "#products"], ["About us", "#about"], ["Machinery", "#machinery"], ["Quality", "#quality"], ["Contact", "#contact"]];

function Index() {
  const [sound, setSound] = useState(false);
  const played = useRef(false);
  const [opened, setOpened] = useState(false);
  const [menu, setMenu] = useState(false);
  const open = useCallback(() => setOpened(true), []);
  useEffect(() => {
    const go = () => { if (!played.current) { played.current = true; setSound(true); windChord(); } };
    addEventListener("pointerdown", go, { once: true });
    return () => removeEventListener("pointerdown", go);
  }, []);

  return (
    <>
    <Intro onDone={open} />
    <main data-intro={opened ? "off" : "on"} className={`bg-background text-foreground ${opened ? "site-open" : ""}`}>
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-20 sm:px-6">
          <a href="#" aria-label="Hsons Label & Printing Industries home" className="flex shrink-0 items-center">
            <img src="/images/hsons-logo.png" alt="Hsons Label & Printing Industries" className="h-10 w-[100px] max-w-full object-contain sm:h-11 sm:w-[116px] lg:h-12 lg:w-[128px]" />
          </a>
          <nav className="hidden gap-8 whitespace-nowrap text-sm lg:flex">
            {nav.map(([l, h]) => <a key={l} href={h} className="hover:text-gold">{l}</a>)}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <button onClick={() => { const s = !sound; setSound(s); played.current = true; if (s) windChord(); }} className="rounded-full border border-border px-3 py-2 text-xs sm:px-4">
              {sound ? "Sound on" : "Sound off"}
            </button>
            <button onClick={() => setMenu(!menu)} aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} className="grid size-10 place-items-center rounded-full border border-border lg:hidden">
              {menu ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
        {menu && (
          <nav className="border-t border-border px-4 pb-4 sm:px-6 lg:hidden">
            {nav.map(([l, h]) => <a key={l} href={h} onClick={() => setMenu(false)} className="block border-b border-border py-3 text-lg font-medium last:border-0 hover:text-gold">{l}</a>)}
          </nav>
        )}
      </header>

      {/* Hero */}
      <section className="relative min-h-[88vh] overflow-hidden">
        <img src={images.cover} alt="Muller label weaving machine" className="absolute inset-0 h-full w-full object-cover object-bottom" />
        <div className="hero-shade absolute inset-0" />
        <div className="absolute inset-x-0 top-0 h-56 lg:left-auto lg:h-full lg:w-[42%]">
          <div className="mx-auto mt-0 h-0.5 w-[90%] bg-secondary/80 lg:h-1 lg:w-[85%]" />
          <div className="flex justify-around px-[5%] lg:px-[6%]">
            {tags.map((t, i) => (
              <button key={t.n} onClick={() => chime(i)} onMouseEnter={() => sound && chime(i)} className="chime flex flex-col items-center"
                style={{ "--d": `${0.3 + i * 0.1}s`, "--s": `${3.2 + (i % 3) * 0.6}s`, "--a": `${3 + (i % 3)}deg` } as React.CSSProperties}>
                <span className="h-[calc(var(--l)*0.35px)] w-px bg-secondary/70 lg:h-[calc(var(--l)*1px)]" style={{ "--l": t.l } as React.CSSProperties} />
                <span className="flex min-h-20 w-9 items-center justify-center rounded-sm bg-secondary py-3 text-secondary-foreground shadow-2xl sm:min-h-24 sm:w-11 lg:min-h-32 lg:w-14 lg:py-4">
                  <span className="text-[8px] font-bold tracking-[0.18em] [writing-mode:vertical-rl] sm:text-[10px] lg:text-xs lg:tracking-[0.2em]">{t.n}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
        <div className="pointer-events-none relative mx-auto flex min-h-[88vh] max-w-7xl flex-col justify-end px-5 pb-14 pt-60 sm:px-6 lg:justify-center lg:py-0 [&_a]:pointer-events-auto">
          <h1 className="rise max-w-3xl text-5xl font-extrabold leading-[0.95] tracking-tight text-primary-foreground sm:text-7xl lg:text-8xl">Add value<br />to your brand</h1>
          <p className="rise mt-6 max-w-xl text-base text-primary-foreground/90 sm:mt-8 sm:text-lg" style={{ animationDelay: ".2s" }}>
            Since 1985, Hsons Label & Printing Industries is one of the most recognized companies by leading brands in the art of woven labels and woven tapes.
          </p>
          <div className="rise mt-8 flex flex-wrap gap-3 sm:mt-10" style={{ animationDelay: ".4s" }}>
            <a href="#products" className="rounded-full bg-secondary px-7 py-3 text-sm font-medium text-secondary-foreground">Our products</a>
            <a href="#contact" className="rounded-full border border-primary-foreground/60 px-7 py-3 text-sm font-medium text-primary-foreground">Contact us</a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-6 sm:py-28 md:grid-cols-2 md:gap-12">
        <h2 className="text-3xl font-bold leading-tight sm:text-5xl">The luxurious quality of custom woven labels adds a valuable feel to your brand.</h2>
        <div className="space-y-5 text-base text-muted-foreground sm:text-lg">
          <p>Attractive and memorable labeling generates brand awareness for your customers, allowing your brand to get the most out of your products.</p>
          <p>We don't stop at average or 'good enough' — we continuously invest in our design team, production, and finishing equipment to ensure we offer best in class solutions.</p>
          <p>When it comes to the toughest challenges, we support each labeling job with individual requirements as exclusive as every client.</p>
        </div>
      </section>

      <Story />

      {/* Products */}
      <section id="products" className="bg-card py-16 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold">Products</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-5xl">Labels for every brand</h2>
          <div className="mt-10 grid gap-6 sm:mt-14 md:grid-cols-2 md:gap-8">
            {products.map((p) => (
              <article key={p.t} className="group overflow-hidden bg-background">
                <div className="aspect-[16/10] overflow-hidden"><img src={p.img} alt={p.t} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /></div>
                <div className="p-6 sm:p-8">
                  <h3 className="text-xl font-bold sm:text-2xl">{p.t}</h3>
                  <p className="mt-3 text-muted-foreground">{p.d}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-12 grid gap-8 border-t border-border pt-10 sm:mt-16 sm:pt-12 md:grid-cols-3">
            <div><h3 className="font-bold">Damask Woven Labels</h3><p className="mt-2 text-sm text-muted-foreground">A reversible weave whose back mirrors the front — strong and vibrant patterns.</p></div>
            <div><h3 className="font-bold">Cutting & Fold</h3><p className="mt-2 text-sm text-muted-foreground">Straight Cut, Centre Fold, End Fold and Mitre / Hanger Fold — or produced on a roll.</p></div>
            <div><h3 className="font-bold">Delivery Lead Time</h3><p className="mt-2 text-sm text-muted-foreground">Rush: 3 business days. Standard: 10 business days.</p></div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto grid max-w-7xl gap-px bg-border px-0 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["Sampling", "A dedicated Sample Department with technical staff develops new designs with quality."],
          ["Yarn", "Best imported 100% polyester yarns, precise Pantone matching, AZO & color fastness standards."],
          ["Equipment back up", "Computerized merchandising, sampling, production and dispatching for short lead-times."],
          ["Integrated design", "Latest Swiss label weaving programs and design software, from start to finish."],
        ].map(([t, d]) => (
          <div key={t} className="bg-background p-6 sm:p-10"><h3 className="text-xl font-bold">{t}</h3><p className="mt-3 text-sm text-muted-foreground">{d}</p></div>
        ))}
      </section>

      {/* Machinery */}
      <section id="machinery" className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-28">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold">Machinery</p>
        <h2 className="mt-3 text-3xl font-bold sm:text-5xl">Swiss-made precision</h2>
        <div className="mt-10 grid gap-8 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
          {[[images.loom, "Muller MUGRIP MBJ-8", "Made in Switzerland"], [images.cutfold, "Cut & Fold Machine", "End, centre and mitre folds"], [images.laser, "Laser Cut Machine", "Clean, sealed edges"]].map(([img, t, d]) => (
            <div key={t}><div className="flex aspect-square items-center justify-center bg-card p-8"><img src={img} alt={t} loading="lazy" className="max-h-full mix-blend-multiply" /></div><h3 className="mt-5 text-xl font-bold">{t}</h3><p className="text-sm text-muted-foreground">{d}</p></div>
          ))}
        </div>
        <p className="mt-10 text-muted-foreground">Also: Roll Form Machines · Warping Machine · Integrated Air Compressors</p>
      </section>

      {/* Industries + cert */}
      <section className="border-t border-primary-foreground/10 bg-primary py-16 text-primary-foreground sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-6 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">Industries we serve</h2>
            <div className="mt-8 flex flex-wrap gap-3">
              {["Towels", "Bed Sheets", "Garments", "Denim", "Judo, Karate & Uniforms"].map((m) => <span key={m} className="rounded-full border border-primary-foreground/30 px-4 py-2 text-sm sm:px-5 sm:text-base">{m}</span>)}
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">OEKO-TEX® certified</h2>
            <p className="mt-6 text-primary-foreground/80">All our yarn is independently tested and certified free of harmful substances. Our Product Class 1 certification means our woven labels are safe even for baby and toddler items.</p>
          </div>
        </div>
      </section>

      <section id="quality" className="mx-auto max-w-4xl px-5 py-16 text-center sm:px-6 sm:py-28">
        <h2 className="text-3xl font-bold sm:text-5xl">Quality control, our most important key</h2>
        <p className="mt-6 text-base text-muted-foreground sm:text-lg">Careful inspection on each process and accurate packing guarantee excellent quality. Product availability, competitive prices, targeted shipping and superior customer service make us your trusted quality partner.</p>
      </section>

      <footer id="contact" className="border-t border-border bg-card">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 text-sm sm:grid-cols-2 sm:px-6 sm:py-20 lg:grid-cols-4">
          <div><img src="/images/hsons-logo.png" alt="Hsons Label & Printing Industries" className="h-14 w-[145px] max-w-full object-contain object-left sm:h-16 sm:w-[165px]" /><p className="mt-2 text-muted-foreground">Trusted since 1985.</p></div>
          <div><h3 className="font-bold">Factory</h3><p className="mt-3 text-muted-foreground">Plot# 4003, Ashrafabad, Near Millat Chowk, Sheikhupura Road, Faisalabad.</p><h3 className="mt-5 font-bold">Karachi Office</h3><p className="mt-3 text-muted-foreground">C-175 Block A, North Nazimabad, Karachi.</p></div>
          <div><h3 className="font-bold">Contact</h3><p className="mt-3 text-muted-foreground">Usman Hameed<br /><a href="tel:+923007226681">+92-300-7226681</a><br />041-8787278, 041-8787378</p></div>
          <div><h3 className="font-bold">Email</h3><p className="mt-3 text-muted-foreground"><a href="mailto:info@hsonslabel.com">info@hsonslabel.com</a><br /><a href="mailto:hsonslabel@gmail.com">hsonslabel@gmail.com</a><br />www.hsonslabel.com</p></div>
        </div>
      </footer>
    </main>
    </>
  );
}
