"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import gsap from "gsap";

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const gradientRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const handleScroll = () => {
      if (!gradientRef.current) return;
      const scrollY = window.scrollY;
      gradientRef.current.style.transform = `translateY(${scrollY * 0.3}px)`;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    // GSAP glow animation
    const glowEl = heroRef.current?.querySelector(".charging-glow");
    if (glowEl) {
      gsap.to(glowEl, {
        opacity: 0.8,
        scale: 1.2,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }

    // Motion blur streaks
    const streaks = heroRef.current?.querySelectorAll(".speed-streak");
    if (streaks) {
      streaks.forEach((streak, i) => {
        gsap.fromTo(
          streak,
          { x: -200, opacity: 0 },
          {
            x: 400,
            opacity: 0,
            duration: 1.5 + i * 0.3,
            repeat: -1,
            delay: i * 0.8,
            ease: "power2.in",
            keyframes: [
              { x: -200, opacity: 0 },
              { x: 0, opacity: 0.4 },
              { x: 400, opacity: 0 },
            ],
          }
        );
      });
    }

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background gradient */}
      <div
        ref={gradientRef}
        className="absolute inset-0 bg-gradient-to-b from-orange-brand via-orange-light to-white"
      />

      {/* Speed streaks */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="speed-streak absolute h-[2px] w-32 bg-gradient-to-r from-transparent via-white/40 to-transparent"
            style={{ top: `${20 + i * 15}%`, left: "30%" }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-12 items-center pt-24">
        {/* Left text */}
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black text-white leading-[0.95] tracking-tight"
          >
            Drive
            <br />
            The
            <br />
            <span className="text-charcoal">Future</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-6 text-lg sm:text-xl text-white/90 max-w-md"
          >
            Accelerating Bangladesh toward clean electric mobility.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <a
              href="#performance"
              className="px-8 py-4 bg-charcoal text-white font-bold rounded-full hover:bg-black transition-colors text-base min-h-[44px] flex items-center"
            >
              Explore MEV
            </a>
            <a
              href="#cta"
              className="px-8 py-4 bg-white/20 backdrop-blur-sm text-white font-bold rounded-full border border-white/30 hover:bg-white/30 transition-colors text-base min-h-[44px] flex items-center"
            >
              Pre-Order Now
            </a>
          </motion.div>
        </div>

        {/* Right - Car placeholder with effects */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="relative flex items-center justify-center"
        >
          {/* Charging glow */}
          <div className="charging-glow absolute w-64 h-64 bg-orange-light/30 rounded-full blur-3xl" />

          {/* Real car photo — transparent PNG */}
          <div className="relative w-full max-w-3xl lg:-mr-20">
            <Image
              src="/images/car-hero.png"
              alt="MEV Surge SUV"
              width={1200}
              height={900}
              className="w-full h-auto drop-shadow-[0_20px_60px_rgba(255,107,44,0.3)] scale-110 lg:scale-125"
              priority
            />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-white/60 text-xs font-medium tracking-widest uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="text-white/60" size={24} />
        </motion.div>
      </motion.div>
    </section>
  );
}
