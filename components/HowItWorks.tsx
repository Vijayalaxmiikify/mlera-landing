import ScrollReveal from "./ScrollReveal";

const steps = [
  { num: "01", title: "Pick Your Path", desc: "Choose a structured learning track based on your goal — whether it's understanding ML fundamentals or diving into deep learning." },
  { num: "02", title: "Learn by Concept", desc: "Work through bite-sized concept modules with intuition-first explanations, visual aids, and the built-in lexicon at your fingertips." },
  { num: "03", title: "Verify & Advance", desc: "Test your understanding with targeted assessments. Only move forward when you've genuinely mastered the concept." },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative z-10 bg-[#0E1318] border-t border-b border-[#1A2230] px-6 md:px-[5%] py-24">
      <div className="max-w-[1100px] mx-auto">
        <ScrollReveal>
          <p className="font-mono-jet text-xs text-[#00E5FF] tracking-widest uppercase mb-4">// How It Works</p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
            From confused to confident<br />in three steps.
          </h2>
        </ScrollReveal>
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-10 mt-16">
          <div className="hidden md:block absolute top-7 left-[16%] right-[16%] h-px bg-gradient-to-r from-[#00E5FF] to-[#7B61FF] opacity-30" />
          {steps.map((step, i) => (
            <ScrollReveal key={step.num} delay={i * 0.1}>
              <div className="flex flex-col items-center text-center">
                <div className="relative z-10 w-14 h-14 rounded-full bg-[#0D1520] border-2 border-[#00E5FF] flex items-center justify-center font-mono-jet text-lg font-bold text-[#00E5FF] mb-6 shadow-[0_0_20px_rgba(0,229,255,0.2)]">
                  {step.num}
                </div>
                <h3 className="text-lg font-bold mb-3">{step.title}</h3>
                <p className="text-[#6B7A8D] text-sm leading-relaxed">{step.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}