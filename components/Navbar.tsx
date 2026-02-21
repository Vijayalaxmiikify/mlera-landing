"use client";
import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-6 md:px-[5%] py-4 border-b border-[#1A2230] backdrop-blur-md bg-[rgba(8,12,16,0.85)]">
      <div className="text-2xl font-extrabold tracking-tight">
        ML<span className="text-[#00E5FF]">era</span>
      </div>
      <ul className="hidden md:flex items-center gap-8 list-none">
        {["About", "Features", "How It Works"].map((item) => (
          <li key={item}>
            <Link href={`#${item.toLowerCase().replace(/ /g, "-")}`}
              className="text-[#6B7A8D] text-sm font-medium hover:text-white transition-colors">
              {item}
            </Link>
          </li>
        ))}
        <li>
          <Link href="#cta" className="bg-[#00E5FF] text-black px-5 py-2 rounded-md text-sm font-bold">
            Get Early Access
          </Link>
        </li>
      </ul>
      <button className="md:hidden flex flex-col gap-1.5 p-1" onClick={() => setOpen(!open)}>
        <span className={`block w-6 h-0.5 bg-white transition-transform duration-300 ${open ? "rotate-45 translate-y-2" : ""}`} />
        <span className={`block w-6 h-0.5 bg-white transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
        <span className={`block w-6 h-0.5 bg-white transition-transform duration-300 ${open ? "-rotate-45 -translate-y-2" : ""}`} />
      </button>
      {open && (
        <div className="absolute top-full left-0 right-0 bg-[#0E1318] border-b border-[#1A2230] flex flex-col items-center gap-4 py-6 md:hidden">
          {["About", "Features", "How It Works"].map((item) => (
            <Link key={item} href={`#${item.toLowerCase().replace(/ /g, "-")}`}
              className="text-[#6B7A8D] text-sm font-medium hover:text-white"
              onClick={() => setOpen(false)}>{item}</Link>
          ))}
          <Link href="#cta" onClick={() => setOpen(false)}
            className="bg-[#00E5FF] text-black px-6 py-2 rounded-md text-sm font-bold">
            Get Early Access
          </Link>
        </div>
      )}
    </nav>
  );
}