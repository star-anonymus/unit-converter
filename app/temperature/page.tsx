import type { Metadata } from "next";
import { Thermometer } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TemperatureConverter from "@/components/converters/TemperatureConverter";
import FAQSection from "@/components/FAQSection";

export const metadata: Metadata = {
  title: "Temperature Converter — °C, °F, K, °R",
  description: "Free online temperature converter. Convert between Celsius, Fahrenheit, Kelvin, and Rankine instantly.",
};

const faqItems = [
  { q: "What is the formula to convert Celsius to Fahrenheit?", a: "Multiply by 9/5 then add 32: °F = (°C × 9/5) + 32. For a quick mental estimate: double the Celsius value and add 30. Example: 20°C → (20 × 1.8) + 32 = 68°F." },
  { q: "What is absolute zero?", a: "Absolute zero is −273.15°C (−459.67°F or 0 Kelvin) — the lowest theoretically possible temperature, where particles have minimum thermal motion. It has never been fully achieved but scientists have gotten within billionths of a degree." },
  { q: "Why does the US use Fahrenheit instead of Celsius?", a: "Fahrenheit was the dominant scale in English-speaking countries before Celsius (Centigrade) was adopted by most of the world in the 18th–19th centuries. The US retained Fahrenheit in everyday use while adopting Celsius for science." },
  { q: "What is Kelvin used for?", a: "Kelvin is the SI base unit of temperature used in science and engineering. It starts at absolute zero and has the same scale as Celsius (1 K change = 1°C change). It's essential for thermodynamics, astrophysics, and chemistry." },
  { q: "At what temperature does water freeze and boil?", a: "Water freezes at 0°C / 32°F / 273.15 K and boils at 100°C / 212°F / 373.15 K at standard atmospheric pressure (1 atm / 101.325 kPa)." },
  { q: "Is there a temperature where Celsius and Fahrenheit are equal?", a: "Yes — at −40°. Both scales read the same: −40°C = −40°F. This is because the conversion formula (°F = °C × 1.8 + 32) produces equal values at that point." },
];

export default function TemperaturePage() {
  return (
    <>
      <Navbar />
      <main className="pt-16">

        <section className="relative hero-pattern overflow-hidden py-16 px-6">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-8 right-1/3 w-60 h-60 rounded-full opacity-20 blur-3xl" style={{ background: "radial-gradient(circle, #fb923c, transparent)" }} />
          </div>
          <div className="relative max-w-4xl mx-auto text-center">
            <div className="stat-badge mb-5 mx-auto w-fit"><Thermometer size={13} /> Temperature Converter</div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 mb-4">
              Temperature Converter<br /><span className="gradient-text">°C · °F · K · °R</span>
            </h1>
            <p className="text-slate-500 max-w-md mx-auto">Convert Celsius, Fahrenheit, Kelvin, and Rankine instantly. Essential for travel, cooking, science, and weather.</p>
          </div>
        </section>

        <section className="py-14 px-6">
          <TemperatureConverter />
        </section>

        <section className="section-alt py-14 px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">Temperature Reference Points</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                ["Absolute zero",     "−273.15°C / −459.67°F"],
                ["Water freezes",     "0°C / 32°F / 273.15 K"],
                ["Body temperature",  "37°C / 98.6°F"],
                ["Room temperature",  "20–22°C / 68–72°F"],
                ["Water boils",       "100°C / 212°F"],
                ["Oven (medium)",     "180°C / 356°F"],
                ["Celsius = Fahrenheit", "−40°C = −40°F"],
                ["Sun surface",       "5,500°C / 9,932°F"],
                ["Liquid nitrogen",   "−196°C / −321°F"],
              ].map(([label, val]) => (
                <div key={label} className="unit-card">
                  <div className="text-slate-600 text-sm font-medium mb-1">{label}</div>
                  <div className="text-[#e85d04] font-bold text-sm">{val}</div>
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
