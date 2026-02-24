"use client";

import { motion } from "framer-motion";
import { Smartphone, Activity, Navigation } from "lucide-react";

const techFeatures = [
  {
    icon: Smartphone,
    title: "Mobile App Integration",
    desc: "Control your vehicle from anywhere. Lock, unlock, pre-condition climate, and monitor your MEV from your phone.",
  },
  {
    icon: Activity,
    title: "Real-Time Battery Tracking",
    desc: "Monitor charge level, range estimates, and battery health in real time with intelligent predictions.",
  },
  {
    icon: Navigation,
    title: "Smart Navigation",
    desc: "AI-powered route planning that factors in charging stops, traffic, and your driving patterns.",
  },
];

export default function SmartTechnology() {
  return (
    <section
      id="technology"
      className="py-24 md:py-32 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-orange-brand font-semibold tracking-widest uppercase text-sm mb-4">
            Intelligence Built In
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-charcoal">
            Smart Technology
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {techFeatures.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group relative"
            >
              <div className="relative p-8 rounded-3xl bg-light-gray/50 border border-gray-100 hover:bg-white hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-500 h-full">
                {/* Glass effect overlay */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/80 to-transparent backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-brand to-orange-light flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <feature.icon className="text-white" size={24} />
                  </div>

                  <h3 className="text-xl font-bold text-charcoal mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-500 leading-relaxed">
                    {feature.desc}
                  </p>

                  {/* Futuristic UI mockup card */}
                  <div className="mt-6 p-4 rounded-2xl bg-charcoal/5 border border-gray-200/50">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-2 h-2 rounded-full bg-green-400" />
                      <span className="text-xs text-gray-400 font-medium">
                        Live
                      </span>
                    </div>
                    <div className="space-y-2">
                      <div className="h-2 bg-gradient-to-r from-orange-brand/20 to-orange-light/20 rounded-full w-3/4" />
                      <div className="h-2 bg-gray-200 rounded-full w-1/2" />
                      <div className="h-2 bg-gray-100 rounded-full w-2/3" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
