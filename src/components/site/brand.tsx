import { motion, useReducedMotion } from "motion/react";
import mark from "@/assets/brand/mark.webp";
import wordmark from "@/assets/brand/wordmark.webp";
import sprig from "@/assets/brand/sprig.webp";

export const BagMark = ({ className = "" }: { className?: string }) => (
  <img src={mark} alt="" width={356} height={435} className={className} />
);
export const Wordmark = ({ className = "" }: { className?: string }) => (
  <img src={wordmark} alt="BaggyBloom" width={732} height={128} className={className} />
);

/** Logo art rendered as a mask so it can take any colour (e.g. on the dark footer). */
export function Mask({ kind, className = "" }: { kind: "mark" | "wordmark" | "sprig"; className?: string }) {
  const src = kind === "mark" ? mark : kind === "wordmark" ? wordmark : sprig;
  const ratio = kind === "mark" ? "356/435" : kind === "wordmark" ? "732/128" : "818/371";
  return <span aria-hidden className={`mask-art block ${className}`} style={{ WebkitMaskImage: `url(${src})`, maskImage: `url(${src})`, aspectRatio: ratio }} />;
}

/** The logo's botanical sprig — draws itself in from the stem, then sways gently. */
export function Sprig({ className = "", delay = 0.4 }: { className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <div className={`pointer-events-none animate-sprig ${className}`} aria-hidden>
      <motion.img
        src={sprig} alt="" width={818} height={371} className="block h-auto w-full"
        initial={reduce ? false : { clipPath: "inset(0 100% 0 0)", opacity: 0 }}
        animate={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
        transition={{ duration: 2.6, delay, ease: [0.65, 0, 0.35, 1] }}
      />
    </div>
  );
}
