import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/reeves/Navbar";
import { Footer } from "@/components/reeves/Footer";
import { SectionBadge, MouseGlow } from "@/components/reeves/primitives";
import { motion } from "framer-motion";
import { SEO_CONFIG } from "../lib/seo-config";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — Reeves Restaurant Kakinada" },
      { name: "description", content: "Read the Terms & Conditions and usage policy of Reeves Restaurant Kakinada website." },
      { property: "og:title", content: "Terms & Conditions — Reeves Restaurant Kakinada" },
      { property: "og:description", content: "Read the Terms & Conditions and usage policy of Reeves Restaurant Kakinada website." },
      { property: "og:image", content: "https://lovable-royale.vercel.app/fine-dining.jpg" },
      { property: "og:url", content: `${SEO_CONFIG.siteUrl}/terms` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "Terms & Conditions — Reeves Restaurant Kakinada" },
      { name: "twitter:description", content: "Read the Terms & Conditions and usage policy of Reeves Restaurant Kakinada website." },
      { name: "twitter:image", content: "https://lovable-royale.vercel.app/fine-dining.jpg" }
    ],
    links: [
      { rel: "canonical", href: `${SEO_CONFIG.siteUrl}/terms` }
    ]
  }),
  component: Terms,
});

function Terms() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-cream">
      <MouseGlow />
      <Navbar />
      
      <section className="relative px-6 pt-36 pb-24 md:pt-48 md:pb-36">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none opacity-5 bg-[radial-gradient(#B8860B_1px,transparent_1.5px)] [background-size:24px_24px]" />
        
        <div className="mx-auto max-w-[850px]">
          <div className="flex flex-col items-center text-center mb-16">
            <SectionBadge>Legal</SectionBadge>
            <h1 className="mt-6 font-display font-light text-espresso leading-tight" style={{ fontSize: "clamp(36px, 5vw, 64px)" }}>
              Terms & <span className="italic text-gold">Conditions</span>
            </h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-3xl border border-gold-soft bg-cream-alt p-8 md:p-12 shadow-[0_20px_50px_-20px_rgba(92,61,46,0.15)]"
          >
            {/* Inner gold frame border */}
            <div className="absolute inset-4 rounded-[20px] border border-gold/20 pointer-events-none" />
            
            <div className="relative z-10 flex flex-col gap-6 font-body text-[15px] text-espresso/90 leading-[1.8] text-left">
              <p className="font-display text-xl italic text-gold text-center mb-6">
                Welcome to Reeves Restaurant Kakinada.
              </p>
              
              <p className="text-center font-medium border-b border-gold/15 pb-6">
                By using this website, you agree to the following terms and conditions:
              </p>

              <div className="flex flex-col gap-8 mt-4">
                <div>
                  <h2 className="font-display text-2xl text-gold font-light mb-2">1. Website Use</h2>
                  <p>
                    This website is provided for general information about Reeves Restaurant Kakinada and its products or services.
                  </p>
                </div>

                <div>
                  <h2 className="font-display text-2xl text-gold font-light mb-2">2. Information Accuracy</h2>
                  <p>
                    We make reasonable efforts to keep the information on this website accurate and up to date. However, we do not guarantee that all information is complete or error-free.
                  </p>
                </div>

                <div>
                  <h2 className="font-display text-2xl text-gold font-light mb-2">3. Intellectual Property</h2>
                  <p>
                    All content on this website, including text, images, logos, and designs, belongs to Reeves Restaurant Kakinada and may not be copied or used without permission.
                  </p>
                </div>

                <div>
                  <h2 className="font-display text-2xl text-gold font-light mb-2">4. External Links</h2>
                  <p>
                    If this website contains links to other websites, we are not responsible for the content or practices of those websites.
                  </p>
                </div>

                <div>
                  <h2 className="font-display text-2xl text-gold font-light mb-2">5. Limitation of Liability</h2>
                  <p>
                    Reeves Restaurant Kakinada is not responsible for any loss or damage resulting from the use of this website.
                  </p>
                </div>

                <div>
                  <h2 className="font-display text-2xl text-gold font-light mb-2">6. Changes to These Terms</h2>
                  <p>
                    We may update these Terms & Conditions from time to time. Any changes will be posted on this page.
                  </p>
                </div>

                <div>
                  <h2 className="font-display text-2xl text-gold font-light mb-2">7. Contact</h2>
                  <p>
                    If you have any questions about these Terms & Conditions, please contact Reeves Restaurant Kakinada.
                  </p>
                </div>
              </div>

              <p className="mt-8 pt-6 border-t border-gold/15 text-center font-display italic text-lg text-gold">
                By continuing to use this website, you agree to these Terms & Conditions.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
