"use client";

import Navbar from "@/components/Navbar";
import Scene from "@/components/Scene";
import WaitlistCTA from "@/components/WaitlistCTA";
import Footer from "@/components/Footer";
import HowItWorks from "@/components/HowItWorks";
import RealEstateSlice from "@/components/RealEstateSlice";
import FAQ from "@/components/FAQ";

export default function Home() {
  return (
    <main className="bg-black text-white selection:bg-blue-500/30">
      <Navbar />
      
      {/* 3D Background */}
      <Scene />

      {/* Scrollable Content */}
      <div className="relative z-10">
        
        {/* Section 1: Chaos (0 - 100vh) */}
        <section className="h-screen flex flex-col items-center justify-center pointer-events-none">
          {/* Top Label */}
          <div className="absolute top-[20%] text-center">
            <h2 className="text-red-500 font-mono text-sm tracking-[0.2em] mb-2">THE PROBLEM</h2>
            <h1 className="text-4xl md:text-6xl font-bold font-outfit tracking-tighter">
              Messy & Time Consuming.
            </h1>
          </div>

          {/* Left/Right Labels */}
          <div className="w-full max-w-6xl flex justify-between px-10 mt-20">
            <div className="text-left">
              <h3 className="text-2xl font-bold text-slate-300">Your Team</h3>
              <p className="text-slate-500 text-sm">Overwhelmed & Manual</p>
            </div>
            <div className="text-right">
              <h3 className="text-2xl font-bold text-slate-300">Buyers & Sellers</h3>
              <p className="text-slate-500 text-sm">Waiting for a response</p>
            </div>
          </div>
        </section>

        {/* Section 2: Transition (100vh - 200vh) */}
        <section className="h-screen flex items-center justify-center pointer-events-none">
          <div className="text-center max-w-4xl px-6">
            <h2 className="text-blue-500 font-mono text-sm tracking-[0.2em] mb-4">THE SOLUTION</h2>
            <h2 className="text-5xl md:text-8xl font-bold font-outfit mb-6 tracking-tighter">
              You don't need a team anymore.
            </h2>
          </div>
        </section>

        {/* Section 3: Capability (200vh - 300vh) */}
        <section className="h-screen flex items-center justify-center pointer-events-none">
          <div className="text-center max-w-4xl px-6">
            <h2 className="text-blue-400 font-mono text-sm tracking-[0.2em] mb-4">CAPABILITY</h2>
            <h2 className="text-5xl md:text-7xl font-bold font-outfit mb-6 tracking-tighter">
              It listens. It understands.
            </h2>
            <p className="text-xl text-slate-400">Human-like conversation, powered by advanced AI.</p>
          </div>
        </section>

        {/* Section 4: Intelligence (300vh - 400vh) */}
        <section className="h-screen flex items-center justify-center pointer-events-none">
          <div className="text-center max-w-4xl px-6">
            <h2 className="text-purple-400 font-mono text-sm tracking-[0.2em] mb-4">INTELLIGENCE</h2>
            <h2 className="text-5xl md:text-7xl font-bold font-outfit mb-6 tracking-tighter">
              Context Aware.
            </h2>
            <p className="text-xl text-slate-400">Remembers details. Adapts to every conversation.</p>
          </div>
        </section>

        {/* Section 5: Integration (400vh - 500vh) */}
        <section className="h-screen flex items-center justify-center pointer-events-none">
          <div className="text-center max-w-4xl px-6">
            <h2 className="text-cyan-400 font-mono text-sm tracking-[0.2em] mb-4">INTEGRATION</h2>
            <h2 className="text-5xl md:text-7xl font-bold font-outfit mb-6 tracking-tighter">
              Syncs with your CRM.
            </h2>
            <p className="text-xl text-slate-400">Seamless data flow. No manual entry.</p>
          </div>
        </section>

        {/* Section 6: Scale (500vh - 600vh) */}
        <section className="h-screen flex items-center justify-center pointer-events-none">
          <div className="text-center max-w-4xl px-6">
            <h2 className="text-blue-400 font-mono text-sm tracking-[0.2em] mb-4">SCALE</h2>
            <h2 className="text-5xl md:text-7xl font-bold font-outfit mb-6 tracking-tighter">
              1 call or 10,000.
            </h2>
            <p className="text-xl text-slate-400">Zero wait times. Infinite capacity.</p>
          </div>
        </section>

        {/* Section 7: Global (600vh - 700vh) */}
        <section className="h-screen flex items-center justify-center pointer-events-none">
          <div className="text-center max-w-4xl px-6">
            <h2 className="text-green-400 font-mono text-sm tracking-[0.2em] mb-4">GLOBAL</h2>
            <h2 className="text-5xl md:text-7xl font-bold font-outfit mb-6 tracking-tighter">
              Anywhere, Anytime.
            </h2>
            <p className="text-xl text-slate-400">24/7 coverage across all time zones.</p>
          </div>
        </section>

        {/* Section 8: Analytics (700vh - 800vh) */}
        <section className="h-screen flex items-center justify-center pointer-events-none">
          <div className="text-center max-w-4xl px-6">
            <h2 className="text-orange-400 font-mono text-sm tracking-[0.2em] mb-4">ANALYTICS</h2>
            <h2 className="text-5xl md:text-7xl font-bold font-outfit mb-6 tracking-tighter">
              Actionable Insights.
            </h2>
            <p className="text-xl text-slate-400">Track performance. Optimize results.</p>
          </div>
        </section>

        {/* Section 9: Results (800vh - 900vh) */}
        <section className="h-screen flex items-center justify-center pointer-events-none">
          <div className="text-center max-w-4xl px-6">
            <h2 className="text-yellow-500 font-mono text-sm tracking-[0.2em] mb-4">RESULTS</h2>
            <h2 className="text-5xl md:text-7xl font-bold font-outfit mb-6 tracking-tighter text-yellow-500">
              Qualified Leads.
            </h2>
            <p className="text-xl text-slate-400">Booked meetings dropping into your calendar.</p>
          </div>
        </section>

        {/* Section 10: How It Works (900vh - 1000vh) */}
        <div className="min-h-screen flex items-center justify-center pointer-events-auto">
          <HowItWorks />
        </div>

        {/* Section 11: Features (1000vh - 1100vh) */}
        <div className="min-h-screen flex items-center justify-center pointer-events-auto">
          <RealEstateSlice />
        </div>

        {/* Section 12: FAQ (1100vh - 1200vh) */}
        <div className="min-h-screen flex items-center justify-center pointer-events-auto">
          <FAQ />
        </div>

        {/* Footer Area */}
        <div className="pointer-events-auto relative z-20">
          <WaitlistCTA />
          <Footer />
        </div>

      </div>
    </main>
  );
}
