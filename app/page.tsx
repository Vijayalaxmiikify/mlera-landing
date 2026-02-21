import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import WhoIsItFor from "@/components/WhoIsItFor";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <div className="grid-bg fixed inset-0 opacity-30 pointer-events-none z-0" />
      <Navbar />
      <Hero />
      <About />
      <Features />
      <HowItWorks />
      <WhoIsItFor />
      <CTA />
      <Footer />
    </main>
  );
}