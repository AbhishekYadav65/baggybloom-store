import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState, type ReactNode } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring, useVelocity, useMotionValueEvent, useReducedMotion } from "motion/react";
import { Instagram } from "lucide-react";
import { collections, products, featured, images, detailShots, getProduct, formatPrice } from "@/lib/catalog";
import { site } from "@/lib/site";
import { Nav, Footer, ArrowButton } from "@/components/site/chrome";
import { Reveal, MaskLines } from "@/components/site/motion";
import { CollectionCard } from "@/components/site/CollectionCard";
import { ProductCard } from "@/components/site/ProductCard";
import { Sprig } from "@/components/site/brand";

const TITLE = `${site.name} — ${site.tagline}`;
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: site.description },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: site.description },
      { property: "og:site_name", content: site.name },
      { property: "og:image", content: "/og.jpg" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <main className="grain overflow-x-clip animate-page">
      <Nav />
      <Hero />
      <Marquee />
      <Collections />
      <Showcase />
      <Bestsellers />
      <Story />
      <Details />
      <Lifestyle />
      <Social />
      <Promise />
      <Newsletter />
      <Footer />
    </main>
  );
}

/* ---------------- HERO ---------------- */
const EASE = [0.22, 1, 0.36, 1] as const;

function StackCard({ src, alt, className, z, x, rot, delay, bob }: { src: string; alt: string; className: string; z: number; x: ReturnType<typeof useTransform<number, number>>; rot: number; delay: number; bob: string }) {
  return (
    <motion.div
      style={{ z, x, rotate: rot, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, y: 70 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.6, delay, ease: EASE }}
      className={`absolute ${className}`}
    >
      <div className={`animate-bob ${bob}`}>
        <div className="rounded-sm bg-ivory p-[3%] shadow-print">
          <img src={src} alt={alt} width={600} height={800} decoding="async" fetchPriority="high" className="aspect-[3/4] w-full rounded-[1px] object-cover" />
        </div>
      </div>
    </motion.div>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const sp = useSpring(scrollYProgress, { stiffness: 90, damping: 28, mass: 0.4 });
  const mx = useMotionValue(0), my = useMotionValue(0);
  const cfg = { stiffness: 55, damping: 18, mass: 0.8 };
  const smx = useSpring(mx, cfg), smy = useSpring(my, cfg);
  const rotY = useTransform(smx, [-1, 1], reduce ? [0, 0] : [-14, 14]);
  const rotX = useTransform(smy, [-1, 1], reduce ? [0, 0] : [9, -9]);
  const backX = useTransform(smx, [-1, 1], [-28, 28]);
  const midX = useTransform(smx, [-1, 1], [18, -18]);
  const frontX = useTransform(smx, [-1, 1], [-44, 44]);
  const parX = useTransform(smx, [-1, 1], [24, -24]);
  const stackY = useTransform(sp, [0, 1], ["0%", "16%"]);
  const stackS = useTransform(sp, [0, 1], [1, 0.78]);
  const stackR = useTransform(sp, [0, 1], [0, -7]);
  const textY = useTransform(sp, [0, 1], ["0%", "-10%"]);
  const textO = useTransform(sp, [0, 0.65], [1, 0]);
  const slow = useTransform(sp, [0, 1], ["0%", "60%"]);
  const fast = useTransform(sp, [0, 1], ["0%", "-80%"]);
  const heart = getProduct("gingham-heart-handbag")!, paisley = getProduct("paisley-scrunchie-crossbody")!, ruffle = getProduct("red-gingham-ruffle-crossbody")!;

  return (
    <section
      ref={ref}
      className="relative h-[115vh] min-h-[760px]"
      onPointerMove={(e) => { mx.set((e.clientX / window.innerWidth) * 2 - 1); my.set((e.clientY / window.innerHeight) * 2 - 1); }}
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* organic blobs */}
        <motion.div style={{ y: slow, x: parX }} className="absolute right-[4%] top-[14%] h-[62vh] w-[62vh] rounded-[48%_52%_60%_40%/50%_40%_60%_50%] bg-pink/70" />
        <motion.div style={{ y: fast }} className="absolute right-[36%] bottom-[8%] h-32 w-32 rounded-full bg-powder md:h-40 md:w-40" />
        <motion.div style={{ y: slow }} className="absolute right-[3%] bottom-[22%] h-20 w-20 rounded-full bg-butter md:h-24 md:w-24" />

        {/* the logo's sprig, drawing itself in behind the stack */}
        <motion.div style={{ y: slow }} className="absolute right-[-10%] top-[4%] z-[5] w-[78vw] rotate-[6deg] md:right-[-3%] md:top-[2%] md:w-[44vw]">
          <Sprig />
        </motion.div>

        {/* headline */}
        <motion.div style={{ y: textY, opacity: textO }} className="relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-center px-5 pt-16 md:px-10 md:pt-0">
          <p className="eyebrow mb-6 text-muted-foreground md:mb-8">Handmade quilted bags</p>
          <h1 className="font-display text-fluid-hero md:max-w-[8ch]">
            <MaskLines lines={["Bloom with"]} />
            <MaskLines lines={["every bag."]} className="italic text-denim" delay={0.18} />
          </h1>
          <div className="mt-8 flex flex-col gap-7 md:mt-10 md:flex-row md:items-center md:gap-8">
            <p className="max-w-xs text-muted-foreground max-md:hidden">Gingham, florals, paisley and denim — handmade bags, made to carry the little things beautifully.</p>
            <div className="flex flex-wrap gap-3">
              <ArrowButton href="#collections">Explore the Collection</ArrowButton>
              <ArrowButton href="#story" variant="ghost">Our Story</ArrowButton>
            </div>
          </div>
        </motion.div>

        {/* 3D photo stack */}
        <div className="pointer-events-none absolute bottom-[1%] right-[-12%] z-20 w-[60vw] md:bottom-auto md:right-[2.5%] md:top-[11%] md:w-[44vw] lg:w-[40vw]">
          <motion.div style={{ y: stackY, scale: stackS, rotate: stackR }}>
            <div className="[perspective:1600px]">
              <motion.div style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}>
                <div className="relative aspect-[5/6] w-full" style={{ transformStyle: "preserve-3d" }}>
                  <StackCard src={heart.exteriorSm} alt="Gingham heart handbag" className="left-0 top-[8%] w-[54%]" z={-70} x={backX} rot={-8} delay={0.35} bob="[--r:0deg]" />
                  <StackCard src={paisley.exteriorSm} alt="Paisley scrunchie crossbody" className="right-0 top-0 w-[50%]" z={30} x={midX} rot={6} delay={0.55} bob="[animation-delay:-2.5s]" />
                  <StackCard src={ruffle.exteriorSm} alt="Red gingham ruffle crossbody" className="bottom-0 left-[20%] w-[52%]" z={130} x={frontX} rot={-2} delay={0.75} bob="[animation-delay:-4s]" />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* little annotations */}
        <motion.div style={{ y: fast }} className="absolute right-[49%] top-[24%] z-30 hidden rotate-[-6deg] font-hand text-2xl text-denim md:block">
          quilted by hand ↘
        </motion.div>
        <div className="absolute bottom-10 right-10 z-30 hidden md:block">
          <svg viewBox="0 0 120 120" className="h-28 w-28 animate-spin-slow" aria-hidden>
            <defs><path id="c" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
            <text className="fill-ink" style={{ fontSize: 10.5, letterSpacing: "0.32em" }}><textPath href="#c">HANDMADE • QUILTED • BLOOM • </textPath></text>
          </svg>
        </div>
        {/* thread */}
        <svg className="pointer-events-none absolute left-0 top-0 h-full w-full opacity-50" viewBox="0 0 1000 800" preserveAspectRatio="none" aria-hidden>
          <motion.path d="M-20,700 C200,600 300,780 520,620 S820,420 1020,520" fill="none" stroke="var(--denim)" strokeWidth="1" strokeDasharray="4 6" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 3, ease: "easeInOut" }} />
        </svg>
      </div>
    </section>
  );
}

function Marquee() {
  const words = ["Tote", "Sling", "Travel", "Dhobi", "Denim", "Storage", "Laptop", "Pouch"];
  // The strip leans into the direction you scroll, then settles.
  const { scrollY } = useScroll();
  const v = useSpring(useVelocity(scrollY), { damping: 45, stiffness: 380 });
  const skewX = useTransform(v, [-3000, 3000], [-9, 9], { clamp: true });
  return (
    <div className="relative z-10 overflow-hidden border-y border-border bg-ivory py-5">
      <motion.div style={{ skewX }}>
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap font-display text-4xl italic hover:[animation-play-state:paused]">
          {[...words, ...words, ...words, ...words].map((w, i) => (
            <span key={i} className="flex items-center gap-12">{w}<span className="text-pink">✿</span></span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

/* ---------------- COLLECTIONS ---------------- */
function Collections() {
  return (
    <section id="collections" className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-32">
      <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2 className="font-display text-fluid-lg">
          <MaskLines lines={["Find your kind", "of carry."]} />
        </h2>
        <Reveal className="flex flex-col items-start gap-5 md:items-end md:text-right">
          <p className="max-w-xs text-muted-foreground">Eight collections, {products.length} pieces — every one cut, quilted and finished by hand.</p>
          <ArrowButton href="/shop" variant="ghost">Shop all bags</ArrowButton>
        </Reveal>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6 md:gap-y-14">
        {collections.map((c, i) => (
          <div key={c.slug} className={i % 2 === 1 ? "md:mt-12" : ""}>
            <CollectionCard c={c} index={i} aspect="aspect-[4/5]" />
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- SHOWCASE (sticky campaign) ---------------- */
function Showcase() {
  const list = ["gingham-heart-handbag", "paisley-scrunchie-crossbody", "lavender-bloom-duffel"].map((s) => getProduct(s)!);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const sp = useSpring(scrollYProgress, { stiffness: 100, damping: 30, mass: 0.4 });
  const [i, setI] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setI(Math.min(list.length - 1, Math.floor(v * list.length))));
  const bg = useTransform(sp, [0, 0.15, 0.33, 0.5, 0.66, 0.85, 1], ["var(--ivory)", "var(--pink)", "var(--ivory)", "var(--lavender)", "var(--ivory)", "var(--powder)", "var(--ivory)"]);
  const rot = useTransform(sp, [0, 1], [-6, 6]);
  const rotY = useTransform(sp, [0, 0.5, 1], [-16, 0, 16]);
  const p = list[i]!;
  return (
    <motion.section ref={ref} style={{ background: bg }} className="relative h-[300vh]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-[1600px] grid-cols-12 items-center gap-4 px-5 md:px-10">
          <div className="col-span-12 md:col-span-3">
            <motion.p key={`n${i}`} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="eyebrow">0{i + 1} / 0{list.length}</motion.p>
            <motion.h3 key={`h${i}`} initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, ease: EASE }} className="mt-3 font-display text-fluid-lg leading-[1] md:mt-4">
              {p.name}
            </motion.h3>
          </div>
          <div className="relative col-span-12 h-[34vh] md:col-span-6 md:h-[78vh] [perspective:1500px]">
            {list.map((item, k) => (
              <motion.div
                key={item.slug}
                style={{ rotate: rot, rotateY: rotY, transformStyle: "preserve-3d" }}
                animate={{ opacity: k === i ? 1 : 0, y: k === i ? 0 : k < i ? -120 : 120, scale: k === i ? 1 : 0.85 }}
                transition={{ duration: 1.1, ease: EASE }}
                className="absolute inset-0 grid place-items-center"
              >
                <img src={item.exterior} alt={item.name} loading="lazy" className="max-h-[92%] max-w-[92%] rounded-sm object-contain shadow-print" />
              </motion.div>
            ))}
          </div>
          <motion.div key={`d${i}`} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.1 }} className="col-span-12 mt-3 md:col-span-3 md:mt-0 md:pl-8">
            <p className="numeric-old text-4xl">{formatPrice(p.price)}</p>
            <p className="mt-3 max-w-[22ch] text-muted-foreground md:mt-4">{p.blurb}</p>
            <Link to="/products/$slug" params={{ slug: p.slug }} className="mt-5 inline-block md:mt-8 link-underline eyebrow">Discover →</Link>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}

function Bestsellers() {
  return (
    <section className="mx-auto max-w-[1600px] px-5 py-28 md:px-10 md:py-40">
      <div className="mb-14 flex items-end justify-between">
        <h2 className="font-display text-fluid-xl"><MaskLines lines={["Loved,", "lately."]} /></h2>
        <p className="hidden rotate-[-4deg] font-hand text-2xl text-denim md:block">hover to peek inside ↓</p>
      </div>
      <div className="grid grid-cols-2 items-start gap-x-4 gap-y-12 md:grid-cols-4 md:gap-x-8">
        {featured.map((p, k) => (
          <Reveal key={p.slug} delay={(k % 4) * 0.08} className={k % 4 === 1 ? "md:mt-24" : k % 4 === 3 ? "md:mt-12" : ""}>
            <ProductCard p={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- FOUNDER ---------------- */
function Story() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const sp = useSpring(scrollYProgress, { stiffness: 90, damping: 28, mass: 0.4 });
  const y = useTransform(sp, [0, 1], ["-8%", "8%"]);
  const frameR = useTransform(sp, [0, 0.5, 1], [-3, 0, 3]);
  const name = site.founder.name;
  return (
    <section id="story" ref={ref} className="relative overflow-hidden bg-secondary py-28 md:py-40">
      <Sprig className="absolute -left-[8vw] bottom-[4%] hidden w-[34vw] -scale-x-100 opacity-40 md:block" delay={0.2} />
      <div className="relative mx-auto grid max-w-[1600px] gap-12 px-5 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5 md:col-start-1 [perspective:1400px]">
          <motion.figure style={{ rotate: frameR }} className="mx-auto max-w-md rounded-sm bg-ivory p-3 pb-14 shadow-print">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1px]">
              <motion.img style={{ y, scale: 1.18 }} src={images.founder} alt={`${name || "The founder"} of ${site.name}, in a vintage-styled portrait`} loading="lazy" className="h-full w-full object-cover object-[50%_30%]" />
            </div>
            <figcaption className="absolute inset-x-0 bottom-3 text-center font-hand text-2xl text-denim">{name ? `${name}, ${site.name}` : `The hands behind ${site.name}`}</figcaption>
          </motion.figure>
        </div>
        <div className="flex flex-col justify-center md:col-span-6 md:col-start-7">
          <p className="eyebrow text-muted-foreground">{site.founder.title}</p>
<h2 className="mt-6 font-script text-fluid-lg leading-[0.96]">
  <MaskLines lines={["Made by hands,", "not factories."]} />
</h2>
          <Reveal className="mt-8 max-w-md space-y-5 text-muted-foreground">
            <p className="dropcap">{site.name} began with a simple idea: a bag should be as thoughtful on the inside as it is lovely on the outside. Every piece starts with a fabric we fall for — gingham, florals, paisley, a good dark denim — and ends with pockets in all the right places.</p>
            <p>Each bag is cut, quilted and stitched by hand in small batches, so every one carries a little of the person who made it.</p>
          </Reveal>
          <Reveal className="mt-10 -rotate-3 font-hand text-5xl text-denim">with love, {name || site.name}</Reveal>
          <div className="mt-10"><ArrowButton href="#collections">Shop the collection</ArrowButton></div>
        </div>
      </div>
    </section>
  );
}

function Details() {
  const items = [
    { t: "Stitching", d: "Diamond quilting, set by hand.", img: detailShots.stitching },
    { t: "Fabric", d: "Prints chosen to be looked at twice.", img: detailShots.fabric },
    { t: "Lining", d: "Pockets for the little things you carry.", img: detailShots.lining },
  ];
  return (
    <section className="mx-auto max-w-[1600px] px-5 py-28 md:px-10 md:py-40">
      <h2 className="mb-16 font-display text-fluid-xl"><MaskLines lines={["Details worth", "noticing."]} /></h2>
      <div className="no-scrollbar flex snap-x gap-6 overflow-x-auto pb-4 md:grid md:grid-cols-3 md:overflow-visible">
        {items.map((it, k) => (
          <motion.div
            key={it.t}
            initial={{ clipPath: "inset(100% 0 0 0)" }}
            whileInView={{ clipPath: "inset(0% 0 0 0)" }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: k * 0.15, ease: [0.76, 0, 0.24, 1] }}
            className={`min-w-[78vw] snap-start md:min-w-0 ${k === 1 ? "md:mt-24" : ""}`}
          >
            <div className="group aspect-[3/4] overflow-hidden rounded-sm">
              <img src={it.img} alt={it.t} loading="lazy" className="gpu h-full w-full object-cover transition-transform duration-[1800ms] ease-lux group-hover:scale-110" />
            </div>
            <p className="eyebrow mt-5">{it.t}</p>
            <p className="mt-2 font-text-serif text-2xl italic">{it.d}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Lifestyle() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const sp = useSpring(scrollYProgress, { stiffness: 90, damping: 28, mass: 0.4 });
  const x = useTransform(sp, [0, 1], ["10%", "-30%"]);
  const x2 = useTransform(sp, [0, 1], ["-20%", "10%"]);
  const travel = getProduct("lavender-bloom-duffel")!;
  return (
    <section ref={ref} className="overflow-hidden bg-lavender/40 py-28">
      <motion.p style={{ x }} className="whitespace-nowrap font-display text-[16vw] italic leading-none text-ivory">Weekend · Away · Escape · Weekend</motion.p>
      <div className="mx-auto -mt-[8vw] grid max-w-[1600px] gap-8 px-5 md:grid-cols-12 md:px-10">
        <div className="relative md:col-span-8">
          <img src={travel.exterior} alt={travel.name} loading="lazy" className="w-full rounded-sm shadow-float" />
          {["WEEKEND", "AWAY", "ESCAPE"].map((l, k) => (
            <span key={l} className="absolute eyebrow animate-floaty rounded-full bg-ivory px-3 py-1.5" style={{ left: `${12 + k * 28}%`, top: `${10 + (k % 2) * 60}%`, animationDelay: `${k}s` }}>{l}</span>
          ))}
        </div>
        <div className="flex flex-col justify-end md:col-span-4">
          <h3 className="font-display text-fluid-lg">Pack a little <em>more joy.</em></h3>
          <p className="mt-4 text-muted-foreground">Quilted duffels with a laptop pocket, bottle sleeves and a lining that matches the mood.</p>
          <div className="mt-8"><ArrowButton href="/collections/travel-bags" variant="ghost">Travel Bags</ArrowButton></div>
        </div>
      </div>
      <motion.p style={{ x: x2 }} className="mt-12 whitespace-nowrap font-display text-[10vw] leading-none text-denim/30">Denim, reimagined · Denim, reimagined</motion.p>
    </section>
  );
}

/* ---------------- FROM THE STUDIO ---------------- */
function Social() {
  const get = (s: string) => getProduct(s)!;
  const life = (s: string) => get(s).shots.find((x) => x.label === "In use")?.thumb ?? get(s).exteriorSm;
  type Tile = { src: string; alt: string; slug?: string; focus?: string; span?: string };
  const tiles: Tile[] = [
    { src: life("gingham-heart-handbag"), alt: "Gingham heart handbag, worn on the shoulder", slug: "gingham-heart-handbag", span: "row-span-2" },
    { src: get("orange-gingham-pouch").exteriorSm, alt: "Orange gingham pouch", slug: "orange-gingham-pouch" },
    { src: get("paisley-crescent-sling").exteriorSm, alt: "Paisley crescent sling", slug: "paisley-crescent-sling" },
    { src: get("red-gingham-ruffle-crossbody").exteriorSm, alt: "Red gingham ruffle crossbody", slug: "red-gingham-ruffle-crossbody", span: "row-span-2" },
    { src: get("pink-gingham-pouch-set").exteriorSm, alt: "Pink gingham pouch set", slug: "pink-gingham-pouch-set" },
    { src: get("navy-denim-baguette").exteriorSm, alt: "Navy denim baguette bag", slug: "navy-denim-baguette", focus: "50% 64%" },
  ];
  const wrap = (t: Tile, k: number, kids: ReactNode) => t.slug
    ? <Link key={k} to="/products/$slug" params={{ slug: t.slug }} className={`group relative overflow-hidden rounded-sm ${t.span ?? ""}`}>{kids}</Link>
    : <div key={k} className={`group relative overflow-hidden rounded-sm ${t.span ?? ""}`}>{kids}</div>;
  return (
    <section className="mx-auto max-w-[1600px] px-5 py-28 md:px-10">
      <div className="mb-12 flex items-end justify-between">
        <h2 className="font-display text-fluid-xl">From the <em>studio.</em></h2>
        {site.instagram && <a href={`https://instagram.com/${site.instagram}`} className="link-underline eyebrow hidden md:inline">@{site.instagram}</a>}
      </div>
      <div className="grid auto-rows-[160px] grid-cols-2 gap-3 md:auto-rows-[240px] md:grid-cols-4 md:gap-5">
        {tiles.map((t, k) => wrap(t, k, (
          <>
            <img src={t.src} alt={t.alt} loading="lazy" style={{ objectPosition: t.focus ?? "50% 50%" }} className="gpu h-full w-full object-cover transition-transform duration-[1500ms] ease-lux group-hover:scale-110" />
            {t.slug && (
              <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-ink/50 to-transparent p-4 text-ivory opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <span className="font-hand text-xl">{get(t.slug).name} ✿</span>
                <Instagram className="h-4 w-4" />
              </div>
            )}
          </>
        )))}
      </div>
    </section>
  );
}

/* ---------------- PROMISE ---------------- */
function Promise() {
  const q = [
    { n: "01", h: "Organised inside.", p: "Slip pockets, zip pockets, laptop straps and bottle sleeves — the inside is designed as carefully as the outside." },
    { n: "02", h: "Quilted for softness.", p: "Puffy, padded and made to be loved, in fabrics chosen for how they look and how they feel." },
    { n: "03", h: "Made by hand.", p: "Cut, quilted and finished in small batches, with a little woven BaggyBloom label stitched on." },
  ];
  return (
    <section className="bg-pink/40 py-28">
      <p className="eyebrow mb-10 px-5 md:px-10">The BaggyBloom promise</p>
      <div className="no-scrollbar flex snap-x gap-10 overflow-x-auto px-5 pb-6 md:px-10">
        {q.map((t) => (
          <figure key={t.n} className="min-w-[85vw] snap-start md:min-w-[40vw]">
            <span className="numeric-old block text-[8rem] leading-[0.7] text-ivory">{t.n}</span>
            <h3 className="mt-6 font-display text-fluid-lg">{t.h}</h3>
            <p className="mt-6 max-w-sm text-muted-foreground">{t.p}</p>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Newsletter() {
  const [done, setDone] = useState(false);
  return (
    <section className="relative overflow-hidden bg-powder/60 py-32">
      <div className="absolute left-[8%] top-[15%] h-20 w-20 animate-floaty rounded-full bg-butter" />
      <div className="absolute right-[10%] bottom-[18%] h-32 w-32 animate-floaty rounded-[40%_60%_55%_45%] bg-pink" style={{ animationDelay: "2s" }} />
      <div className="absolute right-[24%] top-[12%] rotate-6 font-hand text-3xl text-denim">psst ✿</div>
      <div className="relative mx-auto max-w-3xl px-5 text-center">
        <h2 className="font-display text-fluid-xl">Come along <em>for the ride.</em></h2>
        <p className="mx-auto mt-6 max-w-md text-muted-foreground">New bags, new fabrics, and little things we're making by hand.</p>
        <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="mx-auto mt-10 flex max-w-md items-center gap-2 rounded-full border border-ink/20 bg-ivory p-1.5">
          <input required type="email" aria-label="Your email" placeholder="Your email" className="flex-1 bg-transparent px-5 py-3 text-sm outline-none placeholder:text-muted-foreground" />
          <button className="rounded-full bg-ink px-6 py-3 text-sm text-ivory transition-colors hover:bg-denim">{done ? "Thank you ✿" : "Join us"}</button>
        </form>
      </div>
    </section>
  );
}
