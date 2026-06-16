import { GoldDivider } from "./primitives";
import { ArrowUpRight } from "lucide-react";
import { ZOMATO_ORDER_URL, GOOGLE_MAPS_URL } from "@/data/menu";
import { trackPhoneCallClick, trackReservationClick, trackMenuViewClick, trackEvent } from "@/lib/analytics";

export function Footer() {
  return (
    <footer className="bg-cream py-20">
      <div className="mx-auto max-w-[1100px] px-6 text-center md:px-10">
        <div className="font-display text-[10px] uppercase tracking-[0.4em] text-gold">Est. 2018</div>
        <div className="mt-3 font-display text-4xl tracking-[0.15em] text-espresso md:text-5xl">
          REEVES <span className="italic text-gold">RESTAURANT</span>
        </div>
        <div className="mt-4 font-display italic text-warm">Experience the Difference</div>
        <GoldDivider className="mt-12" />
        <div className="mt-12 grid grid-cols-1 gap-10 text-left sm:grid-cols-3">
          <div>
            <div className="font-body text-[10px] uppercase tracking-[0.35em] text-gold">Location</div>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('map_click', { location: 'Footer' })}
              className="mt-3 block font-display text-lg text-espresso hover:text-gold transition-colors duration-300 w-fit"
            >
              Surya Rao Peta <br /> Kakinada, Andhra Pradesh
            </a>
          </div>
          <div>
            <div className="font-body text-[10px] uppercase tracking-[0.35em] text-gold">Opening Hours & Contact</div>
            <div className="mt-3 font-display text-base text-espresso leading-snug">
              Everyday: <br />
              11AM — 4:30PM & 6:30PM — 10:15PM
            </div>
            <a
              href="tel:+919160345681"
              onClick={() => trackPhoneCallClick('+919160345681', 'Footer')}
              className="mt-1 block font-display text-lg text-espresso hover:text-gold transition-colors duration-300 w-fit"
            >
              +91 91603 45681
            </a>
          </div>
          <div>
            <div className="font-body text-[10px] uppercase tracking-[0.35em] text-gold">Quick Links</div>
            <div className="mt-3 flex flex-col gap-1">
              <a href="/#story" className="gold-underline font-display text-lg text-espresso w-fit">Our Story</a>
              <a
                href="/#menu"
                onClick={() => trackMenuViewClick('explore_menu', 'Footer')}
                className="gold-underline font-display text-lg text-espresso w-fit"
              >
                Menu
              </a>
              <a
                href="/#reserve"
                onClick={() => trackReservationClick('Footer_Link')}
                className="gold-underline font-display text-lg text-espresso w-fit"
              >
                Reserve
              </a>
              <a href="/#reviews" className="gold-underline font-display text-lg text-espresso w-fit">Reviews</a>
              <a href="/about" className="gold-underline font-display text-lg text-espresso w-fit">About Us</a>
              <a href="/terms" className="gold-underline font-display text-lg text-espresso w-fit">Terms & Conditions</a>
              <a
                href={ZOMATO_ORDER_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackMenuViewClick('zomato_order', 'Footer')}
                className="gold-underline font-display text-lg text-espresso w-fit flex items-center gap-1"
              >
                Order Online <ArrowUpRight size={14} className="text-gold" />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-16 border-t border-gold-soft pt-8 font-body text-[11px] uppercase tracking-[0.3em] text-muted-warm">
          © {new Date().getFullYear()} Reeves Restaurant · Crafted with care in <a href="https://dineshshowcase.vercel.app/" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors duration-300 underline uppercase">DINESH</a>
        </div>
      </div>
    </footer>
  );
}