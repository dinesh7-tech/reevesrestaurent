import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/reeves/Navbar";
import { Footer } from "@/components/reeves/Footer";
import { SectionBadge, MouseGlow } from "@/components/reeves/primitives";
import { motion } from "framer-motion";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Reeves Royale Kakinada" },
      { name: "description", content: "Learn about Reeves Royale Kakinada, our values, and our commitment to quality, transparency, and outstanding customer service." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-cream">
      <MouseGlow />
      <Navbar />
      
      <section className="relative px-6 pt-36 pb-24 md:pt-48 md:pb-36">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none opacity-5 bg-[radial-gradient(#B8860B_1px,transparent_1.5px)] [background-size:24px_24px]" />
        
        <div className="mx-auto max-w-[800px]">
          <div className="flex flex-col items-center text-center mb-16">
            <SectionBadge>Our Story</SectionBadge>
            <h1 className="mt-6 font-display font-light text-espresso leading-tight" style={{ fontSize: "clamp(40px, 5.5vw, 72px)" }}>
              About <span className="italic text-gold">Us</span>
            </h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="prose prose-stone max-w-none text-center"
          >
            <div className="relative overflow-hidden rounded-3xl border border-gold-soft bg-cream-alt p-8 md:p-12 shadow-[0_20px_50px_-20px_rgba(92,61,46,0.15)]">
              {/* Inner gold frame border */}
              <div className="absolute inset-4 rounded-[20px] border border-gold/20 pointer-events-none" />
              
              <div className="relative z-10 flex flex-col gap-8 font-body text-base md:text-lg text-espresso/90 leading-[1.8]">
                <p className="font-display text-2xl md:text-3xl italic text-gold font-light leading-relaxed">
                  Welcome to REEVES ROYALE Kakinada, your trusted destination for quality products and exceptional customer service.
                </p>
                
                <p>
                  We are dedicated to providing our customers with carefully selected products that combine quality, value, and reliability.
                </p>
                
                <p>
                  At REEVES ROYALE Kakinada, we believe in building lasting relationships with our customers through honesty, transparency, and a commitment to excellence. Our goal is to make your shopping experience simple, secure, and enjoyable.
                </p>
                
                <p>
                  Whether you're browsing our latest offerings or making a purchase, we strive to deliver outstanding service and customer satisfaction every step of the way.
                </p>
                
                <p className="font-display italic text-gold text-xl mt-4">
                  Thank you for choosing REEVES ROYALE Kakinada.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
