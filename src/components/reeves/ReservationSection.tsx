import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, MessageSquare } from "lucide-react";
import { GoldDivider, EASE, FloatingParticles } from "./primitives";
import { GOOGLE_MAPS_URL } from "@/data/menu";
import { Calendar20 } from "@/components/ui/demo";
import { trackFormSubmission, trackWhatsAppClick, trackPhoneCallClick, trackEvent } from "@/lib/analytics";

export function ReservationSection() {
  const [name, setName] = useState("");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>("11:30 AM");
  const [guests, setGuests] = useState("2");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !selectedDate || !selectedTime) {
      alert("Please enter your Name and select a Date and Time.");
      return;
    }

    const dateStr = selectedDate.toLocaleDateString("en-US", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    const formattedMessage = `Hello Reeves Restaurant, I would like to reserve a table:
- Name: ${name}
- Guests: ${guests}
- Date: ${dateStr}
- Time: ${selectedTime}
${message.trim() ? `- Message: ${message.trim()}` : ""}`;

    // Track analytics events
    trackFormSubmission("Reservation Form", guests, selectedTime || "", dateStr);
    trackWhatsAppClick("Reservation_Form_Submit");

    const whatsappUrl = `https://wa.me/919160345681?text=${encodeURIComponent(formattedMessage)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section id="reserve" className="relative overflow-hidden bg-deep-brown py-28 md:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(50% 50% at 50% 0%, rgba(212,168,67,0.28), transparent), radial-gradient(40% 40% at 50% 100%, rgba(184,134,11,0.22), transparent)",
        }}
      />
      <FloatingParticles count={14} />

      <div className="relative mx-auto max-w-[1100px] px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.1, ease: EASE }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-3 font-body text-[11px] uppercase tracking-[0.4em] text-gold-bright">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#D4A843]" />
            Reserve Your Table
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#D4A843]" />
          </div>

          <h2
            className="mt-8 font-display font-light leading-[0.95]"
            style={{ fontSize: "clamp(42px, 6vw, 90px)", color: "#F6F0E4" }}
          >
            Ready for a <br />
            <span className="italic text-gold-bright">Royal</span> Experience?
          </h2>
          <GoldDivider className="mt-8" />
          
          <p className="mx-auto mt-8 max-w-xl font-body text-[15px] leading-[1.8]" style={{ color: "rgba(246,240,228,0.7)" }}>
            Reserve a table at Reeves Restaurant. Fill in your details below and confirm your booking instantly via WhatsApp.
          </p>

          {/* Interactive Reservation Form */}
          <div className="mx-auto mt-12 max-w-[720px] bg-[#1C0E0A] border border-[#D4A843]/20 p-6 md:p-8 rounded-3xl text-left shadow-2xl">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="res-name" className="font-body text-[11px] uppercase tracking-wider text-[#D4A843]">
                    Your Name *
                  </label>
                  <input
                    id="res-name"
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#2C1915] border border-[#D4A843]/40 rounded-xl px-4 py-3 text-white placeholder:text-muted-warm/60 focus:outline-none focus:border-[#D4A843] focus:bg-[#351E19] transition font-body text-sm"
                  />
                </div>

                {/* Guests */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="res-guests" className="font-body text-[11px] uppercase tracking-wider text-[#D4A843]">
                    Number of Guests
                  </label>
                  <select
                    id="res-guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full bg-[#2C1915] border border-[#D4A843]/40 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#D4A843] focus:bg-[#351E19] transition font-body text-sm cursor-pointer"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, "10+"].map((num) => (
                      <option key={num} value={num} className="bg-espresso text-cream">
                        {num} {num === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Calendar with Time Presets Grid */}
              <div className="flex flex-col gap-2">
                <label className="font-body text-[11px] uppercase tracking-wider text-[#D4A843]">
                  Select Date & Time *
                </label>
                <Calendar20
                  selectedDate={selectedDate}
                  onSelectDate={setSelectedDate}
                  selectedTime={selectedTime}
                  onSelectTime={setSelectedTime}
                />
              </div>

              {/* Message (Optional) */}
              <div className="flex flex-col gap-2">
                <label htmlFor="res-message" className="font-body text-[11px] uppercase tracking-wider text-[#D4A843]">
                  Special Requests / Optional Message
                </label>
                <textarea
                  id="res-message"
                  rows={3}
                  placeholder="Tell us about food allergies, celebrations, or seating preferences..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-[#2C1915] border border-[#D4A843]/40 rounded-xl px-4 py-3 text-white placeholder:text-muted-warm/60 focus:outline-none focus:border-[#D4A843] focus:bg-[#351E19] transition font-body text-sm resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full group mt-2 flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#B8860B] to-[#D4A843] py-4 text-center font-body text-[12px] uppercase tracking-[0.3em] text-[#1E110D] font-bold shadow-lg hover:shadow-gold/25 transition cursor-pointer"
              >
                <MessageSquare size={16} />
                Reserve Table via WhatsApp
                <ArrowUpRight size={16} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
              </button>
            </form>
          </div>

          {/* Quick Details footer */}
          <div className="mt-20 grid grid-cols-1 gap-8 border-t border-[#D4A843]/20 pt-12 sm:grid-cols-3">
            <div>
              <div className="font-body text-[10px] uppercase tracking-[0.35em] text-gold-bright">Hours & Contact</div>
              <div className="mt-3 font-display text-base leading-snug" style={{ color: "#F6F0E4" }}>
                Everyday: <br />
                11AM – 4:30PM & 6:30PM – 10:15PM
              </div>
              <a
                href="tel:+919160345681"
                onClick={() => trackPhoneCallClick("+919160345681", "Reservation_Section_Footer")}
                className="mt-1.5 block font-display text-lg hover:text-gold-bright transition-colors duration-300"
                style={{ color: "rgba(246,240,228,0.7)" }}
              >
                +91 91603 45681
              </a>
            </div>
            <div>
              <div className="font-body text-[10px] uppercase tracking-[0.35em] text-gold-bright">Address</div>
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('map_click', { location: 'Reservation_Section_Footer' })}
                className="mt-3 block font-display text-2xl hover:text-gold-bright transition-colors duration-300"
                style={{ color: "#F6F0E4" }}
              >
                Surya Rao Peta, Kakinada
              </a>
            </div>
            <div>
              <div className="font-body text-[10px] uppercase tracking-[0.35em] text-gold-bright">Dress Code</div>
              <div className="mt-3 font-display text-2xl italic" style={{ color: "#F6F0E4" }}>Smart Casual</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}