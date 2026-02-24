"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import gsap from "gsap";

export default function CTASection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const btns = sectionRef.current?.querySelectorAll(".cta-btn-glow");
    if (btns) {
      btns.forEach((btn) => {
        gsap.to(btn, {
          boxShadow: "0 0 40px rgba(255, 107, 44, 0.4)",
          duration: 1.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    }
  }, []);

  return (
    <section
      id="cta"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Orange gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-brand via-orange-light to-orange-brand" />

      {/* Decorative circles */}
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/5 rounded-full" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-white/5 rounded-full" />

      {/* Car image */}
      <div className="absolute bottom-0 right-0 w-2/3 max-w-2xl opacity-20 pointer-events-none">
        <Image
          src="/images/car-front-night.png"
          alt=""
          width={800}
          height={600}
          className="w-full h-auto object-contain"
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight"
        >
          Ready to Drive
          <br />
          the Future?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-white/80 text-lg max-w-xl mx-auto"
        >
          Join the electric revolution. Reserve your MEV Surge SUV today and be
          among the first to experience clean, intelligent mobility.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <button className="cta-btn-glow px-10 py-4 bg-white text-orange-brand font-bold rounded-full hover:bg-gray-100 transition-colors text-lg min-h-[44px]">
            Pre-Order Now
          </button>
          <button className="px-10 py-4 bg-white/20 backdrop-blur-sm text-white font-bold rounded-full border-2 border-white/40 hover:bg-white/30 transition-colors text-lg min-h-[44px]">
            Book a Test Drive
          </button>
        </motion.div>
      </div>
    </section>
  );
}
