"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-[92vh] flex flex-col items-center justify-center text-center px-6 md:px-[5%] pt-24 pb-16 overflow-hidden">
      <div className="absolute w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(0,229,255,0.08)_0%,transparent_70%)] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
        className="inline-flex items-center gap-2 bg-[rgba(0,229,255,0.08)] border border-[rgba(0,229,255,0.2)] text-[#00E5FF] text-xs font-mono-jet px-4 py-1.5 rounded-full mb-8 tracking-widest uppercase">
        <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] animate-pulse-dot" />
        Built at IIIT Dharwad Research Park
      </motion.div>
      <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
        className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.05] mb-6">
        Stop Watching ML.<br />
        <span className="gradient-text">Start Understanding It.</span>
      </motion.h1>
      <motion.p initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
        className="text-[#6B7A8D] text-lg md:text-xl max-w-[580px] leading-relaxed mb-10">
        MLera is a structured learning platform that replaces passive video consumption
        with guided concept-first paths — so you actually{" "}
        <em className="text-white not-italic font-semibold">get</em> Machine Learning, not just watch it.
      </motion.p>
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
        className="flex flex-wrap gap-4 justify-center">
        <Link href="#cta" className="bg-[#00E5FF] text-black px-8 py-3 rounded-lg font-bold text-base hover:-translate-y-0.5 transition-all duration-200 shadow-[0_0_30px_rgba(0,229,255,0.25)]">
          Get Early Access →
        </Link>
        <Link href="#how-it-works" className="border border-[#1A2230] text-white px-8 py-3 rounded-lg font-semibold text-base hover:border-[#00E5FF] hover:bg-[rgba(0,229,255,0.05)] transition-all duration-200">
          See How It Works
        </Link>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
        className="mt-14 w-full max-w-[680px] bg-[#0D1520] border border-[#1A2230] rounded-xl overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
        <div className="bg-[#111820] px-4 py-3 flex items-center gap-2 border-b border-[#1A2230]">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28CA41]" />
          <span className="font-mono-jet text-xs text-[#6B7A8D] mx-auto">mlera — learning session</span>
        </div>
        <div className="p-6 font-mono-jet text-sm leading-loose text-left">
          <div><span className="text-[#28CA41]">✓</span> <span className="text-[#6B7A8D]">Module 1 complete:</span> <span className="text-white">Linear Regression</span></div>
          <div><span className="text-[#28CA41]">✓</span> <span className="text-[#6B7A8D]">Concept mastered:</span> <span className="text-[#00E5FF]">Gradient Descent</span></div>
          <div><span className="text-[#7B61FF]">→</span> <span className="text-[#6B7A8D]">Next up:</span> <span className="text-white">Logistic Regression</span></div>
          <div><span className="text-[#6B7A8D]">{"  "}Lexicon lookup:</span> <span className="text-[#00E5FF]">"overfitting"</span> <span className="text-[#6B7A8D]">— saved ✓</span></div>
          <div><span className="text-[#6B7A8D]">{"  "}Progress:</span> <span className="text-[#28CA41]">████████░░</span> <span className="text-white">78% complete</span></div>
        </div>
      </motion.div>
    </section>
  );
}