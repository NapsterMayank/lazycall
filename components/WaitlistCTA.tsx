"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Loader2, CheckCircle } from "lucide-react";

export default function WaitlistCTA() {
  const [formState, setFormState] = useState({
    email: "",
    company: "",
    role: "Founder"
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log("Waitlist submission:", formState);
    setStatus("success");
  };

  return (
    <section id="waitlist" className="py-32 relative overflow-hidden bg-transparent">
      {/* Background Gradients - Reduced opacity for glass feel */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 to-purple-900/10 -z-10 pointer-events-none"></div>
      
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto bg-white/5 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/10">
          <div className="flex flex-col md:flex-row">
            
            {/* Left Side - Content */}
            <div className="md:w-1/2 p-10 md:p-12 bg-white/5 text-white flex flex-col justify-center relative overflow-hidden border-r border-white/5">
              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold font-outfit mb-4">
                  Be early. <br />
                  Your future calling team is software.
                </h2>
                <p className="text-slate-400 mb-8 leading-relaxed">
                  Join the waitlist to get early access. We are onboarding a small number of real estate teams to start.
                </p>
                <div className="flex items-center gap-3 text-sm text-slate-400">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="w-8 h-8 rounded-full bg-slate-700 border-2 border-slate-900"></div>
                    ))}
                  </div>
                  <span>Joined by 400+ founders</span>
                </div>
              </div>
              
              {/* Decorative circles */}
              <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl"></div>
              <div className="absolute -top-20 -left-20 w-64 h-64 bg-purple-600/20 rounded-full blur-3xl"></div>
            </div>

            {/* Right Side - Form */}
            <div className="md:w-1/2 p-10 md:p-12 flex flex-col justify-center">
              {status === "success" ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10"
                >
                  <div className="w-16 h-16 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">You are in!</h3>
                  <p className="text-slate-400">We'll reach out to {formState.email} soon.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-1">Work Email</label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={e => setFormState({...formState, email: e.target.value})}
                      className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 outline-none transition-all placeholder:text-slate-500"
                      placeholder="name@company.com"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-slate-300 mb-1">Company Name</label>
                    <input
                      id="company"
                      type="text"
                      required
                      value={formState.company}
                      onChange={e => setFormState({...formState, company: e.target.value})}
                      className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 outline-none transition-all placeholder:text-slate-500"
                      placeholder="Acme Real Estate"
                    />
                  </div>

                  <div>
                    <label htmlFor="role" className="block text-sm font-medium text-slate-300 mb-1">Role</label>
                    <select
                      id="role"
                      value={formState.role}
                      onChange={e => setFormState({...formState, role: e.target.value})}
                      className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 outline-none transition-all"
                    >
                      <option>Founder</option>
                      <option>Sales Head</option>
                      <option>Marketing</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full bg-white text-slate-950 font-bold py-3.5 rounded-lg hover:bg-slate-200 transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {status === "loading" && <Loader2 className="w-4 h-4 animate-spin" />}
                    Join Waitlist
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
