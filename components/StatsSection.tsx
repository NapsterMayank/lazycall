"use client";

import { motion } from "framer-motion";

export default function StatsSection() {
  const stats = [
    { value: "60%", label: "Fewer wasted calls", sub: "Filter out bad leads instantly" },
    { value: "3x", label: "More time per lead", sub: "For your human sales team" },
    { value: "24/7", label: "Always calling", sub: "No burnout, no sick days" },
    { value: "10k+", label: "Calls per day", sub: "Scale up or down instantly" },
  ];

  return (
    <section className="py-20 bg-slate-900 text-white border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold font-outfit mb-4"
          >
            Stop paying for every ring. <br />
            <span className="text-blue-400">Pay for real interest.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="text-center"
            >
              <div className="text-5xl md:text-6xl font-bold font-outfit text-white mb-2">{stat.value}</div>
              <div className="text-lg font-medium text-blue-400 mb-1">{stat.label}</div>
              <div className="text-sm text-slate-500">{stat.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
