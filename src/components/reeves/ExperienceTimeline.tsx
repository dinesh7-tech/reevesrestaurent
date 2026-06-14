import { motion } from "framer-motion";
import { SectionBadge, EASE } from "./primitives";

const ITEMS = [
  { n: "01", title: "Authentic Biryanis", body: "Slow-cooked in copper handi with heritage spices and aged premium basmati — a Royale signature served with measured ceremony." },
  { n: "02", title: "Royal Ambience", body: "Arched interiors, warm chandeliers, and quiet corners designed for unhurried gatherings and intimate celebrations." },
  { n: "03", title: "Attentive Hospitality", body: "Trained stewards anticipate every need — a glass refilled, a chair pulled, a moment remembered." },
  { n: "04", title: "Multi-Cuisine Excellence", body: "Andhra heritage, North Indian classics, Chinese wok craft and Continental favorites — composed by a single discerning kitchen." },
];

export function ExperienceTimeline() {
  return (
    <section id="experience" className="relative bg-cream py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="flex flex-col items-center text-center">
          <SectionBadge>The Experience</SectionBadge>
          <h2 className="mt-8 font-display font-light leading-[0.95] text-espresso" style={{ fontSize: "clamp(40px, 5.5vw, 80px)" }}>
            Four pillars of the <span className="italic text-gold">Royale</span> table.
          </h2>
        </div>
        <div className="relative mt-24">
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#B8860B]/40 to-transparent md:block" />
          <div className="flex flex-col gap-24 md:gap-28">
            {ITEMS.map((item, i) => {
              const left = i % 2 === 0;
              return (
                <motion.div
                  key={item.n}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-120px" }}
                  transition={{ duration: 1.1, ease: EASE }}
                  className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-20"
                >
                  <div className={`relative ${left ? "md:text-right md:pr-16 md:order-1" : "md:text-left md:pl-16 md:order-2"}`}>
                    <div
                      className="font-display font-light leading-none text-transparent"
                      style={{ fontSize: "clamp(120px, 14vw, 220px)", WebkitTextStroke: "1.5px #B8860B" }}
                    >
                      {item.n}
                    </div>
                  </div>
                  <div className={left ? "md:pl-16 md:order-2" : "md:pr-16 md:order-1 md:text-right"}>
                    <div className="mb-4 flex items-center gap-3">
                      <span className="h-px w-12 bg-gold" />
                      <span className="font-body text-[10px] uppercase tracking-[0.35em] text-gold">Chapter {item.n}</span>
                    </div>
                    <h3 className="font-display text-4xl leading-tight text-espresso md:text-5xl">{item.title}</h3>
                    <p className="mt-6 max-w-md font-body text-[16px] leading-[1.75] text-warm">{item.body}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}