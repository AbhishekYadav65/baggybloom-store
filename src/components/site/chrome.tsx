import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Search, Heart, ShoppingBag, ArrowUpRight, Instagram } from "lucide-react";
import { motion } from "motion/react";
import { Magnetic } from "./motion";
import { collections } from "@/lib/catalog";
import { site } from "@/lib/site";
import { BagMark, Wordmark, Mask } from "./brand";
import { useBag } from "./bag";

export function Nav({ solid = false }: { solid?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const { count } = useBag();
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-lux ${scrolled || solid ? "bg-ivory/85 backdrop-blur-md border-b border-border py-3" : "py-5"}`}>
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-5 md:px-10">
        <Link to="/" aria-label={`${site.name} — home`} className={`flex items-center gap-3 origin-left transition-transform duration-700 ease-lux ${scrolled ? "scale-90" : "scale-100"}`}>
          <BagMark className="h-9 w-auto md:h-11" />
          <Wordmark className="h-[18px] w-auto md:h-[22px]" />
        </Link>
        <nav className="hidden md:flex items-center gap-10 text-sm">
          <NavLink to="/shop">Shop</NavLink>
          <Link to="/" hash="collections" className="link-underline">Collections</Link>
          <Link to="/" hash="story" className="link-underline">Our Story</Link>
        </nav>
        <div className="flex items-center gap-5">
          {[Search, Heart].map((I, i) => (
            <button key={i} aria-label={i ? "Wishlist" : "Search"} className="hidden sm:block transition-transform hover:-translate-y-0.5"><I className="h-[18px] w-[18px]" strokeWidth={1.4} /></button>
          ))}
          <button aria-label={`Bag, ${count} items`} className="relative transition-transform hover:-translate-y-0.5">
            <motion.span key={count} className="block" animate={count ? { rotate: [0, -16, 12, -8, 0], y: [0, -3, 0] } : {}} transition={{ duration: 0.6 }}><ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.4} /></motion.span>
            {count > 0 && (
              <motion.span key={count} initial={{ scale: 0.4 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 18 }} className="absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-pink text-[0.55rem] font-semibold">{count}</motion.span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

function NavLink({ children, ...p }: { children: ReactNode; to: "/shop" }) {
  return (
    <Link {...p} className="group relative block overflow-hidden h-5">
      <span className="block transition-transform duration-500 ease-lux group-hover:-translate-y-full">{children}</span>
      <span className="absolute inset-0 block translate-y-full italic font-serif text-base transition-transform duration-500 ease-lux group-hover:translate-y-0">{children}</span>
    </Link>
  );
}

export function ArrowButton({ children, href, variant = "solid", onClick }: { children: ReactNode; href?: string; variant?: "solid" | "ghost"; onClick?: () => void }) {
  const cls = `group inline-flex items-center gap-3 rounded-full px-7 py-4 text-sm font-medium transition-all duration-500 ease-lux ${
    variant === "solid" ? "bg-ink text-ivory hover:bg-denim" : "border border-ink/30 hover:border-ink"
  }`;
  const inner = (
    <>
      <span className="transition-transform duration-500 ease-lux group-hover:-translate-x-0.5">{children}</span>
      <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-lux group-hover:translate-x-1 group-hover:-translate-y-1" strokeWidth={1.5} />
    </>
  );
  const internal = !!href && href.startsWith("/") && !href.startsWith("/#");
  return (
    <Magnetic>
      {href ? (internal ? <Link to={href as "/"} className={cls}>{inner}</Link> : <a href={href} className={cls}>{inner}</a>) : <button onClick={onClick} className={cls}>{inner}</button>}
    </Magnetic>
  );
}

export function Footer() {
  const connect: [string, string][] = [];
  if (site.instagram) connect.push(["Instagram", `https://instagram.com/${site.instagram}`]);
  if (site.email) connect.push(["Email", `mailto:${site.email}`]);
  return (
    <footer className="relative overflow-hidden bg-ink text-ivory pt-24">
      <Mask kind="sprig" className="pointer-events-none absolute -right-[6vw] top-6 hidden w-[42vw] text-sage opacity-[0.16] md:block" />
      <div className="relative mx-auto grid max-w-[1600px] gap-14 px-5 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5">
          <div className="flex items-center gap-4 text-pink">
            <Mask kind="mark" className="h-14 text-pink" />
            <Mask kind="wordmark" className="h-6 text-ivory" />
          </div>
          <p className="mt-6 max-w-xs font-text-serif italic text-xl text-ivory/70">{site.tagline}</p>
        </div>
        <div className="md:col-span-2">
          <p className="eyebrow text-ivory/40">Navigate</p>
          <ul className="mt-5 space-y-3 text-sm">
            <li><Link to="/shop" className="link-underline">Shop all bags</Link></li>
            <li><Link to="/" hash="collections" className="link-underline">Collections</Link></li>
            <li><Link to="/" hash="story" className="link-underline">Our Story</Link></li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="eyebrow text-ivory/40">Collections</p>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm md:grid-cols-1">
            {collections.map((c) => <li key={c.slug}><Link to="/collections/$slug" params={{ slug: c.slug }} className="link-underline">{c.name}</Link></li>)}
          </ul>
        </div>
        {connect.length > 0 && (
          <div className="md:col-span-2">
            <p className="eyebrow text-ivory/40">Connect</p>
            <ul className="mt-5 space-y-3 text-sm">
              {connect.map(([l, h]) => <li key={l}><a href={h} className="link-underline">{l}</a></li>)}
            </ul>
          </div>
        )}
      </div>
      <motion.p
        className="relative mt-24 whitespace-nowrap px-4 text-center font-display text-[10.4vw] leading-[0.9] text-pink"
        initial={{ y: "40%" }} whileInView={{ y: "8%" }} viewport={{ once: true }} transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
      >
        Bloom with <em>every</em> bag.
      </motion.p>
      <div className="relative flex justify-between px-5 md:px-10 py-6 text-xs text-ivory/40 border-t border-ivory/10">
        <span>© {new Date().getFullYear()} {site.name}. Made slowly, by hand.</span>
        {site.instagram && <a href={`https://instagram.com/${site.instagram}`} aria-label="Instagram"><Instagram className="h-4 w-4" strokeWidth={1.4} /></a>}
      </div>
    </footer>
  );
}
