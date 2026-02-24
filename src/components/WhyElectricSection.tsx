"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Leaf, Wifi, BatteryCharging, TrendingDown } from "lucide-react";

const features = [
  { icon: Leaf, title: "Zero Emissions", desc: "100% clean energy driving" },
  { icon: Wifi, title: "Smart Connectivity", desc: "Always connected, always smart" },
  { icon: BatteryCharging, title: "Fast Charging Network", desc: "Power up in minutes" },
  { icon: TrendingDown, title: "Lower Running Costs", desc: "Save more every mile" },
];

export default function WhyElectricSection() {
  return (
    <section id="why-electric" className="py-24 md:py-32 bg-light-gray overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left text */}
          <div>
            <motion.h2
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl lg:text-6xl font-black text-charcoal leading-tight"
            >
              Clean Power.
              <br />
              <span className="gradient-text">Intelligent</span>
              <br />
              Performance.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-gray-600 text-lg max-w-md"
            >
              Experience the future of mobility with zero compromises. MEV
              delivers premium performance while protecting what matters most.
            </motion.p>

            {/* Feature cards */}
            <div className="mt-10 grid sm:grid-cols-2 gap-4">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="glass bg-white/60 backdrop-blur-lg border border-white/80 rounded-2xl p-5 hover:shadow-xl hover:-translate-y-1 transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-brand to-orange-light flex items-center justify-center mb-3">
                    <feature.icon className="text-white" size={20} />
                  </div>
                  <h3 className="font-bold text-charcoal">{feature.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right - Car image placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden bg-gradient-to-br from-orange-brand/20 to-orange-light/10 flex items-center justify-center p-2">
              <Image
                src="/images/car-rear-white.png"
                alt="MEV Surge SUV rear view"
                width={800}
                height={1000}
                className="w-full h-auto object-contain scale-110 drop-shadow-[0_10px_40px_rgba(255,107,44,0.2)]"
              />
              {/* Orange accent overlay */}
              <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-orange-brand/30 to-transparent" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
