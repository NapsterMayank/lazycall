"use client";

import { motion } from "framer-motion";
import { X, FileSpreadsheet, StickyNote } from "lucide-react";

export default function ProblemSection() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left Content */}
          <div className="flex-1">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-4xl md:text-5xl font-bold font-outfit text-slate-900 mb-6"
            >
              Your calling team is <span className="text-red-500">drowning in noise</span>.
            </motion.h2>
            
            <div className="space-y-6">
              {[
                "Reps manually call every number in a sheet",
                "Most people do not pick up or are not serious",
                "Managers do not know who was actually contacted",
                "It is expensive to scale and hard to measure quality"
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center mt-1 shrink-0">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <p className="text-lg text-slate-600">{item}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Visual - The "Before" Mess */}
          <div className="flex-1 w-full relative">
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative z-10 bg-slate-50 rounded-2xl border border-slate-200 p-6 shadow-lg rotate-2 hover:rotate-0 transition-transform duration-500"
            >
              <div className="absolute -top-4 -left-4 bg-yellow-100 text-yellow-800 px-4 py-1 rounded-full text-sm font-bold shadow-sm rotate-[-6deg]">
                The Old Way
              </div>
              
              <div className="space-y-4 opacity-70">
                <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
                  <FileSpreadsheet className="w-5 h-5 text-green-600" />
                  <span className="font-mono text-sm text-slate-500">leads_export_final_v2.csv</span>
                </div>
                
                <div className="space-y-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="flex items-center gap-3 text-sm">
                      <div className="w-4 h-4 border border-slate-300 rounded"></div>
                      <div className="w-24 h-3 bg-slate-200 rounded"></div>
                      <div className="w-32 h-3 bg-slate-200 rounded"></div>
                      <div className="w-16 h-5 bg-red-100 text-red-600 text-xs flex items-center justify-center rounded">No Answer</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sticky Notes */}
              <motion.div 
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, type: "spring" }}
                className="absolute -right-6 top-20 bg-yellow-200 p-4 w-40 shadow-md rotate-3 rounded-sm font-handwriting text-slate-800 text-sm"
              >
                <StickyNote className="w-4 h-4 mb-2 opacity-50" />
                Call John back at 5pm?? Or was it 6?
              </motion.div>

              <motion.div 
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7, type: "spring" }}
                className="absolute -left-8 bottom-10 bg-blue-200 p-4 w-40 shadow-md -rotate-2 rounded-sm font-handwriting text-slate-800 text-sm"
              >
                Need to hire 3 more reps for weekend shift...
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
