import type { Metadata } from "next";
import { SquareStack } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AreaConverter from "@/components/converters/AreaConverter";
import FAQSection from "@/components/FAQSection";

export const metadata: Metadata = {
  title: "Area Converter — m², ft², acre, hectare, km²",
  description: "Free online area converter. Convert between square meters, square feet, acres, hectares, square kilometers, and more.",
};

const faqItems = [
  { q: "How many square feet are in an acre?", a: "There are exactly 43,560 square feet in one acre. An acre is approximately 208.71 feet × 208.71 feet — about the size of a standard American football field without the end zones." },
  { q: "What is a hectare?", a: "A hectare is a metric unit equal to 10,000 square meters (100m × 100m). It's commonly used in land measurement for agriculture and real estate. 1 hectare ≈ 2.471 acres." },
  { q: "How do I convert square meters to square feet?", a: "Multiply by 10.764. So 50 m² × 10.764 = 538.2 ft². To go the other way, divide by 10.764 (or multiply by 0.0929)." },
  { q: "How large is one square kilometer?", a: "One square kilometer equals 1,000,000 m² (1 km × 1 km). It's approximately 247.1 acres or 0.386 square miles — roughly the area of 100 city blocks." },
  { q: "What's the difference between an acre and a hectare?", a: "A hectare (10,000 m²) is about 2.471 acres. An acre (4,046.86 m²) is a US/UK imperial unit. Most of the world uses hectares for land measurement." },
  { q: "Why is area measured in squared units?", a: "Area is a two-dimensional measurement — length × width. When you multiply meters by meters you get m², feet by feet gives ft², etc. The 'squared' notation indicates two dimensions are multiplied together." },
];

export default function AreaPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16">

        <section className="relative hero-pattern overflow-hidden py-16 px-6">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-8 left-1/4 w-56 h-56 rounded-full opacity-20 blur-3xl" style={{ background: "radial-gradient(circle, #e85d04, transparent)" }} />
          </div>
          <div className="relative max-w-4xl mx-auto text-center">
            <div className="stat-badge mb-5 mx-auto w-fit"><SquareStack size={13} /> Area Converter</div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 mb-4">
              Area Converter<br /><span className="gradient-text">m² · ft² · acre · hectare</span>
            </h1>
            <p className="text-slate-500 max-w-md mx-auto">Convert between square meters, feet, acres, hectares, and more. Ideal for real estate, agriculture, and construction.</p>
          </div>
        </section>

        <section className="py-14 px-6">
          <AreaConverter />
        </section>

        <section className="section-alt py-14 px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">Common Area Conversions</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                ["1 m²",        "10.764 ft²"],
                ["1 ft²",       "0.0929 m²"],
                ["1 acre",      "4,046.86 m²"],
                ["1 hectare",   "10,000 m²"],
                ["1 km²",       "247.1 acres"],
                ["1 mile²",     "640 acres"],
                ["1 acre",      "0.405 ha"],
                ["100 m²",      "1,076.4 ft²"],
                ["1 ha",        "2.471 acres"],
              ].map(([from, to]) => (
                <div key={from} className="unit-card flex items-center justify-between">
                  <span className="text-slate-600 text-sm font-medium">{from}</span>
                  <span className="text-[#e85d04] font-bold text-sm">= {to}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14 px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">Frequently Asked Questions</h2>
            <FAQSection items={faqItems} />
          </div>
        </section>

        <section className="cta-gradient py-14 px-6 text-center text-white">
          <h2 className="text-2xl font-black mb-3">Need another converter?</h2>
          <div className="flex flex-wrap gap-3 justify-center mt-5">
            <a href="/" className="bg-white text-[#e85d04] font-bold px-6 py-3 rounded-xl text-sm">Length</a>
            <a href="/weight" className="bg-white/15 border border-white/30 text-white font-semibold px-6 py-3 rounded-xl text-sm">Weight</a>
            <a href="/temperature" className="bg-white/15 border border-white/30 text-white font-semibold px-6 py-3 rounded-xl text-sm">Temperature</a>
            <a href="/volume" className="bg-white/15 border border-white/30 text-white font-semibold px-6 py-3 rounded-xl text-sm">Volume</a>
            <a href="/speed" className="bg-white/15 border border-white/30 text-white font-semibold px-6 py-3 rounded-xl text-sm">Speed</a>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
