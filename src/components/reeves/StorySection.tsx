import { motion } from "framer-motion";
import { UtensilsCrossed, Clock, Calendar } from "lucide-react";
import { SectionBadge, EASE, AnimatedCounter } from "./primitives";

export function StorySection() {
  return (
    <section id="story" className="relative bg-cream-alt py-28 md:py-40">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-16 px-6 md:grid-cols-2 md:gap-24 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.1, ease: EASE }}
          className="flex flex-col justify-center"
        >
          <SectionBadge>Our Story</SectionBadge>
          <h2
            className="mt-8 font-display font-light leading-[0.95] text-espresso"
            style={{ fontSize: "clamp(40px, 5.5vw, 80px)" }}
          >
            A Dining Destination Built On <span className="italic text-gold">Flavor</span> And Craft.
          </h2>
          <p className="mt-10 max-w-lg font-body text-[17px] leading-[1.8] text-warm">
            From the bustling heart of Surya Rao Peta, Reeves Restaurant was conceived as a sanctuary of taste — where the slow ritual of dum biryani meets the warmth of Andhra hospitality, served beneath chandeliers and arched windows.
          </p>
          <div className="mt-12 border-l-2 border-gold/40 pl-8">
            <p className="font-display text-2xl italic leading-[1.4] text-espresso">
              "Every plate is a small ceremony — measured, generous, and made to be remembered."
            </p>
            <div className="mt-4 font-body text-[11px] uppercase tracking-[0.3em] text-muted-warm">— The Reeves Kitchen</div>
          </div>
          <div className="mt-14 grid grid-cols-3 gap-6 border-t border-gold-soft pt-10">
            <div>
              <div className="font-display text-4xl text-espresso"><AnimatedCounter to={120} suffix="+" /></div>
              <div className="mt-2 font-body text-[10px] uppercase tracking-[0.28em] text-muted-warm">Signature Dishes</div>
            </div>
            <div>
              <div className="font-display text-4xl text-espresso"><AnimatedCounter to={7} suffix=" yrs" /></div>
              <div className="mt-2 font-body text-[10px] uppercase tracking-[0.28em] text-muted-warm">Of Heritage</div>
            </div>
            <div>
              <div className="font-display text-4xl italic text-gold"><AnimatedCounter to={5} suffix="★" /></div>
              <div className="mt-2 font-body text-[10px] uppercase tracking-[0.28em] text-muted-warm">Royal Standard</div>
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 40 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.3, ease: EASE }}
          className="relative flex items-center justify-center"
        >
          <div
            className="arch-frame relative h-[600px] w-full max-w-[480px] overflow-hidden border border-gold-soft"
            style={{
              background: "radial-gradient(120% 80% at 50% 0%, #FBF8F1 0%, #ECE2CD 50%, #C9B68A 100%)",
              boxShadow: "inset 0 0 80px rgba(184,134,11,0.18), 0 40px 100px -30px rgba(92,61,46,0.35)",
            }}
          >
            <div className="absolute inset-5 arch-frame border border-gold/30" />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-10 text-center">
              <div className="font-display text-[10px] uppercase tracking-[0.5em] text-gold">Reeves Restaurant</div>
              <div className="my-8 flex h-24 w-24 items-center justify-center rounded-full border border-gold/40 bg-cream/40 backdrop-blur">
                <UtensilsCrossed className="text-gold" size={28} />
              </div>
              <h3 className="font-display text-3xl italic leading-[1.2] text-espresso">
                Fine Dining In The Heart Of <span className="not-italic">Kakinada</span>
              </h3>
              <div className="mt-10 grid w-full grid-cols-2 gap-px overflow-hidden rounded-2xl border border-gold/30 bg-gold/30">
                <div className="flex flex-col items-center gap-2 bg-cream/70 px-4 py-6 backdrop-blur">
                  <Calendar size={16} className="text-gold" />
                  <div className="font-display text-xl text-espresso">Est. 2018</div>
                  <div className="font-body text-[9px] uppercase tracking-[0.25em] text-muted-warm">Heritage</div>
                </div>
                <div className="flex flex-col items-center gap-2 bg-cream/70 px-4 py-6 backdrop-blur text-center justify-center">
                  <Clock size={16} className="text-gold" />
                  <div className="font-display text-[10px] leading-tight text-espresso font-semibold">
                    Everyday: <br />
                    11AM–4:30PM & 6:30–10:15PM
                  </div>
                  <div className="font-body text-[8px] uppercase tracking-[0.2em] text-muted-warm">Store Hours</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}