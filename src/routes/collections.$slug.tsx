import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { collections, getCollection, productsIn } from "@/lib/catalog";
import { site } from "@/lib/site";
import { Nav, Footer } from "@/components/site/chrome";
import { MaskLines, Reveal } from "@/components/site/motion";
import { ProductCard } from "@/components/site/ProductCard";
import { SortSelect } from "@/components/site/SortSelect";
import { sortProducts, type SortKey } from "@/lib/shop";

export const Route = createFileRoute("/collections/$slug")({
  loader: ({ params }) => {
    const c = getCollection(params.slug);
    if (!c) throw notFound();
    return { c, items: productsIn(c.slug) };
  },
  head: ({ loaderData }) => {
    const t = loaderData ? `${loaderData.c.name} — ${site.name}` : `Collection — ${site.name}`;
    const d = loaderData ? `${loaderData.c.headline} Handmade ${loaderData.c.name.toLowerCase()} by ${site.name}.` : "Handmade bags.";
    return { meta: [{ title: t }, { name: "description", content: d }, { property: "og:title", content: t }, { property: "og:description", content: d }, { property: "og:image", content: "/og.jpg" }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] };
  },
  component: CollectionPage,
});

function CollectionPage() {
  const { c, items: all } = Route.useLoaderData();
  const [sort, setSort] = useState<SortKey>("featured");
  const items = useMemo(() => sortProducts(all, sort), [all, sort]);
  return (
    <main className="grain overflow-x-clip animate-page">
      <Nav solid />
      <section className="relative h-[68vh] min-h-[460px] overflow-hidden" style={{ background: c.tint }}>
        <img src={c.image} alt={c.name} style={{ objectPosition: c.focus }} className="gpu absolute inset-0 h-full w-full animate-sway object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1600px] px-5 pb-16 text-ivory md:px-10">
          <p className="eyebrow">{c.mood}</p>
          <h1 className="mt-4 font-display text-fluid-hero"><MaskLines lines={[c.headline]} /></h1>
        </div>
      </section>
      <section className="mx-auto max-w-[1600px] px-5 py-24 md:px-10">
        <div className="mb-12 flex items-end justify-between">
          <h2 className="font-display text-fluid-lg">{c.name}</h2>
          <div className="flex items-center gap-4"><p className="eyebrow hidden text-muted-foreground sm:block">{items.length} {items.length === 1 ? "piece" : "pieces"}</p>{items.length > 2 && <SortSelect value={sort} onChange={setSort} />}</div>
        </div>
        <div className="grid grid-cols-2 items-start gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-8">
          {items.map((p, k) => (
            <motion.div key={p.slug} layout="position" transition={{ type: "spring", stiffness: 260, damping: 30 }} className={k % 3 === 1 ? "md:mt-16" : ""}><Reveal delay={k * 0.06}><ProductCard p={p} /></Reveal></motion.div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-[1600px] px-5 pb-28 md:px-10">
        <p className="eyebrow mb-5 text-muted-foreground">More to explore</p>
        <div className="flex flex-wrap gap-3">
          <Link to="/shop" className="rounded-full bg-ink px-5 py-2.5 text-sm text-ivory transition-colors duration-500 hover:bg-denim">All bags</Link>
          {collections.filter((o) => o.slug !== c.slug).map((o) => (
            <Link key={o.slug} to="/collections/$slug" params={{ slug: o.slug }} className="rounded-full border border-ink/25 px-5 py-2.5 text-sm transition-colors duration-500 hover:border-ink hover:bg-ink hover:text-ivory">{o.name}</Link>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
