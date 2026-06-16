import { Star, Quote } from "lucide-react";
import { SectionBadge } from "./primitives";

const REVIEWS = [
  {
    name: "Raghavendra Prasad",
    role: "Culinary Critic",
    rating: 5,
    text: "The Royal Biryani is an absolute masterpiece. The spices are perfectly balanced, and the meat is incredibly tender. But what truly sets Reeves Restaurant apart is the regal ambiance—every detail, from the archways to the service, makes you feel like royalty.",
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
  {
    name: "S. Srinivas",
    role: "Local Food Blogger",
    rating: 5,
    text: "Reeves has redefined premium dining in Kakinada. The Paneer Konaseema Biryani is a revelation, and the level of hospitality is unmatched. It's our absolute go-to for special family occasions.",
  },
  {
    name: "Priya Sharma",
    role: "Tech Lead",
    rating: 5,
    text: "The ambiance here is breathtaking. It feels like stepping into a grand royal palace. The service is incredibly prompt, and the starters are absolutely delicious and beautifully presented.",
  },
  {
    name: "Rajesh Verma",
    role: "Business Executive",
    rating: 5,
    text: "Impressive private dining rooms and a very professional atmosphere. Perfect place to treat clients. The Tandoori Chicken is tender, smoky, and absolutely delicious.",
  },
  {
    name: "Meera Sen",
    role: "Travel Vlogger",
    rating: 5,
    text: "A must-visit culinary destination in Andhra Pradesh. The blend of heritage recipes with a contemporary, high-end fine dining experience is exceptional. Absolutely loved every bite!",
  },
];

function ReviewCard({ r }: { r: typeof REVIEWS[0] }) {
  return (
    <div className="relative flex flex-col bg-cream border border-gold-soft/30 p-8 rounded-3xl transition-all duration-300 w-[85vw] sm:w-[450px] md:w-[400px] shrink-0 whitespace-normal hover:shadow-[0_20px_40px_-15px_rgba(92,61,46,0.15)] hover:-translate-y-1">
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
    </div>
  );
}

export function ReviewsSection() {
  return (
    <section id="reviews" className="relative overflow-hidden bg-cream-alt py-24 md:py-32">
      {/* Background accents */}
      <div className="absolute inset-0 pointer-events-none opacity-5 bg-[radial-gradient(#B8860B_1px,transparent_1.5px)] [background-size:24px_24px]" />
      
      <div className="relative mx-auto w-full">
        <div className="flex flex-col items-center text-center mb-16 px-6 md:px-10">
          <SectionBadge>Guest Testimonials</SectionBadge>
          <h2 className="mt-6 font-display font-light text-espresso leading-tight text-center" style={{ fontSize: "clamp(32px, 4.5vw, 60px)" }}>
            Words from Our <span className="italic text-gold">Honored Guests</span>
          </h2>
          <p className="mt-4 max-w-lg mx-auto font-body text-sm text-warm">
            We are humbled to share the dining experiences of those who have graced Reeves Restaurant.
          </p>
        </div>

        {/* Scrolling Marquee Container */}
        <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]">
          <div className="flex w-max gap-0 py-4 animate-marquee pause-hover">
            {/* Track 1 */}
            <div className="flex gap-6 shrink-0 pr-6">
              {REVIEWS.map((r, i) => (
                <ReviewCard key={`r1-${r.name}-${i}`} r={r} />
              ))}
            </div>
            {/* Track 2 (Duplicate for seamless loop) */}
            <div className="flex gap-6 shrink-0 pr-6" aria-hidden="true">
              {REVIEWS.map((r, i) => (
                <ReviewCard key={`r2-${r.name}-${i}`} r={r} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
