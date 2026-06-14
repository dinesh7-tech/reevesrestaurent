import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { SectionBadge, EASE } from "./primitives";

const REVIEWS = [
  {
    name: "Raghavendra Prasad",
    role: "Culinary Critic",
    rating: 5,
    text: "The Royal Biryani is an absolute masterpiece. The spices are perfectly balanced, and the meat is incredibly tender. But what truly sets Reeves Royale apart is the regal ambiance—every detail, from the archways to the service, makes you feel like royalty.",
  },
  {
    name: "Dr. Ananya Reddy",
    role: "Family Dinner Host",
    rating: 5,
    text: "We hosted my parents' 50th anniversary celebration here. The spacious arched hall was elegant, and the food was spectacular. The traditional Andhra dishes brought back memories, yet the presentation was completely modern. Exceptional hospitality!",
  },
  {
    name: "Vikram K.",
    role: "Regular Patron",
    rating: 5,
    text: "Hands down the best dining experience in Kakinada. Their private dining nooks are perfect for quiet business meetings or intimate dinners. The staff is discreet yet incredibly attentive. Highly recommend the heritage menu.",
  },
];

export function ReviewsSection() {
  return (
    <section id="reviews" className="relative overflow-hidden bg-cream-alt py-24 md:py-32">
      {/* Background accents */}
      <div className="absolute inset-0 pointer-events-none opacity-5 bg-[radial-gradient(#B8860B_1px,transparent_1.5px)] [background-size:24px_24px]" />
      
      <div className="relative mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="flex flex-col items-center text-center mb-16">
          <SectionBadge>Guest Testimonials</SectionBadge>
          <h2 className="mt-6 font-display font-light text-espresso leading-tight text-center" style={{ fontSize: "clamp(32px, 4.5vw, 60px)" }}>
            Words from Our <span className="italic text-gold">Honored Guests</span>
          </h2>
          <p className="mt-4 max-w-lg mx-auto font-body text-sm text-warm">
            We are humbled to share the dining experiences of those who have graced Reeves Royale.
          </p>
        </div>

        <div className="flex gap-6 overflow-x-auto overflow-y-hidden snap-x snap-mandatory scroll-px-6 pb-8 -mx-6 px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:px-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible">
          {REVIEWS.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 1, ease: EASE, delay: i * 0.12 }}
              whileHover={{ y: -8, boxShadow: "0 20px 40px -15px rgba(92,61,46,0.15)" }}
              className="relative flex flex-col bg-cream border border-gold-soft/30 p-8 rounded-3xl transition-shadow duration-300 overflow-hidden snap-center shrink-0 w-[85vw] sm:w-[60vw] md:w-auto md:shrink"
            >
              {/* Star Rating */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: r.rating }).map((_, idx) => (
                  <Star key={idx} size={16} className="fill-gold text-gold" />
                ))}
              </div>

              {/* Review Text */}
              <blockquote className="flex-1 font-display text-lg italic text-espresso/90 leading-relaxed mb-6">
                "{r.text}"
              </blockquote>

              {/* Quote Icon Overlay (Decorative) */}
              <div className="absolute right-6 top-6 text-gold/10 pointer-events-none">
                <Quote size={56} className="rotate-180" />
              </div>

              {/* Author Info */}
              <div className="border-t border-gold/10 pt-4 mt-auto">
                <div className="font-display text-base font-semibold text-espresso">
                  {r.name}
                </div>
                <div className="font-body text-[11px] uppercase tracking-wider text-gold mt-0.5">
                  {r.role}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Swipe Indicator for Mobile */}
        <div className="mt-4 flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.25em] text-gold/75 md:hidden">
          <span>Swipe to read reviews</span>
        </div>
      </div>
    </section>
  );
}
