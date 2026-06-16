import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { ZOMATO_ORDER_URL } from "@/data/menu";
import { trackReservationClick, trackMenuViewClick } from "@/lib/analytics";

const LINKS = [
  { label: "Story", href: "/#story" },
  { label: "Experience", href: "/#experience" },
  { label: "Menu", href: "/#menu" },
  { label: "Ambience", href: "/#ambience" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Reserve", href: "/#reserve" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    
    setIsMobile(window.innerWidth < 768);
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", onResize);
    
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className="fixed inset-x-0 top-0 z-50 transition-all duration-500"
      style={{
        background: scrolled 
          ? (isMobile ? "rgba(246,240,228,0.98)" : "rgba(246,240,228,0.92)") 
          : (isMobile ? "rgba(246,240,228,0.85)" : "rgba(246,240,228,0.55)"),
        backdropFilter: isMobile ? "none" : "blur(18px)",
        boxShadow: scrolled ? "0 12px 40px -20px rgba(92,61,46,0.25)" : "none",
        borderBottom: scrolled ? "1px solid rgba(184,134,11,0.18)" : "1px solid transparent",
      }}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 md:px-10 md:py-6">
        <div className="hidden flex-1 items-center gap-8 md:flex">
          {LINKS.slice(0, 3).map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => {
                if (l.label === "Menu") trackMenuViewClick("explore_menu", "Navbar");
              }}
              className="gold-underline font-body text-[12px] uppercase tracking-[0.28em] text-warm"
            >
              {l.label}
            </a>
          ))}
        </div>
        <a href="#top" className="flex flex-1 items-center justify-start md:justify-center">
          <div className="text-center leading-none">
            <div className="font-display text-[10px] uppercase tracking-[0.4em] text-gold">Est. 2018</div>
            <div className="font-display text-2xl font-medium tracking-[0.2em] text-espresso md:text-3xl">
              REEVES <span className="italic text-gold">RESTAURANT</span>
            </div>
          </div>
        </a>
        <div className="hidden flex-1 items-center justify-end gap-6 md:flex">
          {LINKS.slice(3, 5).map((l) => (
            <a key={l.href} href={l.href} className="gold-underline font-body text-[12px] uppercase tracking-[0.28em] text-warm">
              {l.label}
            </a>
          ))}
          <a
            href={ZOMATO_ORDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackMenuViewClick("zomato_order", "Navbar_Button")}
            className="inline-flex items-center rounded-full border border-gold px-4.5 py-2 font-body text-[11px] uppercase tracking-[0.22em] text-espresso hover:bg-gold/10 transition hover:translate-y-[-2px]"
          >
            Order Online
          </a>
          <a
            href="/#reserve"
            onClick={() => trackReservationClick("Navbar_Reserve")}
            className="inline-flex items-center rounded-full bg-gradient-to-r from-[#B8860B] to-[#D4A843] px-5 py-2 font-body text-[11px] uppercase tracking-[0.22em] text-white shadow-[0_10px_30px_-12px_rgba(184,134,11,0.6)] transition hover:translate-y-[-2px]"
          >
            Reserve
          </a>
        </div>
        <button onClick={() => setOpen((o) => !o)} className="md:hidden text-espresso" aria-label="Menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <div className="border-t border-gold-soft bg-cream/95 md:hidden">
          <div className="flex flex-col gap-1 px-6 py-5">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => {
                  setOpen(false);
                  if (l.label === "Menu") trackMenuViewClick("explore_menu", "Navbar_Mobile");
                  if (l.label === "Reserve") trackReservationClick("Navbar_Mobile_Reserve");
                }}
                className="py-2.5 font-body text-sm uppercase tracking-[0.25em] text-warm"
              >
                {l.label}
              </a>
            ))}
            <a
              href={ZOMATO_ORDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                setOpen(false);
                trackMenuViewClick("zomato_order", "Navbar_Mobile_Button");
              }}
              className="mt-4 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#B8860B] to-[#D4A843] py-3 text-center font-body text-xs uppercase tracking-[0.25em] text-white shadow-[0_10px_25px_-8px_rgba(184,134,11,0.5)]"
            >
              Order Online
            </a>
          </div>
        </div>
      )}
    </motion.header>
  );
}