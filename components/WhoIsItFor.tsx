import ScrollReveal from "./ScrollReveal";

const audience = [
  { emoji: "🎓", title: "CS Students", desc: "Supplement your coursework with structured, exam-ready ML understanding." },
  { emoji: "💻", title: "Self-taught Devs", desc: "Fill the gaps left by random tutorials. Build a solid ML foundation." },
  { emoji: "🔬", title: "Researchers", desc: "Get up to speed on adjacent ML areas quickly and systematically." },
  { emoji: "🚀", title: "Career Switchers", desc: "Transition into ML/AI roles with the clarity and confidence you need." },
];

export default function WhoIsItFor() {
  return (
    <section className="relative z-10 px-6 md:px-[5%] py-24">
      <div className="max-w-[1100px] mx-auto">
        <ScrollReveal>
          <p className="font-mono-jet text-xs text-[#00E5FF] tracking-widest uppercase mb-4">// Who It&apos;s For</p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
            Built for serious learners<br />at every stage.
          </h2>
        </ScrollReveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          {audience.map((a, i) => (
            <ScrollReveal key={a.title} delay={i * 0.08}>
              <div className="bg-[#0D1520] border border-[#1A2230] rounded-xl p-6 text-center hover:border-[rgba(123,97,255,0.4)] transition-colors duration-300 h-full">
                <div className="text-3xl mb-3">{a.emoji}</div>
                <h4 className="text-sm font-bold mb-2">{a.title}</h4>
                <p className="text-[#6B7A8D] text-xs leading-relaxed">{a.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}