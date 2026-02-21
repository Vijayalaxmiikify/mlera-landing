export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-[#1A2230] px-6 md:px-[5%] py-6 flex flex-wrap items-center justify-between gap-4">
      <div className="text-xl font-extrabold tracking-tight">
        ML<span className="text-[#00E5FF]">era</span>
      </div>
      <p className="text-[#6B7A8D] text-xs">© 2025 MLera. Built under IIIT Dharwad Research Park.</p>
      <span className="font-mono-jet text-xs text-[#6B7A8D] border border-[#1A2230] px-3 py-1 rounded-full">
        v1.0 — Early Access
      </span>
    </footer>
  );
}