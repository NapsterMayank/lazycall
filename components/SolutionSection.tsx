"use client";

import { motion } from "framer-motion";
import { Check, Calendar, User, ArrowRight } from "lucide-react";

export default function SolutionSection() {
  return (
    <section className="py-24 bg-slate-900 text-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
          
          {/* Right Content (Text) */}
          <div className="flex-1">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-4xl md:text-5xl font-bold font-outfit mb-6 leading-tight"
            >
              Let AI do the calling, <br />
              <span className="text-blue-400">your team closes the deals</span>.
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="text-xl text-slate-400 mb-8"
            >
              Our system flips the workflow. AI handles the grunt work of dialing and qualifying, so your humans only talk to people ready to buy.
            </motion.p>

            <div className="space-y-6">
              {[
                "AI voice automatically calls each lead",
                "Follows a script that branches based on responses",
                "Only serious leads get forwarded to sales team",
                "Instant call summaries and next steps"
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center mt-1 shrink-0">
                    <Check className="w-4 h-4 text-blue-400" />
                  </div>
                  <p className="text-lg text-slate-300">{item}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Left Visual - The "After" Cleanliness */}
          <div className="flex-1 w-full relative">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative z-10 bg-slate-800 rounded-2xl border border-slate-700 p-1 shadow-2xl"
            >
              <div className="bg-slate-900/50 rounded-xl overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-700 flex justify-between items-center">
                  <span className="text-sm font-semibold text-slate-300">Qualified Leads Inbox</span>
                  <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-1 rounded-full">Live Updates</span>
                </div>
                
                <div className="divide-y divide-slate-700/50">
                  {[
                    { name: "David Kim", intent: "Buy", budget: "$850k - $1.2M", action: "Schedule Visit" },
                    { name: "Sarah Jenkins", intent: "Sell", budget: "3 Bed Condo", action: "Send Valuation" },
                    { name: "Robert Fox", intent: "Buy", budget: "$1.5M+", action: "Call Now" },
                  ].map((lead, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + i * 0.15 }}
                      className="p-5 hover:bg-slate-700/30 transition-colors group cursor-pointer"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center">
                            <User className="w-5 h-5 text-slate-400" />
                          </div>
                          <div>
                            <h4 className="font-medium text-white">{lead.name}</h4>
                            <div className="flex items-center gap-2 text-xs text-slate-400">
                              <span className={lead.intent === "Buy" ? "text-blue-400" : "text-amber-400"}>{lead.intent}</span>
                              <span>•</span>
                              <span>{lead.budget}</span>
                            </div>
                          </div>
                        </div>
                        <span className="text-xs text-slate-500">Just now</span>
                      </div>
                      
                      <div className="flex items-center justify-between pl-12">
                        <div className="flex items-center gap-2 text-sm text-green-400 bg-green-400/10 px-3 py-1.5 rounded-lg">
                          <Calendar className="w-4 h-4" />
                          {lead.action}
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-white transition-colors" />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
            
            {/* Glow effect */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-blue-500/10 blur-3xl rounded-full -z-10"></div>
          </div>

        </div>
      </div>
    </section>
  );
}
