import { motion } from "framer-motion";
import { Utensils, Accessibility, Sparkles, CreditCard, Check, Info } from "lucide-react";
import { SectionBadge, EASE } from "./primitives";

const AMENITIES_DATA = [
  {
    title: "Dining & Offerings",
    icon: Utensils,
    items: [
      "Dine-in with table service",
      "Lunch, dinner & catering",
      "Great desserts & sweet highlights",
      "Private dining rooms",
      "All-you-can-eat options",
      "Quick bites & small plates",
      "Vegetarian offerings",
      "Alcohol, cocktails & happy hour",
    ],
  },
  {
    title: "Amenities & Access",
    icon: Accessibility,
    items: [
      "Wheelchair-accessible toilet",
      "Free Wi-Fi access",
      "Clean restroom amenities",
      "Good for kids & birthdays",
      "Family friendly layout",
      "Free parking lot on site",
      "Free street parking available",
    ],
  },
  {
    title: "Atmosphere & Crowd",
    icon: Sparkles,
    items: [
      "Casual, cozy & quiet vibe",
      "Romantic & trendy setting",
      "Upmarket & elegant interior",
      "Welcoming for family & groups",
      "Popular for locals & tourists",
      "University students welcome",
    ],
  },
  {
    title: "Planning & Payments",
    icon: CreditCard,
    items: [
      "Accepts online reservations",
      "Lunch reservations recommended",
      "Dinner reservations recommended",
      "Google Pay & UPI payments",
      "NFC mobile payments",
      "Credit & debit cards accepted",
    ],
    note: "Usually a wait during peak dining hours. Reservations are highly recommended.",
  },
];

export function InfoStrip() {
  return (
    <section className="relative bg-cream-alt py-24 md:py-32">
      {/* Background accents */}
      <div className="absolute inset-0 pointer-events-none opacity-5 bg-[radial-gradient(#B8860B_1px,transparent_1.5px)] [background-size:24px_24px]" />

      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="flex flex-col items-center text-center mb-16">
          <SectionBadge>Guest Conveniences</SectionBadge>
          <h2 className="mt-6 font-display font-light text-espresso leading-tight" style={{ fontSize: "clamp(32px, 4.5vw, 60px)" }}>
            Reeves Services & <span className="italic text-gold">Amenities</span>
          </h2>
          <p className="mt-4 max-w-lg mx-auto font-body text-sm text-warm">
            We strive to provide a seamless dining experience, from flexible payment methods to convenient services.
          </p>
        </div>

        <div className="flex gap-6 overflow-x-auto overflow-y-hidden snap-x snap-mandatory scroll-px-6 pb-8 -mx-6 px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:px-0 md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-6 md:overflow-visible">
          {AMENITIES_DATA.map((group, i) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.9, ease: EASE, delay: i * 0.08 }}
                className="flex flex-col bg-cream border border-gold-soft/30 p-8 rounded-3xl hover:shadow-lg transition-all duration-300 relative group overflow-hidden snap-center shrink-0 w-[85vw] sm:w-[60vw] md:w-auto md:shrink"
              >
                {/* Decorative background circle */}
                <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-gold/5 rounded-full pointer-events-none group-hover:scale-125 transition-transform duration-700" />

                {/* Icon Circle */}
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-cream-alt mb-6">
                  <Icon size={22} className="text-gold" />
                </div>

                {/* Group Title */}
                <h3 className="font-roigant text-xl text-espresso mb-5 group-hover:text-gold transition-colors duration-300">
                  {group.title}
                </h3>

                {/* Items List */}
                <ul className="flex flex-col gap-3 flex-1">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-body font-body text-[13px] text-muted-warm">
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold">
                        <Check size={10} strokeWidth={3} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Conditional Note (for Parking card) */}
                {group.note && (
                  <div className="mt-6 border-t border-gold/10 pt-4 flex gap-2 items-start bg-amber-500/5 p-3.5 rounded-xl border border-amber-500/10">
                    <Info size={14} className="text-amber-600 shrink-0 mt-0.5" />
                    <p className="font-body text-[11px] leading-[1.5] text-amber-800">
                      {group.note}
                    </p>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Swipe Indicator for Mobile */}
        <div className="mt-4 flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.25em] text-gold/75 md:hidden">
          <span>Swipe to read amenities</span>
        </div>
      </div>
    </section>
  );
}