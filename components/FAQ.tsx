"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { clsx } from "clsx";

export default function FAQ() {
  const faqs = [
    {
      q: "Is this replacing my team?",
      a: "It replaces the manual grunt work. Your team can focus on closing deals with qualified leads instead of dialing hundreds of numbers to get one answer."
    },
    {
      q: "How natural does the AI voice sound?",
      a: "Extremely natural. We use the latest voice synthesis models that include pauses, filler words (ums, ahs), and natural intonation. Most people don't realize it's AI."
    },
    {
      q: "Can I control the script?",
      a: "Yes. You provide the goal and key talking points. We help you structure the conversation flow to handle objections and qualify leads effectively."
    },
    {
      q: "What markets and languages are supported?",
      a: "Currently we support English (US, UK, Australian accents). We are rolling out Spanish and French support in Q4."
    },
    {
      q: "How do you integrate with my CRM?",
      a: "We integrate natively with HubSpot, Salesforce, and Pipedrive. For others, we offer Zapier integration and a robust API."
    },
    {
      q: "What about compliance and consent?",
      a: "We have built-in compliance checks for DNC (Do Not Call) lists and recording consent. You are responsible for ensuring you have permission to contact your leads."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 pointer-events-auto">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-outfit text-white mb-4">
            Questions we keep hearing
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div 
              key={i}
              className="border-b border-white/10"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between py-6 text-left hover:text-purple-300 transition-colors group"
              >
                <span className="font-bold text-xl text-white group-hover:text-purple-300 transition-colors">{faq.q}</span>
                <ChevronDown className={clsx("w-6 h-6 text-white/50 transition-transform duration-300", openIndex === i ? "rotate-180 text-purple-300" : "")} />
              </button>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="pb-8 text-slate-300 text-lg leading-relaxed font-medium">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
