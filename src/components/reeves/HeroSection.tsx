import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ArrowUpRight, UtensilsCrossed } from "lucide-react";
import { WordsPullUpMultiStyle, FloatingParticles, EASE } from "./primitives";
import { ZOMATO_ORDER_URL, GOOGLE_MAPS_URL } from "@/data/menu";

export function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const watermarkY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const archY = useTransform(scrollYProgress, [0, 1], [0, -80]);

  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    setIsDesktop(media.matches);
    const listener = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, []);

  return (
    <section id="top" ref={ref} className="relative min-h-screen overflow-hidden pt-32 md:pt-40">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-6 pb-20 md:grid-cols-[1.1fr_0.9fr] md:gap-8 md:px-10">
        
        {/* 1. LEFT CONTENT - HEADLINE & BUTTONS (renders first on mobile, column 1 row 1 on desktop) */}
        <div className="md:col-start-1 md:row-start-1 relative flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.3 }}
            className="mb-8 flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-gold"
          >
            <span className="h-px w-12 bg-[#B8860B]" />
            Kakinada's Finest Dining
          </motion.div>

          <h1 className="font-display font-light leading-[0.92] text-espresso" style={{ fontSize: "clamp(56px, 7.5vw, 115px)" }}>
            <WordsPullUpMultiStyle
              parts={[
                { text: "Where Great Taste", className: "block" },
                { text: "Meets", className: "block" },
                { text: "Royal", className: "inline italic font-medium text-gold" },
                { text: " Hospitality.", className: "inline" },
              ]}
              delay={0.5}
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 1.4 }}
            className="mt-10 max-w-lg font-body text-base leading-[1.7] text-warm md:text-lg"
          >
            Experience unforgettable dining through authentic flavors, elegant surroundings, and warm hospitality — woven from heritage spices and culinary craft.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 1.6 }}
            className="mt-10 flex flex-wrap items-center gap-5"
          >
            <a
              href="/#reserve"
              className="group inline-flex items-center gap-3 rounded-full bg-espresso px-7 py-4 font-body text-[12px] uppercase tracking-[0.3em] text-[#F6F0E4] transition hover:bg-deep-brown"
            >
              Reserve Table
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
            <a
              href={ZOMATO_ORDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#B8860B] to-[#D4A843] px-7 py-4 font-body text-[12px] uppercase tracking-[0.3em] text-white shadow-[0_10px_30px_-12px_rgba(184,134,11,0.6)] transition hover:translate-y-[-2px]"
            >
              Order Online
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
            <a
              href="/#menu"
              className="group inline-flex items-center gap-3 font-body text-[12px] uppercase tracking-[0.3em] text-espresso"
            >
              <span className="gold-underline">Explore Menu</span>
              <ArrowUpRight size={16} className="text-gold transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </motion.div>
        </div>

        {/* 2. RIGHT CONTENT - ARCH CARD (renders second on mobile, column 2 row 1-2 on desktop) */}
        <motion.div
          style={isDesktop ? { y: archY } : undefined}
          className="md:col-start-2 md:row-start-1 md:row-span-2 relative flex items-start justify-center md:pt-2"
        >
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.6, ease: EASE, delay: 0.6 }}
            className="arch-frame relative h-[520px] w-full max-w-[460px] overflow-hidden border border-gold-soft md:h-[640px]"
            style={{
              background:
                "radial-gradient(120% 80% at 50% 0%, #FBF8F1 0%, #ECE2CD 45%, #D9C9A8 100%)",
              boxShadow: "inset 0 0 80px rgba(184,134,11,0.15), 0 40px 100px -30px rgba(92,61,46,0.35)",
            }}
          >
            {/* inner arch ring */}
            <div
              className="absolute inset-6 arch-frame border border-gold/30"
              style={{ boxShadow: "inset 0 0 40px rgba(184,134,11,0.15)" }}
            />
            {/* watermark */}
            <motion.div
              style={isDesktop ? { y: watermarkY } : undefined}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div
                className="font-display text-[110px] md:text-[140px] font-medium leading-none tracking-tight text-espresso"
                style={{ opacity: 0.06 }}
              >
                REEVES
              </div>
            </motion.div>
            {/* center medallion */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8">
              <div className="font-display text-[11px] uppercase tracking-[0.5em] text-gold">Maison de Cuisine</div>
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
                className="my-8 flex h-28 w-28 items-center justify-center rounded-full border border-gold/40"
              >
                <UtensilsCrossed className="text-gold" size={32} />
              </motion.div>
              <div className="font-display text-3xl italic text-espresso">Reeves Restaurant</div>
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 font-body text-[10px] uppercase tracking-[0.4em] text-muted-warm hover:text-gold transition-colors duration-300"
              >
                Surya Rao Peta · Kakinada
              </a>
              <div className="mt-8 h-px w-20 bg-gradient-to-r from-transparent via-[#B8860B] to-transparent" />
              <div className="mt-6 font-display italic text-base text-warm">
                "Crafted with heritage."
              </div>
            </div>
            <FloatingParticles count={20} />
          </motion.div>

          {/* glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-10 -z-10"
            style={{
              background:
                "radial-gradient(60% 50% at 50% 60%, rgba(212,168,67,0.3), transparent 70%)",
            }}
          />
        </motion.div>

        {/* 3. LEFT BOTTOM - TIMELINE STATS (renders third on mobile, column 1 row 2 on desktop) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 2 }}
          className="md:col-start-1 md:row-start-2 mt-4 md:mt-8 flex items-center gap-10 border-t border-gold-soft pt-8"
        >
          <div>
            <div className="font-display text-3xl text-espresso">07+</div>
            <div className="mt-1 font-body text-[10px] uppercase tracking-[0.3em] text-muted-warm">Years of Craft</div>
          </div>
          <div className="h-12 w-px bg-gold/30" />
          <div>
            <div className="font-display text-3xl text-espresso">11–11</div>
            <div className="mt-1 font-body text-[10px] uppercase tracking-[0.3em] text-muted-warm">Open Daily</div>
          </div>
          <div className="h-12 w-px bg-gold/30" />
          <div className="hidden sm:block">
            <div className="font-display text-3xl italic text-gold">5★</div>
            <div className="mt-1 font-body text-[10px] uppercase tracking-[0.3em] text-muted-warm">Royal Hospitality</div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}