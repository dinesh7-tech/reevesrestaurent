import { motion } from "framer-motion";
import { SectionBadge, EASE } from "./primitives";

export function VideoSection() {
  return (
    <section id="experience-video" className="relative overflow-hidden bg-cream py-24 md:py-32">
      {/* Background accents */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(50% 50% at 50% 50%, rgba(212,168,67,0.1), transparent)",
        }}
      />
      
      <div className="relative mx-auto max-w-[1000px] px-6 md:px-10">
        <div className="flex flex-col items-center text-center mb-16">
          <SectionBadge>Video Tour</SectionBadge>
          <h2 className="mt-6 font-display font-light text-espresso leading-tight text-center" style={{ fontSize: "clamp(32px, 4.5vw, 60px)" }}>
            A Glimpse of the <span className="italic text-gold">Royale</span> Experience
          </h2>
          <p className="mt-4 max-w-lg mx-auto font-body text-sm text-warm">
            Step inside Reeves Royale and experience the luxury dining ambience and culinary artistry in Kakinada.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: EASE }}
          className="relative overflow-hidden rounded-3xl border border-gold-soft bg-espresso p-2 md:p-3 shadow-[0_30px_70px_-20px_rgba(92,61,46,0.25)]"
        >
          {/* Inner gold frame border */}
          <div className="absolute inset-2 md:inset-3 rounded-[18px] md:rounded-[20px] border border-gold/30 pointer-events-none z-10" />
          
          {/* Responsive Video Container */}
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black z-0">
            <iframe
              className="absolute inset-0 w-full h-full"
              src="https://www.youtube.com/embed/-8yKjnkUY7g?si=7RljkqmhTR09M8RE"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
