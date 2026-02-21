"use client";
import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

const features = [
  { icon: "🗺️", title: "Structured Learning Paths", desc: "Curated sequences that take you from zero to proficient. Every step connects to the next with clear prerequisites and goals." },
  { icon: "📖", title: "Interactive ML Lexicon", desc: "A living dictionary of ML terms. Hover any concept to get instant definitions, examples, and links to related topics." },
  { icon: "🧠", title: "Concept Clarity Engine", desc: "We prioritize understanding over content volume. Each module ensures you grasp the why before moving forward." },
  { icon: "🎯", title: "Guided Learning Experience", desc: "No more decision fatigue. MLera guides your next step based on your current understanding and learning goals." },
  { icon: "📊", title: "Progress Tracking", desc: "Visual dashboards that show concept mastery, not just completion percentage. Know what you know." },
  { icon: "⚡", title: "Beginner to Advanced", desc: "Whether you're completely new or brushing up, MLera adapts to your level without dumbing things down." },
];

export default function Features() {
  return (
    <section id="features" className="relative z-10 px-6 md:px-[5%] py-24">
      <div className="max-w-[1100px] mx-auto">
        <ScrollReveal>
          <p className="font-mono-jet text-xs text-[#00E5FF] tracking-widest uppercase mb-4">// Core Features</p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
            Everything you need.<br />Nothing you don&apos;t.
          </h2>
        </ScrollReveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
          {features.map((f, i) => (
            <ScrollReveal key={f.title} delay={i * 0.07}>
              <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}
                className="group relative bg-[#0D1520] border border-[#1A2230] rounded-2xl p-7 h-full overflow-hidden hover:border-[rgba(0,229,255,0.3)] transition-colors duration-300">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,229,255,0.05),transparent_60%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                <div className="w-11 h-11 rounded-xl bg-[rgba(0,229,255,0.1)] border border-[rgba(0,229,255,0.2)] flex items-center justify-center text-xl mb-5">{f.icon}</div>
                <h3 className="text-base font-bold mb-2">{f.title}</h3>
                <p className="text-[#6B7A8D] text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}