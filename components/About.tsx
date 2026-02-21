import ScrollReveal from "./ScrollReveal";

const problems = [
  "Endless videos with no clear learning path",
  "Concepts explained in isolation, never connected",
  "No way to track real conceptual understanding",
  "Jargon-heavy content that intimidates beginners",
];

const solutions = [
  { title: "Structured Learning Paths", desc: "Every concept has a place. You always know what to learn next and why." },
  { title: "Concept-First Approach", desc: "Understand the idea before the math. Build intuition, then formalism." },
  { title: "Built-in ML Lexicon", desc: "Every term defined, cross-linked, and contextual. No more Googling mid-lesson." },
  { title: "Research-Backed Design", desc: "Developed under IIIT Dharwad Research Park with pedagogical rigor." },
];

export default function About() {
  return (
    <section id="about" className="relative z-10 bg-[#0E1318] border-t border-b border-[#1A2230] px-6 md:px-[5%] py-24">
      <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <ScrollReveal>
          <p className="font-mono-jet text-xs text-[#00E5FF] tracking-widest uppercase mb-4">// The Problem</p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight mb-4">ML learning is broken.</h2>
          <p className="text-[#6B7A8D] text-base leading-relaxed mb-8">
            Learners spend hundreds of hours on YouTube playlists and random tutorials,
            yet still can&apos;t explain what they&apos;ve learned. The content exists — but structure doesn&apos;t.
          </p>
          <ul className="flex flex-col gap-4">
            {problems.map((p) => (
              <li key={p} className="flex items-start gap-3 text-[#6B7A8D] text-sm leading-relaxed">
                <span className="text-[#FF5F57] mt-0.5 flex-shrink-0 font-bold">✗</span>{p}
              </li>
            ))}
          </ul>
        </ScrollReveal>
        <ScrollReveal delay={0.15}>
          <div className="relative bg-[#0D1520] border border-[#1A2230] rounded-2xl p-8 card-accent-top overflow-hidden">
            <p className="font-mono-jet text-xs text-[#00E5FF] tracking-widest uppercase mb-3">// MLera&apos;s Answer</p>
            <h3 className="text-xl font-bold mb-6">A platform built around <span className="text-[#00E5FF]">clarity</span></h3>
            <div className="flex flex-col gap-5">
              {solutions.map((s) => (
                <div key={s.title} className="flex items-start gap-3">
                  <span className="text-[#00E5FF] flex-shrink-0 mt-0.5">✦</span>
                  <div>
                    <h4 className="text-sm font-semibold mb-1">{s.title}</h4>
                    <p className="text-[#6B7A8D] text-xs leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}