"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FileSpreadsheet, CheckCircle, Phone, X } from "lucide-react";

export default function StoryFlow() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Scene 1: The Chaos (0 - 0.4)
  const chaosOpacity = useTransform(scrollYProgress, [0, 0.3, 0.4], [1, 1, 0]);
  const chaosScale = useTransform(scrollYProgress, [0, 0.3, 0.4], [1, 1, 0.8]);
  
  // Scene 2: The Solution (0.4 - 0.7)
  const solutionOpacity = useTransform(scrollYProgress, [0.3, 0.4, 0.7, 0.8], [0, 1, 1, 0]);
  const solutionScale = useTransform(scrollYProgress, [0.3, 0.4, 0.7, 0.8], [0.8, 1, 1, 0.8]);

  // Scene 3: The Result (0.7 - 1.0)
  const resultOpacity = useTransform(scrollYProgress, [0.7, 0.8, 1], [0, 1, 1]);
  const resultScale = useTransform(scrollYProgress, [0.7, 0.8, 1], [0.8, 1, 1]);

  return (
    <section ref={containerRef} className="relative h-[400vh] bg-slate-950">
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        <div className="container mx-auto px-6 relative h-full flex items-center">
          
          {/* SCENE 1: THE CHAOS */}
          <motion.div 
            style={{ opacity: chaosOpacity, scale: chaosScale }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <div className="grid lg:grid-cols-2 gap-12 items-center w-full max-w-6xl">
              <div className="text-left">
                <h2 className="text-5xl md:text-7xl font-bold font-outfit text-white mb-6">
                  Your team is <br />
                  <span className="text-red-500">drowning in noise</span>.
                </h2>
                <p className="text-xl text-slate-400 max-w-md leading-relaxed">
                  Manual dialing. Endless voicemails. Messy spreadsheets. It's a waste of human potential.
                </p>
              </div>
              <div className="relative">
                <div className="bg-white/5 border border-white/10 rounded-xl p-6 rotate-2 backdrop-blur-sm">
                  <div className="flex items-center gap-2 mb-4 text-slate-400">
                    <FileSpreadsheet className="w-5 h-5" />
                    <span className="font-mono text-sm">leads_export_final_v2.csv</span>
                  </div>
                  <div className="space-y-3 opacity-50">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-24 h-3 bg-slate-700 rounded"></div>
                        <div className="w-32 h-3 bg-slate-700 rounded"></div>
                        <div className="w-16 h-5 bg-red-500/20 text-red-400 text-xs flex items-center justify-center rounded">No Answer</div>
                      </div>
                    ))}
                  </div>
                  <div className="absolute -top-10 -right-10 bg-red-500 text-white px-4 py-2 rounded-lg font-bold rotate-12 shadow-lg">
                    0% Conversion
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* SCENE 2: THE SOLUTION */}
          <motion.div 
            style={{ opacity: solutionOpacity, scale: solutionScale }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <div className="grid lg:grid-cols-2 gap-12 items-center w-full max-w-6xl">
              <div className="text-left order-2 lg:order-1">
                <div className="relative bg-slate-900 border border-blue-500/30 rounded-2xl p-6 shadow-2xl shadow-blue-900/20">
                  <div className="absolute -top-3 -left-3 w-6 h-6 bg-blue-500 rounded-full animate-pulse"></div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-white/5 pb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                          <Phone className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-white font-medium">AI Agent Active</div>
                          <div className="text-xs text-blue-400">Calling 500 leads...</div>
                        </div>
                      </div>
                      <div className="text-2xl font-mono text-white">04:12</div>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-white/5 p-3 rounded-lg text-sm text-slate-300">
                        "Hi, I'm calling about the property inquiry..."
                      </div>
                      <div className="bg-blue-500/10 p-3 rounded-lg text-sm text-blue-200 ml-8">
                        "Yes, I'm looking for a 3-bedroom apartment."
                      </div>
                      <div className="bg-white/5 p-3 rounded-lg text-sm text-slate-300">
                        "Great! We have a new launch. Shall I schedule a visit?"
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-left order-1 lg:order-2">
                <h2 className="text-5xl md:text-7xl font-bold font-outfit text-white mb-6">
                  AI takes the <br />
                  <span className="text-blue-500">lead</span>.
                </h2>
                <p className="text-xl text-slate-400 max-w-md leading-relaxed">
                  Our voice agent dials, qualifies, and handles objections instantly. It's like cloning your best sales rep 100 times.
                </p>
              </div>
            </div>
          </motion.div>

          {/* SCENE 3: THE RESULT */}
          <motion.div 
            style={{ opacity: resultOpacity, scale: resultScale }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <div className="text-center w-full max-w-4xl">
              <h2 className="text-5xl md:text-7xl font-bold font-outfit text-white mb-12">
                You just <span className="text-green-400">close</span>.
              </h2>
              
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { name: "David Kim", status: "Ready to Buy", time: "2m ago" },
                  { name: "Sarah Jenkins", status: "Site Visit", time: "5m ago" },
                  { name: "Robert Fox", status: "Negotiation", time: "12m ago" },
                ].map((lead, i) => (
                  <div key={i} className="bg-slate-900 border border-green-500/30 p-6 rounded-xl text-left hover:bg-slate-800 transition-colors">
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                        <CheckCircle className="w-5 h-5" />
                      </div>
                      <span className="text-xs text-slate-500">{lead.time}</span>
                    </div>
                    <div className="font-bold text-white text-lg mb-1">{lead.name}</div>
                    <div className="text-green-400 text-sm font-medium">{lead.status}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
