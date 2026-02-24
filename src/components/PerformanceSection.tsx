"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Zap, Gauge, CircleDot } from "lucide-react";

function AnimatedNumber({
  target,
  suffix = "",
  duration = 2000,
  inView,
}: {
  target: number;
  suffix?: string;
  duration?: number;
  inView: boolean;
}) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setCurrent(target);
      return;
    }

    let start = 0;
    const startTime = performance.now();
    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      start = Math.floor(eased * target);
      setCurrent(start);
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [target, duration, inView]);

  return (
    <span>
      {current}
      {suffix}
    </span>
  );
}

const stats = [
  {
    icon: Zap,
    value: 15,
    suffix: " min",
    label: "Recharge up to 100 miles",
  },
  {
    icon: Gauge,
    value: 341,
    suffix: " mi",
    label: "EPA Estimated Range",
  },
  {
    icon: CircleDot,
    value: 0,
    suffix: "",
    customDisplay: "AWD",
    label: "Dual Motor Powered",
  },
];

export default function PerformanceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="performance"
      ref={ref}
      className="py-24 md:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center text-3xl md:text-4xl font-bold text-charcoal mb-16"
        >
          Performance That Moves You
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="flex flex-col items-center text-center p-8 rounded-3xl hover:bg-light-gray transition-colors group"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-brand to-orange-light flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <stat.icon className="text-white" size={28} />
              </div>
              <div className="text-5xl md:text-6xl font-black text-charcoal mb-3">
                {stat.customDisplay ? (
                  <span>{stat.customDisplay}</span>
                ) : (
                  <AnimatedNumber
                    target={stat.value}
                    suffix={stat.suffix}
                    inView={isInView}
                  />
                )}
              </div>
              <p className="text-gray-500 text-lg">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
