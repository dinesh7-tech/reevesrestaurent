import { motion } from "framer-motion";
import { ArrowUpRight, ShoppingBag } from "lucide-react";
import { SectionBadge, EASE } from "./primitives";
import { MENU_DATA, ZOMATO_ORDER_URL } from "@/data/menu";
import { trackMenuViewClick } from "@/lib/analytics";

const CARD_COLORS = [
  "linear-gradient(180deg, #FBF8F1 0%, #D9C9A8 100%)",
  "linear-gradient(180deg, #FBF8F1 0%, #E9C977 100%)",
  "linear-gradient(180deg, #FBF8F1 0%, #C9B68A 100%)",
];

export function SignatureMenu() {
  return (
    <section id="menu" className="relative bg-cream-alt py-28 md:py-40">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none opacity-5 bg-[radial-gradient(#B8860B_1px,transparent_1.5px)] [background-size:24px_24px]" />

      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="flex flex-col items-center text-center">
          <SectionBadge>Signature Menu</SectionBadge>
          <h2 className="mt-8 font-display font-light leading-[0.95] text-espresso text-center" style={{ fontSize: "clamp(40px, 5.5vw, 80px)" }}>
            Ten chapters of the <span className="italic text-gold">Reeves</span> table.
          </h2>
          <p className="mt-6 max-w-xl font-body text-[15px] leading-[1.8] text-warm text-center">
            Explore our rich selections of authentic Biryanis, Fried Rice, Noodles, Starters, Mains, Breads, Drinks, and Soups. Scroll vertically inside each chapter card to browse the full list.
          </p>
        </div>
      </div>

      {/* Chapter Cards Carousel (Slide Effect) */}
      <div className="mt-20 overflow-x-auto overflow-y-hidden snap-x snap-mandatory scroll-px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex gap-8 px-6 pb-12 md:gap-12 md:px-10 mx-auto justify-start lg:justify-center" style={{ width: "max-content", minWidth: "100%" }}>
          {MENU_DATA.map((p, i) => {
            const chapterNum = i + 1;
            const formattedNum = chapterNum < 10 ? `0${chapterNum}` : `${chapterNum}`;

            return (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.1, ease: EASE, delay: i * 0.12 }}
                className="snap-center"
              >
                <div
                  className="arch-frame group relative h-[720px] w-[88vw] max-w-[460px] overflow-hidden border border-gold-soft transition-all duration-700 hover:-translate-y-2"
                  style={{
                    background: CARD_COLORS[i % CARD_COLORS.length],
                    boxShadow: "inset 0 0 70px rgba(184,134,11,0.12), 0 30px 80px -30px rgba(92,61,46,0.3)",
                  }}
                >
                  <div className="absolute inset-5 arch-frame border border-gold/25 pointer-events-none" />
                  <div className="relative flex h-full flex-col px-9 pt-14 pb-10">
                    {/* Top bar of the card */}
                    <div className="flex items-center justify-center">
                      <span className="font-display text-[10px] uppercase tracking-[0.4em] text-gold">Chapter {formattedNum}</span>
                    </div>

                    {/* Title & Tagline */}
                    <h3 className="mt-6 font-display text-4xl leading-none text-espresso md:text-5xl text-center">
                      {p.name.split(" ")[0]} <span className="italic text-gold">{p.name.split(" ").slice(1).join(" ")}</span>
                    </h3>
                    <p className="mt-4 font-display italic text-base text-warm leading-tight text-center min-h-[48px]">{p.tagline}</p>
                    
                    <div className="mx-auto mt-6 mb-4 h-px w-16 bg-gold" />

                    {/* Scrollable list inside the card frame */}
                    <div className="flex-1 overflow-y-auto pr-2 mt-2 mb-4 scrollbar-thin scrollbar-thumb-gold/30 scrollbar-track-transparent [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-gold/25 [&::-webkit-scrollbar-thumb]:rounded-full">
                      {p.subsections ? (
                        <div className="flex flex-col gap-6 pb-4">
                          {p.subsections.map((sub) => (
                            <div key={sub.name} className="flex flex-col">
                              {/* Subsection Title */}
                              <div className="flex items-center gap-2 mb-3">
                                <span className="h-px w-3 bg-gold/50" />
                                <h4 className="font-display text-[15px] uppercase tracking-[0.2em] text-gold font-medium">
                                  {sub.name}
                                </h4>
                              </div>
                              {/* Subsection Items */}
                              <ul className="flex flex-col gap-3.5">
                                {sub.items.map((it) => (
                                  <li key={it.name} className="flex items-baseline justify-between gap-4 border-b border-gold/10 pb-2.5">
                                    <span className="font-display text-[18px] text-espresso leading-snug">{it.name}</span>
                                    <span className="font-display text-base text-gold shrink-0">₹{it.price}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <ul className="flex flex-col gap-3.5 pb-4">
                          {p.items?.map((it) => (
                            <li key={it.name} className="flex items-baseline justify-between gap-4 border-b border-gold/10 pb-2.5">
                              <span className="font-display text-[18px] text-espresso leading-snug">{it.name}</span>
                              <span className="font-display text-base text-gold shrink-0">₹{it.price}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {/* Card bottom info */}
                    <div className="mt-auto border-t border-gold/15 pt-5 flex items-center justify-between">
                      <span className="font-body text-[9px] uppercase tracking-[0.25em] text-muted-warm">Scroll vertically to browse</span>
                      <span className="font-display italic text-gold">Reeves</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Center aligned Swiggy button below the cards */}
      <div className="mt-14 flex flex-col items-center justify-center">
        <a
          href={ZOMATO_ORDER_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackMenuViewClick('zomato_order', 'Menu_Section_Button')}
          className="group inline-flex items-center gap-3 rounded-full bg-espresso px-8 py-4 font-body text-[12px] uppercase tracking-[0.3em] text-[#F6F0E4] shadow-[0_15px_30px_-10px_rgba(92,61,46,0.35)] transition hover:bg-deep-brown hover:translate-y-[-2px] cursor-pointer"
        >
          <ShoppingBag size={15} className="text-gold" />
          Order Online via Zomato
          <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </a>
      </div>
    </section>
  );
}