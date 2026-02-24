"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

function CountUpText({
  text,
  inView,
}: {
  text: string;
  inView: boolean;
}) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (inView) {
      const timer = setTimeout(() => setShow(true), 300);
      return () => clearTimeout(timer);
    }
  }, [inView]);

  return (
    <span
      className={`transition-all duration-700 ${
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      } inline-block`}
    >
      {text}
    </span>
  );
}

const impactStats = [
  {
    value: "0",
    label: "Emissions",
    desc: "Pure electric, zero tailpipe emissions",
  },
  {
    value: "100%",
    label: "Electric",
    desc: "Fully battery-powered drivetrain",
  },
  {
    value: "Reduced",
    label: "Carbon Footprint",
    desc: "Lower lifecycle environmental impact",
  },
];

export default function SustainabilityImpact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 md:py-32 bg-light-gray">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-orange-brand font-semibold tracking-widest uppercase text-sm mb-4">
            Our Commitment
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-charcoal">
            Sustainability Impact
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {impactStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="text-center p-8"
            >
              <div className="text-6xl md:text-7xl lg:text-8xl font-black gradient-text mb-4">
                <CountUpText text={stat.value} inView={isInView} />
              </div>
              <h3 className="text-2xl font-bold text-charcoal mb-2">
                {stat.label}
              </h3>
              <p className="text-gray-500">{stat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
