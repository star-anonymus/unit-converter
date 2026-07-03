import type { Metadata } from "next";
import { Droplets } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import VolumeConverter from "@/components/converters/VolumeConverter";
import FAQSection from "@/components/FAQSection";

export const metadata: Metadata = {
  title: "Volume Converter — L, mL, gal, fl oz, cup, pint",
  description: "Free online volume converter. Convert between liters, milliliters, gallons, fluid ounces, cups, pints, quarts, and cubic meters.",
};

const faqItems = [
  { q: "How many milliliters are in a liter?", a: "There are exactly 1,000 milliliters in one liter. The prefix 'milli-' means one-thousandth. So 500 mL = 0.5 L, and 1 mL = 0.001 L." },
  { q: "How many cups are in a gallon (US)?", a: "There are 16 US cups in 1 US gallon. The breakdown: 1 gallon = 4 quarts = 8 pints = 16 cups = 128 fl oz." },
  { q: "What's the difference between US and UK gallons?", a: "A US gallon is 3.785 liters while a UK (imperial) gallon is 4.546 liters — about 20% larger. This difference is important in fuel economy comparisons: a UK car getting 40 mpg would only get about 33 mpg in US terms." },
  { q: "How many tablespoons are in a cup?", a: "There are 16 tablespoons in one US cup. 1 cup = 16 tbsp = 48 tsp = 8 fl oz = 236.6 mL." },
  { q: "How do I convert liters to gallons?", a: "Divide the liter value by 3.78541 for US gallons. Example: 10 L ÷ 3.78541 = 2.642 US gallons. For UK gallons, divide by 4.54609." },
  { q: "Is 1 fluid ounce the same as 1 ounce of water?", a: "Not exactly, but close. 1 US fluid ounce = 29.57 mL, and 1 ounce of water ≈ 29.57 g (since water density ≈ 1 g/mL). They're numerically close for water but diverge for denser liquids like milk or oil." },
];

export default function VolumePage() {
  return (
    <>
      <Navbar />
      <main className="pt-16">

        <section className="relative hero-pattern overflow-hidden py-16 px-6">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute bottom-4 right-1/4 w-56 h-56 rounded-full opacity-20 blur-3xl" style={{ background: "radial-gradient(circle, #fb923c, transparent)" }} />
          </div>
          <div className="relative max-w-4xl mx-auto text-center">
            <div className="stat-badge mb-5 mx-auto w-fit"><Droplets size={13} /> Volume Converter</div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 mb-4">
              Volume Converter<br /><span className="gradient-text">L · mL · gal · fl oz · cup</span>
            </h1>
            <p className="text-slate-500 max-w-md mx-auto">Convert liters, gallons, cups, fluid ounces, pints, and more. Perfect for cooking, chemistry, and fuel calculations.</p>
          </div>
        </section>

        <section className="py-14 px-6">
          <VolumeConverter />
        </section>

        <section className="section-alt py-14 px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">Common Volume Conversions</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                ["1 liter",     "33.81 fl oz"],
                ["1 US gallon", "3.785 L"],
                ["1 cup",       "236.6 mL"],
                ["1 pint",      "473.2 mL"],
                ["1 quart",     "0.946 L"],
                ["1 tbsp",      "14.79 mL"],
                ["1 tsp",       "4.929 mL"],
                ["16 tbsp",     "1 cup"],
                ["4 cups",      "1 quart"],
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
            <a href="/area" className="bg-white/15 border border-white/30 text-white font-semibold px-6 py-3 rounded-xl text-sm">Area</a>
            <a href="/speed" className="bg-white/15 border border-white/30 text-white font-semibold px-6 py-3 rounded-xl text-sm">Speed</a>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
