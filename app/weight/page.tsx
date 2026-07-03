import type { Metadata } from "next";
import { Weight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WeightConverter from "@/components/converters/WeightConverter";
import FAQSection from "@/components/FAQSection";

export const metadata: Metadata = {
  title: "Weight Converter — kg, lb, oz, g, stone, ton",
  description: "Free online weight and mass converter. Convert between kilograms, pounds, ounces, grams, stone, metric tons, and more instantly.",
};

const faqItems = [
  { q: "How many pounds are in a kilogram?", a: "There are approximately 2.20462 pounds in one kilogram. To convert kg to pounds, multiply by 2.20462. For example, 70 kg × 2.20462 = 154.32 lbs." },
  { q: "What's the difference between mass and weight?", a: "Mass measures the amount of matter in an object (measured in kg, g, lb) and doesn't change with location. Weight is the gravitational force on that mass and varies on the Moon vs Earth. In everyday use, the terms are used interchangeably." },
  { q: "How do I convert stone to kilograms?", a: "One stone equals 6.35029 kg. Multiply your stone value by 6.35029 to get kilograms. For example, 11 stone = 11 × 6.35029 = 69.85 kg." },
  { q: "How many ounces are in a pound?", a: "There are exactly 16 ounces in one pound (avoirdupois). This is the standard US and UK weight system used for everyday items." },
  { q: "What is a metric ton vs a US short ton?", a: "A metric ton (tonne) is exactly 1,000 kg ≈ 2,204.62 lb. A US short ton is 2,000 lb ≈ 907.18 kg. The UK long ton is 2,240 lb ≈ 1,016 kg. In scientific contexts, 'tonne' always means the metric version." },
  { q: "Why does my luggage allowance use both kg and lbs?", a: "Airlines serve international passengers who use different systems. 23 kg (the most common checked bag limit) equals approximately 50.7 lbs. Always confirm with your airline as allowances vary." },
];

export default function WeightPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16">

        <section className="relative hero-pattern overflow-hidden py-16 px-6">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-8 left-1/3 w-60 h-60 rounded-full opacity-20 blur-3xl" style={{ background: "radial-gradient(circle, #e85d04, transparent)" }} />
          </div>
          <div className="relative max-w-4xl mx-auto text-center">
            <div className="stat-badge mb-5 mx-auto w-fit"><Weight size={13} /> Weight &amp; Mass Converter</div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 mb-4">
              Weight Converter<br /><span className="gradient-text">kg · lb · oz · g · stone</span>
            </h1>
            <p className="text-slate-500 max-w-md mx-auto">Convert between metric and imperial weight units instantly. Perfect for cooking, travel, fitness, and science.</p>
          </div>
        </section>

        <section className="py-14 px-6">
          <WeightConverter />
        </section>

        <section className="section-alt py-14 px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">Common Weight Conversions</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                ["1 kg",      "2.205 lb"],
                ["1 lb",      "453.6 g"],
                ["1 oz",      "28.35 g"],
                ["1 stone",   "6.35 kg"],
                ["100 g",     "3.527 oz"],
                ["1 metric ton", "2,204.6 lb"],
                ["70 kg",     "154.3 lb"],
                ["50 lb",     "22.68 kg"],
                ["16 oz",     "1 lb"],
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
            <a href="/temperature" className="bg-white/15 border border-white/30 text-white font-semibold px-6 py-3 rounded-xl text-sm">Temperature</a>
            <a href="/area" className="bg-white/15 border border-white/30 text-white font-semibold px-6 py-3 rounded-xl text-sm">Area</a>
            <a href="/volume" className="bg-white/15 border border-white/30 text-white font-semibold px-6 py-3 rounded-xl text-sm">Volume</a>
            <a href="/speed" className="bg-white/15 border border-white/30 text-white font-semibold px-6 py-3 rounded-xl text-sm">Speed</a>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
