"use client";

import { motion } from "framer-motion";
import { Upload, PhoneCall, UserCheck } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      icon: Upload,
      title: "Upload your leads",
      description: "Connect your CRM or upload a CSV. We integrate with all major real estate platforms instantly.",
      color: "bg-blue-100 text-blue-600"
    },
    {
      icon: PhoneCall,
      title: "AI calls and talks",
      description: "Our voice agent dials, speaks naturally, handles objections, and collects intent just like a human.",
      color: "bg-purple-100 text-purple-600"
    },
    {
      icon: UserCheck,
      title: "You get qualified leads",
      description: "Receive only serious buyers and sellers with call summaries and suggested next actions.",
      color: "bg-green-100 text-green-600"
    }
  ];

  return (
    <section id="how-it-works" className="py-32 relative overflow-hidden pointer-events-auto">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold font-outfit text-white mb-6"
          >
            How it works
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-xl text-slate-400"
          >
            Three simple steps to automate your entire calling workflow.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connector Line */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent -z-10 transform -translate-y-1/2"></div>

          {steps.map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.2, duration: 0.5 }}
              className="text-center relative group"
            >
              <div className={`w-20 h-20 rounded-full bg-white/5 backdrop-blur-md flex items-center justify-center mb-6 text-3xl mx-auto shadow-2xl border border-white/10 group-hover:scale-110 group-hover:bg-white/10 transition-all duration-500`}>
                <step.icon className="w-8 h-8 text-orange-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">{step.title}</h3>
              <p className="text-slate-300 leading-relaxed font-medium drop-shadow-md">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
