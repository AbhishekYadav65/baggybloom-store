import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { collections, products, productsIn, getCollection } from "@/lib/catalog";
import { isSort, sortProducts, type SortKey } from "@/lib/shop";
import { site } from "@/lib/site";
import { Nav, Footer } from "@/components/site/chrome";
import { MaskLines, Reveal } from "@/components/site/motion";
import { ProductCard } from "@/components/site/ProductCard";
import { SortSelect } from "@/components/site/SortSelect";

type Search = { c?: string; sort?: string };

export const Route = createFileRoute("/shop")({
  validateSearch: (s: Record<string, unknown>): Search => {
    const out: Search = {};
    if (typeof s["c"] === "string") out.c = s["c"];
    if (typeof s["sort"] === "string") out.sort = s["sort"];
    return out;
  },
  head: () => {
    const t = `Shop all bags — ${site.name}`;
    const d = `Browse every ${site.name} bag — totes, slings, travel, storage, pouches, dhobi and denim. Filter by collection and sort by price.`;
    return { meta: [{ title: t }, { name: "description", content: d }, { property: "og:title", content: t }, { property: "og:description", content: d }, { property: "og:image", content: "/og.jpg" }, { name: "twitter:card", content: "summary_large_image" }] };
  },
  component: ShopPage,
});

function ShopPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const active = search.c && getCollection(search.c) ? search.c : "all";
  const sort: SortKey = isSort(search.sort) ? search.sort : "featured";
  const [peekAll, setPeekAll] = useState(false);
  const items = useMemo(() => sortProducts(active === "all" ? products : productsIn(active), sort), [active, sort]);

  const update = (patch: Search) =>
    navigate({
      replace: true,
      resetScroll: false,
      search: (prev: Search) => {
        const next: Search = {};
        const c = "c" in patch ? patch.c : prev.c;
        const s = "sort" in patch ? patch.sort : prev.sort;
        if (c && c !== "all") next.c = c;
        if (s && s !== "featured") next.sort = s;
        return next;
      },
    });

  const short = (n: string) => n.replace(" & Bags", "").replace(/ Bags$/, "");
  const chips = [{ slug: "all", name: "All bags", n: products.length }, ...collections.map((c) => ({ slug: c.slug, name: short(c.name), n: productsIn(c.slug).length }))];
  const current = getCollection(active);
  const controls = (
    <>
      <button role="switch" aria-checked={peekAll} onClick={() => setPeekAll((v) => !v)} className="flex items-center gap-3 whitespace-nowrap text-sm">
        <span className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-500 ${peekAll ? "bg-ink" : "bg-ink/20"}`}>
          <motion.span animate={{ x: peekAll ? 22 : 2 }} transition={{ type: "spring", stiffness: 500, damping: 30 }} className="absolute top-1 h-4 w-4 rounded-full bg-ivory" />
        </span>
        Peek inside
      </button>
      <SortSelect value={sort} onChange={(k) => update({ sort: k })} />
    </>
  );

  return (
    <main className="grain overflow-x-clip animate-page">
      <Nav solid />
      <header className="mx-auto max-w-[1600px] px-5 pt-32 pb-10 md:px-10 md:pt-40">
        <p className="eyebrow text-muted-foreground">The shop</p>
        <h1 className="mt-4 font-display text-fluid-xl"><MaskLines lines={["Every bag,", "in one place."]} /></h1>
        <Reveal className="mt-6 max-w-md text-muted-foreground">
          {current ? current.tagline : "Choose a collection, sort by price, or flip every bag open to see what's inside."}
        </Reveal>
      </header>

      {/* mobile: controls scroll away; only the collection chips stay pinned */}
      <div className="flex items-center justify-between gap-4 px-5 pb-4 md:hidden">{controls}</div>
      <div className="sticky top-[58px] z-40 border-y border-border bg-ivory/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-3 px-5 py-3 md:flex-row md:items-center md:justify-between md:px-10">
          <div role="tablist" aria-label="Collections" className="no-scrollbar -mx-5 flex gap-1.5 overflow-x-auto px-5 md:mx-0 md:px-0">
            {chips.map((c) => {
              const on = c.slug === active;
              return (
                <button
                  key={c.slug} role="tab" aria-selected={on}
                  onClick={() => update({ c: c.slug })}
                  className={`relative shrink-0 rounded-full px-4 py-2 text-sm transition-colors duration-500 ${on ? "text-ivory" : "hover:bg-ink/5"}`}
                >
                  {on && <motion.span layoutId="shop-chip" transition={{ type: "spring", stiffness: 380, damping: 32 }} className="absolute inset-0 rounded-full bg-ink" />}
                  <span className="relative z-10">{c.name} <span className={`numeric-old text-xs ${on ? "text-ivory/60" : "text-muted-foreground"}`}>{c.n}</span></span>
                </button>
              );
            })}
          </div>
          <div className="hidden items-center gap-5 md:flex">{controls}</div>
        </div>
      </div>

      <section className="mx-auto max-w-[1600px] px-5 py-12 md:px-10">
        <p className="eyebrow mb-8 text-muted-foreground" aria-live="polite">
          <motion.span key={`${active}-${items.length}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="inline-block">
            {items.length} {items.length === 1 ? "piece" : "pieces"}{current ? ` · ${current.name}` : ""}
          </motion.span>
        </p>
        <motion.div layout className="grid grid-cols-2 items-start gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {items.map((p, k) => (
              <motion.div
                key={p.slug} layout="position"
                initial={{ opacity: 0, scale: 0.94, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ type: "spring", stiffness: 240, damping: 30, delay: Math.min(k, 8) * 0.03 }}
              >
                <ProductCard p={p} forcePeek={peekAll} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>
      <Footer />
    </main>
  );
}
