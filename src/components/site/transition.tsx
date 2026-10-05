import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useNavigate } from "@tanstack/react-router";

type Trip = { slug: string; image: string; focus: string; tint: string; title: string; rect: DOMRect };
const Ctx = createContext<(t: Trip) => void>(() => {});
export const useGalleryTransition = () => useContext(Ctx);

/** "Entering a gallery room": the clicked image expands to fill the screen, then the collection page reveals. */
export function GalleryTransitionProvider({ children }: { children: ReactNode }) {
  const [trip, setTrip] = useState<Trip | null>(null);
  const busy = useRef(false);
  const navigate = useNavigate();
  const go = (t: Trip) => {
    if (busy.current) return;
    busy.current = true;
    setTrip(t);
    setTimeout(() => {
      navigate({ to: "/collections/$slug", params: { slug: t.slug } });
      window.scrollTo(0, 0);
      setTimeout(() => { setTrip(null); busy.current = false; }, 500);
    }, 1150);
  };
  return (
    <Ctx.Provider value={go}>
      {children}
      <AnimatePresence>
        {trip && (
          <motion.div className="fixed inset-0 z-[90]" style={{ background: trip.tint }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }}>
            <motion.img
              src={trip.image}
              alt=""
              className="absolute object-cover"
              style={{ objectPosition: trip.focus }}
              initial={{ top: trip.rect.top, left: trip.rect.left, width: trip.rect.width, height: trip.rect.height, borderRadius: 4 }}
              animate={{ top: 0, left: 0, width: "100vw", height: "100vh", borderRadius: 0 }}
              transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
            />
            <div className="absolute inset-0 bg-ink/25" />
            <motion.h2
              className="absolute inset-x-0 bottom-[12vh] px-4 text-center font-display text-[13vw] text-ivory md:text-[11vw]"
              initial={{ y: 80, opacity: 0, scale: 0.9 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {trip.title}
            </motion.h2>
          </motion.div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}
