import { motion, useMotionValue, useSpring, useInView } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

export function SectionBadge({ children }: { children: ReactNode }) {
  return (
    <div className="inline-flex items-center gap-3 text-[11px] tracking-[0.35em] uppercase text-gold font-body font-medium">
      <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#B8860B]" />
      {children}
      <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#B8860B]" />
    </div>
  );
}

export function GoldDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`}>
      <span className="h-px w-24 bg-gradient-to-r from-transparent via-[#B8860B] to-transparent" />
      <span className="h-1.5 w-1.5 rotate-45 bg-[#D4A843]" />
      <span className="h-px w-24 bg-gradient-to-r from-transparent via-[#B8860B] to-transparent" />
    </div>
  );
}

export function WordsPullUp({
  text,
  className = "",
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom mr-[0.25em]">
          <motion.span
            className="inline-block"
            initial={{ y: "110%", opacity: 0, filter: "blur(12px)" }}
            animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.1, ease: EASE, delay: delay + i * 0.08 }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function WordsPullUpMultiStyle({
  parts,
  className = "",
  delay = 0,
}: {
  parts: { text: string; className?: string }[];
  className?: string;
  delay?: number;
}) {
  let counter = 0;
  return (
    <span className={className}>
      {parts.map((part, pi) => {
        const words = part.text.split(" ");
        return (
          <span key={pi} className={part.className}>
            {words.map((w, i) => {
              const idx = counter++;
              return (
                <span key={i} className="inline-block overflow-hidden align-bottom mr-[0.18em]">
                  <motion.span
                    className="inline-block"
                    initial={{ y: "110%", opacity: 0, filter: "blur(14px)" }}
                    animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                    transition={{ duration: 1.1, ease: EASE, delay: delay + idx * 0.07 }}
                  >
                    {w}
                  </motion.span>
                </span>
              );
            })}
          </span>
        );
      })}
    </span>
  );
}

export function AnimatedCounter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10px" });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1600;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.floor(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

export function MouseGlow() {
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const sx = useSpring(x, { stiffness: 80, damping: 20, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 80, damping: 20, mass: 0.6 });
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const onMove = (e: MouseEvent) => {
      x.set(e.clientX - 250);
      y.set(e.clientY - 250);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [x, y]);
  return (
    <motion.div
      aria-hidden
      style={{
        x: sx,
        y: sy,
        background:
          "radial-gradient(circle, rgba(212,168,67,0.18), transparent 70%)",
        mixBlendMode: "soft-light",
      }}
      className="pointer-events-none fixed left-0 top-0 z-[60] h-[500px] w-[500px] rounded-full hidden md:block"
    />
  );
}

export function FloatingParticles({ count = 18 }: { count?: number }) {
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    setIsDesktop(window.innerWidth >= 768);
    const onResize = () => setIsDesktop(window.innerWidth >= 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  if (!isDesktop) return null;

  const particles = Array.from({ length: count });
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((_, i) => {
        const size = 2 + (i % 4);
        const left = (i * 53) % 100;
        const top = (i * 37) % 100;
        const dur = 8 + (i % 6) * 2;
        return (
          <motion.span
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: size,
              height: size,
              background: "radial-gradient(circle, #E9C977, transparent 70%)",
              boxShadow: "0 0 12px #D4A84355",
            }}
            animate={{ y: [0, -30, 0], opacity: [0.2, 0.9, 0.2] }}
            transition={{ duration: dur, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
          />
        );
      })}
    </div>
  );
}

export function ArchCard({
  children,
  className = "",
  hover = true,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 40 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1.1, ease: EASE }}
      whileHover={hover ? { y: -10, scale: 1.015 } : undefined}
      className={`arch-frame relative overflow-hidden border border-gold-soft shadow-royal ${className}`}
    >
      {children}
    </motion.div>
  );
}

export { EASE };