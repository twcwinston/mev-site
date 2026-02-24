"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Crosshair } from "lucide-react";
import Image from "next/image";

const hotspots = [
  { x: 25, y: 35, label: "Panoramic Roof", desc: "Full glass ceiling with UV protection" },
  { x: 70, y: 30, label: "LED Matrix Lights", desc: "Adaptive intelligent headlamps" },
  { x: 50, y: 65, label: "Dual Motor AWD", desc: "Instant torque to all four wheels" },
  { x: 15, y: 60, label: "Aero Design", desc: "0.23 Cd drag coefficient" },
];

export default function VehicleShowcase() {
  const [activeHotspot, setActiveHotspot] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const progress = 1 - rect.top / window.innerHeight;
      if (progress > 0 && progress < 2) {
        sectionRef.current.style.setProperty("--scroll-progress", `${progress}`);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="vehicles"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-charcoal overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-brand/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-orange-light font-semibold tracking-widest uppercase text-sm mb-4">
            The Vehicle
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white">
            MEV Surge SUV
          </h2>
        </motion.div>

        {/* Vehicle image area with hotspots */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative max-w-4xl mx-auto aspect-[16/9] rounded-3xl overflow-hidden"
        >
          {/* Real car photo — transparent PNG */}
          <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-b from-charcoal to-black p-4">
            <Image
              src="/images/car-front-teal.png"
              alt="MEV Surge SUV"
              width={1400}
              height={788}
              className="w-full h-auto object-contain scale-110 drop-shadow-[0_20px_60px_rgba(255,107,44,0.2)]"
            />
          </div>

          {/* Interactive hotspots */}
          {hotspots.map((spot, i) => (
            <div
              key={i}
              className="absolute cursor-pointer group"
              style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
              onMouseEnter={() => setActiveHotspot(i)}
              onMouseLeave={() => setActiveHotspot(null)}
              onFocus={() => setActiveHotspot(i)}
              onBlur={() => setActiveHotspot(null)}
              tabIndex={0}
              role="button"
              aria-label={`Feature: ${spot.label}`}
            >
              <div className="relative">
                <div className="w-8 h-8 rounded-full bg-orange-brand/30 flex items-center justify-center animate-pulse-glow min-w-[44px] min-h-[44px] -ml-[6px] -mt-[6px]">
                  <Crosshair className="text-orange-light" size={16} />
                </div>

                {/* Tooltip */}
                {activeHotspot === i && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 px-4 py-3 bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 whitespace-nowrap z-20"
                  >
                    <p className="text-white font-semibold text-sm">{spot.label}</p>
                    <p className="text-white/60 text-xs mt-1">{spot.desc}</p>
                  </motion.div>
                )}
              </div>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <a
            href="#cta"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-orange-brand to-orange-light text-white font-bold rounded-full hover:shadow-xl hover:shadow-orange-brand/30 transition-all text-lg min-h-[44px]"
          >
            Build Your Vehicle
          </a>
        </motion.div>
      </div>
    </section>
  );
}
