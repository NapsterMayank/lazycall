"use client";

import { motion } from "framer-motion";
import { clsx } from "clsx";

export default function BuyerSellerStory() {
  const buyerChat = [
    { role: "ai", text: "Hi! I saw you were looking at 3BHKs in Downtown. Are you still interested?" },
    { role: "user", text: "Yes, but my budget is tight. Under $800k." },
    { role: "ai", text: "Got it. We have a new launch starting at $750k. Shall I schedule a site visit?" },
    { role: "user", text: "That works. Saturday morning?" },
  ];

  const sellerChat = [
    { role: "ai", text: "Hello! We noticed you inquired about selling your property at Green Valley." },
    { role: "user", text: "I'm just checking prices right now." },
    { role: "ai", text: "Understood. Recent sales there are averaging $450/sqft. Would a free valuation report help?" },
    { role: "user", text: "Actually yes, that would be great." },
  ];

  const ChatCard = ({ title, chat, delay }: { title: string, chat: typeof buyerChat, delay: number }) => (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6 }}
      className="bg-slate-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
    >
      <div className="bg-slate-800/50 px-6 py-4 border-b border-white/5 font-semibold text-slate-200 flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
        {title}
      </div>
      <div className="p-6 space-y-4 h-[320px] overflow-y-auto bg-slate-950/30">
        {chat.map((msg, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: delay + 0.3 + (i * 0.5), duration: 0.4 }}
            className={clsx(
              "max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed",
              msg.role === "ai" 
                ? "bg-blue-600 text-white rounded-tl-none mr-auto" 
                : "bg-slate-800 border border-slate-700 text-slate-200 rounded-tr-none ml-auto"
            )}
          >
            {msg.text}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );

  return (
    <section className="py-32 bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold font-outfit text-white mb-4"
          >
            It works for both <span className="text-blue-400">buyers</span> and <span className="text-purple-400">sellers</span>.
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <ChatCard title="Buyer Qualification Flow" chat={buyerChat} delay={0} />
          <ChatCard title="Seller Nurture Flow" chat={sellerChat} delay={0.2} />
        </div>
      </div>
    </section>
  );
}
