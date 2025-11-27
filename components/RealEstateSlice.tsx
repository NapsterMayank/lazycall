"use client";

import { motion } from "framer-motion";
import { Building2, Home, Users } from "lucide-react";

export default function RealEstateSlice() {
  const useCases = [
    {
      icon: Building2,
      title: "New Project Launches",
      description: "Blast through thousands of inquiries to find the 50 people ready to book a site visit this weekend.",
      outcome: "Fill your launch events automatically."
    },
    {
      icon: Home,
      title: "Resale Properties",
      description: "Re-engage cold leads from 6 months ago to see if they are still looking to buy or sell.",
      outcome: "Revive dead leads into active deals."
    },
    {
      icon: Users,
      title: "Brokerage Teams",
      description: "Qualify inbound leads from portals instantly so your top agents don't waste time on window shoppers.",
      outcome: "3x more closings per agent."
    }
  ];

  return (
    <section id="features" className="py-32 pointer-events-auto">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-start gap-16">
          
          <div className="lg:w-1/3 sticky top-32">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-blue-400 font-semibold tracking-wide uppercase text-sm">Industry Focus</span>
              <h2 className="text-4xl md:text-5xl font-bold font-outfit text-white mt-2 mb-6">
                Built first for <br />real estate teams.
              </h2>
              <p className="text-lg text-slate-400 leading-relaxed mb-8">
                We understand the nuances of property sales. Our AI is trained on millions of real estate conversations to handle objections, schedule visits, and qualify budget intent perfectly.
              </p>
              <button className="text-blue-400 font-medium hover:text-blue-300 inline-flex items-center gap-2 transition-colors group">
                View all use cases <span aria-hidden="true" className="group-hover:translate-x-1 transition-transform">&rarr;</span>
              </button>
            </motion.div>
          </div>

          <div className="lg:w-2/3 grid gap-6">
            {useCases.map((useCase, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i, duration: 0.5 }}
                className="group py-6 border-b border-white/10 hover:border-white/30 transition-all duration-300"
              >
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center shrink-0 text-cyan-300 group-hover:scale-110 transition-transform">
                    <useCase.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">{useCase.title}</h3>
                    <p className="text-slate-200 mb-3 font-medium drop-shadow-sm">{useCase.description}</p>
                    <div className="text-sm font-bold text-cyan-300 inline-block uppercase tracking-wider">
                      {useCase.outcome}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
