import { createFileRoute, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Heart, X } from "lucide-react";
import { getProduct, getCollection, productsIn, formatPrice } from "@/lib/catalog";
import { site } from "@/lib/site";
import { Nav, Footer, ArrowButton } from "@/components/site/chrome";
import { PetalBurst, Reveal } from "@/components/site/motion";
import { ProductCard } from "@/components/site/ProductCard";
import { useBag } from "@/components/site/bag";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const p = getProduct(params.slug);
    if (!p) throw notFound();
    return { p };
  },
  head: ({ loaderData }) => {
    const t = loaderData ? `${loaderData.p.name} — ${site.name}` : `Product — ${site.name}`;
    const d = loaderData?.p.blurb ?? "Handmade bag.";
    return { meta: [{ title: t }, { name: "description", content: d }, { property: "og:title", content: t }, { property: "og:description", content: d }, { property: "og:image", content: "/og.jpg" }, { property: "og:type", content: "product" }, { name: "twitter:card", content: "summary_large_image" }] };
  },
  component: ProductPage,
});

function ProductPage() {
  const { p } = Route.useLoaderData();
  const shots = p.shots;
  const [i, setI] = useState(0);
  const [full, setFull] = useState(false);
  const [fav, setFav] = useState(false);
  const [added, setAdded] = useState(false);
  const [burst, setBurst] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const { add } = useBag();
  const col = getCollection(p.collection);
  const shot = shots[i] ?? shots[0]!;
  const insideIdx = shots.findIndex((s) => s.label === "Inside");
  const related = productsIn(p.collection).filter((o) => o.slug !== p.slug).slice(0, 3);
  const rows: [string, string][] = [["Material", p.material], ["Craftsmanship", "Cut, quilted and stitched by hand in small batches."]];
  if (p.interior) rows.splice(1, 0, ["Inside", "Lined interior with organised pockets."]);
  return (
    <main className="grain overflow-x-clip animate-page">
      <Nav />
      <section className="mx-auto grid max-w-[1600px] gap-10 px-5 pt-28 pb-24 md:grid-cols-12 md:px-10">
        <div className="order-2 flex gap-3 overflow-x-auto md:order-1 md:col-span-1 md:flex-col md:overflow-visible no-scrollbar">
          {shots.map((s, k) => (
            <button key={k} onClick={() => setI(k)} aria-label={`${s.label} view`} className={`aspect-square w-16 shrink-0 overflow-hidden rounded-sm border transition-all duration-500 ${k === i ? "border-ink" : "border-transparent opacity-60 hover:opacity-100"}`}>
              <img src={s.thumb} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
        <div className="order-1 md:order-2 md:col-span-6">
          <div
            onClick={() => setFull(true)}
            onPointerMove={(e) => { if (e.pointerType !== "mouse") return; const r = e.currentTarget.getBoundingClientRect(); setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 }); }}
            onPointerLeave={() => setZoom(null)}
            className="relative aspect-[4/5] overflow-hidden rounded-sm md:aspect-square"
            style={{ background: `color-mix(in oklab, ${p.bg} 55%, var(--ivory))` }}
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div key={i} initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-0">
                <img src={shot.thumb} alt="" aria-hidden className="absolute inset-0 h-full w-full scale-125 object-cover opacity-60 blur-2xl" />
                <img
                  src={shot.src} alt={`${p.name} — ${shot.label.toLowerCase()}`}
                  style={{ transformOrigin: zoom ? `${zoom.x}% ${zoom.y}%` : "50% 50%", transform: zoom ? "scale(1.45)" : "scale(1)" }}
                  className="gpu relative h-full w-full object-contain transition-transform duration-[600ms] ease-lux"
                />
              </motion.div>
            </AnimatePresence>
            <motion.span key={`l${i}`} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="absolute left-4 top-4 z-10 rounded-full bg-ivory/85 px-4 py-1.5 font-hand text-lg backdrop-blur">
              {shot.label}
            </motion.span>
          </div>
          {insideIdx > -1 && (
            <button onClick={() => setI(i === insideIdx ? 0 : insideIdx)} className="mt-4 eyebrow link-underline">{i === insideIdx ? "← Outside" : "Peek Inside →"}</button>
          )}
        </div>
        <div className="order-3 md:col-span-4 md:col-start-9">
          <p className="eyebrow text-muted-foreground">{col?.name}</p>
          <h1 className="mt-3 font-display text-fluid-md">{p.name}</h1>
          <p className="numeric-old mt-4 text-3xl">{formatPrice(p.price)}</p>
          <p className="mt-6 text-muted-foreground">{p.description}</p>
          <div className="mt-8">
            <p className="eyebrow mb-3">Colour</p>
            <div className="flex gap-2">{p.colours.map((c) => <span key={c} className="h-6 w-6 rounded-full border border-ink/20" style={{ background: c }} />)}</div>
          </div>
          <dl className="mt-8 divide-y divide-border border-y border-border text-sm">
            {rows.map(([k, v]) => <div key={k} className="flex justify-between gap-6 py-3"><dt className="text-muted-foreground">{k}</dt><dd className="text-right">{v}</dd></div>)}
          </dl>
          <div className="mt-8 flex items-center gap-3">
            <span className="relative"><ArrowButton onClick={() => { add(); setBurst((b) => b + 1); setAdded(true); setTimeout(() => setAdded(false), 1800); }}>{added ? "Added to bag ✿" : "Add to Bag"}</ArrowButton><PetalBurst trigger={burst} /></span>
            <button aria-label="Wishlist" aria-pressed={fav} onClick={() => setFav(!fav)} className="grid h-12 w-12 place-items-center rounded-full border border-ink/30 transition-transform active:scale-75">
              <Heart className={`h-4 w-4 ${fav ? "fill-pink" : ""}`} strokeWidth={1.4} />
            </button>
          </div>
        </div>
      </section>
      {related.length > 0 && (
        <section className="mx-auto max-w-[1600px] px-5 pb-28 md:px-10">
          <h2 className="mb-10 font-display text-fluid-md">More from {col?.name}</h2>
          <div className="grid grid-cols-2 items-start gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-8">
            {related.map((o, k) => <Reveal key={o.slug} delay={k * 0.08}><ProductCard p={o} /></Reveal>)}
          </div>
        </section>
      )}
      <AnimatePresence>
        {full && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] grid place-items-center bg-ivory/95 p-6" onClick={() => setFull(false)}>
            <img src={shot.src} alt={p.name} className="max-h-full max-w-full object-contain" />
            <button aria-label="Close" className="absolute right-6 top-6"><X /></button>
          </motion.div>
        )}
      </AnimatePresence>
      <Footer />
    </main>
  );
}
