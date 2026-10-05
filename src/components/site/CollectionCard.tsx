import { useRef } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { productsIn, type Collection } from "@/lib/catalog";
import { useGalleryTransition } from "./transition";
import { Tilt } from "./motion";

export function CollectionCard({ c, index, className = "", aspect = "aspect-[4/5]" }: { c: Collection; index: number; className?: string; aspect?: string }) {
  const go = useGalleryTransition();
  const imgRef = useRef<HTMLImageElement>(null);
  const n = productsIn(c.slug).length;
  return (
    <button
      onClick={() => go({ slug: c.slug, image: c.image, focus: c.focus, tint: c.tint, title: c.name, rect: imgRef.current!.getBoundingClientRect() })}
      className={`group relative block w-full text-left ${className}`}
    >
      <Tilt max={4} glare>
        <motion.div
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          whileInView={{ clipPath: "inset(0 0 0% 0)" }}
          viewport={{ once: true, margin: "-6% 0px" }}
          transition={{ duration: 1.3, delay: (index % 4) * 0.09, ease: [0.76, 0, 0.24, 1] }}
          className={`relative overflow-hidden rounded-sm ${aspect}`}
          style={{ background: c.tint }}
        >
          <motion.img
            ref={imgRef} src={c.imageSm} alt={c.name} loading="lazy" decoding="async" style={{ objectPosition: c.focus }}
            initial={{ scale: 1.3 }} whileInView={{ scale: 1 }} viewport={{ once: true, margin: "-6% 0px" }}
            transition={{ duration: 1.8, delay: (index % 4) * 0.09, ease: [0.22, 1, 0.36, 1] }}
            className="gpu h-full w-full object-cover"
          />
          <span className="absolute left-3 top-3 z-[2] eyebrow text-ivory mix-blend-difference">0{index + 1}</span>
        </motion.div>
      </Tilt>
      <div className="mt-3 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-title text-[1.45rem] transition-transform duration-700 ease-lux group-hover:translate-x-1.5 md:text-[1.6rem]">{c.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{n} {n === 1 ? "piece" : "pieces"}</p>
        </div>
        <ArrowRight className="mt-1.5 h-4 w-4 shrink-0 -translate-x-2 opacity-0 transition-all duration-700 ease-lux group-hover:translate-x-0 group-hover:opacity-100" strokeWidth={1.5} />
      </div>
    </button>
  );
}
