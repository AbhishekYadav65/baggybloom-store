import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Eye, Heart } from "lucide-react";
import { motion } from "motion/react";
import { formatPrice, getCollection, type Product } from "@/lib/catalog";
import { Tilt } from "./motion";

/** Product card. Products with an inside photo reveal it on hover/focus (or via the eye button on touch screens). */
export function ProductCard({ p, forcePeek = false }: { p: Product; forcePeek?: boolean }) {
  const [hover, setHover] = useState(false);
  const peek = hover || forcePeek;
  const setPeek = setHover;
  const [fav, setFav] = useState(false);
  const col = getCollection(p.collection);
  const canPeek = !!p.interior;
  const aspect = p.portrait ? "aspect-[4/5]" : "aspect-square";
  return (
    <div className="group">
      <Tilt max={5} glare className="relative">
        <Link
          to="/products/$slug"
          params={{ slug: p.slug }}
          onMouseEnter={() => setPeek(true)}
          onMouseLeave={() => setPeek(false)}
          onFocus={() => setPeek(true)}
          onBlur={() => setPeek(false)}
          className={`relative block overflow-hidden rounded-sm ${aspect}`}
          style={{ background: `color-mix(in oklab, ${p.bg} 55%, var(--ivory))` }}
        >
          <img
            src={p.exteriorSm} alt={`${p.name} — outside`} loading="lazy" decoding="async"
            style={{ objectPosition: p.focus }}
            className={`gpu absolute inset-0 h-full w-full object-cover transition-[transform,opacity] duration-[1300ms] ease-lux ${canPeek && peek ? "scale-[1.06] opacity-0" : peek ? "scale-[1.08] opacity-100" : "scale-100 opacity-100"}`}
          />
          {canPeek && (
            <img
              src={p.interiorSm} alt={`${p.name} — inside`} loading="lazy" decoding="async"
              className={`gpu absolute inset-0 h-full w-full object-cover transition-[transform,opacity] duration-[1300ms] ease-lux ${peek ? "scale-100 opacity-100" : "scale-[1.14] opacity-0"}`}
            />
          )}
          {canPeek && (
            <motion.span
              aria-hidden
              animate={{ y: peek ? 0 : 14, opacity: peek ? 1 : 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-ivory/85 px-4 py-2 font-hand text-lg backdrop-blur"
            >
              Inside ✿
            </motion.span>
          )}
        </Link>
        {canPeek && (
          <button
            aria-label={peek ? "Show outside" : "Peek inside"} aria-pressed={peek}
            onClick={() => setHover((v) => !v)}
            className="absolute bottom-3 left-3 z-20 hidden h-9 items-center gap-2 rounded-full bg-ivory/85 px-3 text-xs backdrop-blur pointer-coarse:flex"
          >
            <Eye className="h-3.5 w-3.5" strokeWidth={1.5} />{peek ? "Outside" : "Peek inside"}
          </button>
        )}
        <button
          aria-label="Add to wishlist" aria-pressed={fav}
          onClick={() => setFav(!fav)}
          className="absolute right-3 top-3 z-20 grid h-9 w-9 place-items-center rounded-full bg-ivory/80 backdrop-blur transition-transform active:scale-75"
        >
          <motion.span animate={{ scale: fav ? [1, 1.4, 1] : 1 }} transition={{ duration: 0.4 }}>
            <Heart className={`h-4 w-4 ${fav ? "fill-pink stroke-ink" : ""}`} strokeWidth={1.4} />
          </motion.span>
        </button>
      </Tilt>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <p className="eyebrow text-muted-foreground">{col?.name}</p>
          <Link to="/products/$slug" params={{ slug: p.slug }} className="mt-1 block font-title text-[1.4rem] md:text-[1.55rem]">{p.name}</Link>
          <div className="mt-2 flex gap-1.5">
            {p.colours.map((c) => <span key={c} className="h-3 w-3 rounded-full border border-ink/15" style={{ background: c }} />)}
          </div>
        </div>
        <div className="text-right">
          <p className="numeric-old text-base">{formatPrice(p.price)}</p>
          <Link to="/products/$slug" params={{ slug: p.slug }} className="link-underline mt-2 inline-block text-xs text-muted-foreground opacity-0 transition-opacity duration-500 group-hover:opacity-100 max-md:opacity-100">View</Link>
        </div>
      </div>
    </div>
  );
}
