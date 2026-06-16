import { motion } from "framer-motion";
import { Sparkles, Users, Heart } from "lucide-react";
import { SectionBadge, FloatingParticles, EASE } from "./primitives";

const CARDS = [
  {
    icon: Sparkles,
    title: "Fine Dining",
    body: "Elegant interiors and comfortable seating beneath warm light — a setting composed for unhurried evenings.",
    image: "/fine-dining.jpg",
  },
  {
    icon: Users,
    title: "Family Celebrations",
    body: "Spacious arched halls perfect for milestone gatherings and the kind of meals that become memory.",
    image: "/family-celebrations.jpg",
  },
  {
    icon: Heart,
    title: "Private Gatherings",
    body: "Quieter corners and reserved nooks for the most personal occasions — discreet, attentive, warm.",
    image: "/private-gatherings.jpg",
  },
];

export function RoyalAmbience() {
  return (
    <section id="ambience" className="relative overflow-hidden bg-cream py-28 md:py-40">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(60% 50% at 10% 30%, rgba(212,168,67,0.18), transparent), radial-gradient(50% 50% at 90% 80%, rgba(184,134,11,0.18), transparent)",
        }}
      />
      <div className="relative mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="flex flex-col items-center text-center">
          <SectionBadge>Royal Ambience</SectionBadge>
          <h2 className="mt-8 font-display font-light leading-[0.95] text-espresso" style={{ fontSize: "clamp(40px, 5.5vw, 80px)" }}>
            Three rooms. One <span className="italic text-gold">signature</span> mood.
          </h2>
        </div>
        <div className="mt-20 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {CARDS.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 60, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 1.1, ease: EASE, delay: i * 0.12 }}
                whileHover={{ y: -12 }}
                className="arch-frame group relative h-[540px] overflow-hidden border border-gold-soft bg-espresso"
                style={{
                  boxShadow: "inset 0 0 80px rgba(184,134,11,0.18), 0 30px 80px -30px rgba(92,61,46,0.3)",
                }}
              >
                {/* Background Image with Zoom Effect and Overlay */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={c.image}
                    alt={`${c.title} at Reeves Restaurant Kakinada - Fine Dining Ambience`}
                    loading="lazy"
                    width={460}
                    height={540}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/40 mix-blend-multiply" />
                  <div 
                    className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/60 to-transparent opacity-95" 
                  />
                </div>

                <div className="absolute inset-5 arch-frame border border-cream/30 z-10" />
                <FloatingParticles count={10} />
                <div className="relative z-20 flex h-full flex-col items-center justify-end px-8 pb-12 text-center">
                  <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-cream/40 bg-cream/20 backdrop-blur-sm">
                    <Icon size={26} style={{ color: "#FBF8F1" }} />
                  </div>
                  <div className="font-display text-[10px] uppercase tracking-[0.4em]" style={{ color: "#FBF8F1", opacity: 0.85 }}>
                    Chapter 0{i + 1}
                  </div>
                  <h3 className="mt-3 font-display text-4xl italic" style={{ color: "#FBF8F1" }}>
                    {c.title}
                  </h3>
                  <p className="mt-4 max-w-xs font-body text-[14px] leading-[1.7]" style={{ color: "#FBF8F1", opacity: 0.85 }}>
                    {c.body}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}