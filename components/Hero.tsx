"use client";

import { motion } from "framer-motion";
import { ArrowRight, Phone, CheckCircle2, XCircle } from "lucide-react";
import { useState } from "react";
import { clsx } from "clsx";

export default function Hero() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setStatus("error");
      return;
    }
    console.log("Joined waitlist:", email);
    setStatus("success");
    setTimeout(() => setStatus("idle"), 3000);
    setEmail("");
  };

  const scrollToWaitlist = () => {
    document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950 pointer-events-none"></div>
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
      
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-6xl md:text-8xl font-bold font-outfit text-white tracking-tight mb-8 leading-[1.1]">
            Replace your calling team with <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">one AI voice</span>.
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Automate lead qualification, scheduling, and follow-ups with an AI that sounds human and closes deals.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <form onSubmit={handleSubmit} className="flex w-full max-w-md gap-2">
              <input
                type="email"
                placeholder="Enter your work email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-6 py-4 rounded-full bg-white/5 border border-white/10 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all backdrop-blur-sm"
              />
              <button 
                type="submit"
                className="bg-white text-slate-950 px-8 py-4 rounded-full font-bold hover:bg-slate-200 transition-colors whitespace-nowrap"
              >
                Join waitlist
              </button>
            </form>
          </div>

          {status === "success" && (
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-green-400 mb-8 text-sm font-medium"
            >
              Thanks for joining! We'll be in touch.
            </motion.p>
          )}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 text-sm"
          >
            <span>Scroll to explore</span>
            <div className="w-px h-12 bg-gradient-to-b from-slate-500 to-transparent"></div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
