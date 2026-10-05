import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let lenis: { raf: (t: number) => void; destroy: () => void } | null = null;
    let dead = false;
    import("lenis").then(({ default: Lenis }) => {
      if (dead) return;
      lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, anchors: true });
      const loop = (t: number) => { lenis?.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    });
    return () => { dead = true; cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);
  return null;
}

/** Element reveal on enter. */
export function Reveal({ children, delay = 0, y = 40, className, as = "div" }: { children: ReactNode; delay?: number; y?: number; className?: string; as?: "div" | "span" }) {
  const M = as === "span" ? motion.span : motion.div;
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </M>
  );
}

/** Headline lines rising out of a mask. Padding keeps descenders and italics un-clipped. */
export function MaskLines({ lines, className, delay = 0 }: { lines: string[]; className?: string; delay?: number }) {
  return (
    <span className={className}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.16em] -mb-[0.16em] pr-[0.04em]">
          <motion.span
            className="block"
            initial={{ y: "115%", rotate: 2 }}
            whileInView={{ y: 0, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.3, delay: delay + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/** Cursor-reactive 3D tilt with spring physics and an optional moving highlight. */
export function Tilt({ children, max = 10, className, style, glare = false }: { children: ReactNode; max?: number; className?: string; style?: CSSProperties; glare?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const rect = useRef<DOMRect | null>(null);
  const reduce = useReducedMotion();
  const [hot, setHot] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const cfg = { stiffness: 130, damping: 22, mass: 0.6 };
  const sx = useSpring(x, cfg);
  const sy = useSpring(y, cfg);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-max, max]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [max, -max]);
  const gx = useTransform(sx, [-0.5, 0.5], [0, 100]);
  const gy = useTransform(sy, [-0.5, 0.5], [0, 100]);
  const shine = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.32), transparent 52%)`;
  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ ...(style as object), rotateX: reduce ? 0 : rotateX, rotateY: reduce ? 0 : rotateY, transformPerspective: 1200, transformStyle: "preserve-3d" }}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") { rect.current = ref.current!.getBoundingClientRect(); setHot(true); } }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = rect.current ?? ref.current!.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width - 0.5);
        y.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); setHot(false); rect.current = null; }}
    >
      {children}
      {glare && hot && <motion.div aria-hidden initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }} className="pointer-events-none absolute inset-0 z-10 rounded-sm mix-blend-soft-light" style={{ background: shine }} />}
    </motion.div>
  );
}

/** Thin brand-red reading progress bar along the top edge. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  return <motion.div aria-hidden style={{ scaleX }} className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-brick" />;
}

/** Wraps a control so it leans gently toward the pointer. */
export function Magnetic({ children, strength = 0.28, className = "" }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const cfg = { stiffness: 220, damping: 16, mass: 0.4 };
  const sx = useSpring(x, cfg), sy = useSpring(y, cfg);
  return (
    <motion.div
      ref={ref} className={`inline-block ${className}`} style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.div>
  );
}

/** A little burst of petals — fires whenever `trigger` changes to a new non-zero value. */
export function PetalBurst({ trigger }: { trigger: number }) {
  if (!trigger) return null;
  const colours = ["var(--pink)", "var(--brick)", "var(--butter)", "var(--lavender)"];
  return (
    <span key={trigger} aria-hidden className="pointer-events-none absolute inset-0 z-20">
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2 + (i % 2) * 0.2;
        const d = 56 + (i % 3) * 18;
        return (
          <motion.span
            key={i}
            initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
            animate={{ x: Math.cos(a) * d, y: Math.sin(a) * d - 14, scale: [0, 1.1, 0.7], opacity: [1, 1, 0], rotate: (i % 2 ? 1 : -1) * 140 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 top-1/2 h-3 w-3 rounded-[50%_0_50%_0]"
            style={{ background: colours[i % colours.length] }}
          />
        );
      })}
    </span>
  );
}
