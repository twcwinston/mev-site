"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";

// Simplified Bangladesh map outline SVG path
const bangladeshPath =
  "M200 50 L220 55 L240 45 L260 55 L270 70 L280 90 L290 85 L300 95 L295 110 L305 130 L310 150 L305 170 L315 185 L320 200 L315 220 L325 240 L320 260 L310 280 L300 300 L285 310 L270 320 L260 335 L245 340 L230 350 L215 345 L200 340 L190 330 L180 315 L170 300 L165 280 L170 260 L160 240 L155 220 L160 200 L165 180 L170 160 L175 140 L170 120 L175 100 L180 80 L185 65 L195 55 Z";

// Charging station dots across Bangladesh
const chargingStations = [
  { x: 230, y: 140, name: "Dhaka", size: "lg" },
  { x: 260, y: 185, name: "Chittagong", size: "lg" },
  { x: 195, y: 110, name: "Rajshahi", size: "md" },
  { x: 210, y: 180, name: "Khulna", size: "md" },
  { x: 240, y: 100, name: "Sylhet", size: "md" },
  { x: 200, y: 250, name: "Barisal", size: "sm" },
  { x: 215, y: 150, name: "Jessore", size: "sm" },
  { x: 250, y: 160, name: "Comilla", size: "sm" },
  { x: 180, y: 160, name: "Pabna", size: "sm" },
  { x: 235, y: 200, name: "Noakhali", size: "sm" },
  { x: 270, y: 230, name: "Cox's Bazar", size: "sm" },
  { x: 190, y: 200, name: "Satkhira", size: "sm" },
];

export default function ChargingNetwork() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const dots = sectionRef.current?.querySelectorAll(".station-dot");
    if (dots) {
      dots.forEach((dot, i) => {
        gsap.to(dot, {
          scale: 1.5,
          opacity: 0.6,
          duration: 1 + Math.random() * 0.5,
          repeat: -1,
          yoyo: true,
          delay: i * 0.2,
          ease: "sine.inOut",
        });
      });
    }
  }, []);

  return (
    <section
      id="charging"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-br from-orange-brand to-orange-light"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left text */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-white/80 font-semibold tracking-widest uppercase text-sm mb-4"
            >
              Charging Infrastructure
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight"
            >
              Powering
              <br />
              the Nation
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-white/80 text-lg max-w-md"
            >
              Our rapidly expanding charging network covers major cities across
              Bangladesh. Fast-charge your MEV in minutes, not hours.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-8 grid grid-cols-2 gap-6"
            >
              <div>
                <div className="text-4xl font-black text-white">50+</div>
                <div className="text-white/70 text-sm mt-1">
                  Charging Stations
                </div>
              </div>
              <div>
                <div className="text-4xl font-black text-white">15 min</div>
                <div className="text-white/70 text-sm mt-1">
                  Average Charge Time
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right - Bangladesh map with charging dots */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative flex items-center justify-center"
          >
            <svg
              viewBox="120 20 220 350"
              className="w-full max-w-md h-auto"
              fill="none"
            >
              {/* Map outline */}
              <path
                d={bangladeshPath}
                fill="white"
                fillOpacity="0.1"
                stroke="white"
                strokeWidth="2"
                strokeOpacity="0.4"
              />

              {/* Charging station dots */}
              {chargingStations.map((station, i) => {
                const r = station.size === "lg" ? 6 : station.size === "md" ? 4 : 3;
                return (
                  <g key={i}>
                    {/* Pulse ring */}
                    <circle
                      className="station-dot"
                      cx={station.x}
                      cy={station.y}
                      r={r * 2.5}
                      fill="white"
                      fillOpacity="0.2"
                    />
                    {/* Core dot */}
                    <circle
                      cx={station.x}
                      cy={station.y}
                      r={r}
                      fill="white"
                    />
                    {/* Label for large stations */}
                    {station.size === "lg" && (
                      <text
                        x={station.x + r + 8}
                        y={station.y + 4}
                        fill="white"
                        fontSize="10"
                        fontFamily="Inter, sans-serif"
                        fontWeight="600"
                        fillOpacity="0.8"
                      >
                        {station.name}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Connection lines between major stations */}
              <line
                x1="230"
                y1="140"
                x2="260"
                y2="185"
                stroke="white"
                strokeWidth="1"
                strokeOpacity="0.2"
                strokeDasharray="4 4"
              />
              <line
                x1="230"
                y1="140"
                x2="195"
                y2="110"
                stroke="white"
                strokeWidth="1"
                strokeOpacity="0.2"
                strokeDasharray="4 4"
              />
              <line
                x1="230"
                y1="140"
                x2="240"
                y2="100"
                stroke="white"
                strokeWidth="1"
                strokeOpacity="0.2"
                strokeDasharray="4 4"
              />
              <line
                x1="230"
                y1="140"
                x2="210"
                y2="180"
                stroke="white"
                strokeWidth="1"
                strokeOpacity="0.2"
                strokeDasharray="4 4"
              />
            </svg>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
