import Link from "next/link";
import ScrollReveal from "./ScrollReveal";

export default function CTA() {
  return (
    <section id="cta" className="relative z-10 px-6 md:px-[5%] py-32 text-center overflow-hidden">
      <div className="absolute w-[700px] h-[700px] rounded-full bg-[radial-gradient(circle,rgba(123,97,255,0.1)_0%,transparent_70%)] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <ScrollReveal>
        <p className="font-mono-jet text-xs text-[#00E5FF] tracking-widest uppercase mb-4">// Join MLera</p>
        <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-5">
          Ready to finally<br />
          <span className="gradient-text">understand ML?</span>
        </h2>
        <p className="text-[#6B7A8D] text-base md:text-lg max-w-[480px] mx-auto mb-10 leading-relaxed">
          Join early learners getting structured, concept-first Machine Learning education — built at IIIT Dharwad Research Park.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="#" className="bg-[#00E5FF] text-black px-10 py-3.5 rounded-lg font-bold text-base hover:-translate-y-0.5 transition-all duration-200 shadow-[0_0_30px_rgba(0,229,255,0.25)]">
            Get Early Access →
          </Link>
          <Link href="#features" className="border border-[#1A2230] text-white px-10 py-3.5 rounded-lg font-semibold text-base hover:border-[#00E5FF] hover:bg-[rgba(0,229,255,0.05)] transition-all duration-200">
            Explore Features
          </Link>
        </div>
      </ScrollReveal>
    </section>
  );
}