import type { Metadata } from "next";
import { Gauge } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SpeedConverter from "@/components/converters/SpeedConverter";
import FAQSection from "@/components/FAQSection";

export const metadata: Metadata = {
  title: "Speed Converter — km/h, mph, m/s, knots, Mach",
  description: "Free online speed converter. Convert between kilometers per hour, miles per hour, meters per second, knots, and Mach number instantly.",
};

const faqItems = [
  { q: "How do I convert km/h to mph?", a: "Multiply by 0.621371. So 100 km/h × 0.621371 = 62.14 mph. For a quick mental estimate: divide by 1.6 (e.g., 80 km/h ÷ 1.6 = 50 mph)." },
  { q: "What is a knot and why is it used in aviation?", a: "A knot is one nautical mile per hour (1.852 km/h or ~1.151 mph). It's used in aviation and maritime navigation because nautical miles correspond to arcminutes of latitude, making navigation calculations easier." },
  { q: "What is Mach speed?", a: "Mach 1 is the speed of sound — approximately 340.3 m/s (1,225 km/h / 761 mph) at sea level and 15°C. It varies with air temperature and altitude. Commercial jets cruise at about Mach 0.85." },
  { q: "How fast is the speed of light?", a: "The speed of light in a vacuum is exactly 299,792,458 m/s (about 300,000 km/s or 186,282 miles/second). Nothing with mass can reach or exceed it according to Einstein's theory of special relativity." },
  { q: "What's the difference between speed and velocity?", a: "Speed is scalar — it measures how fast something moves (e.g., 60 mph). Velocity is a vector — it includes direction (e.g., 60 mph northward). In unit conversion, we deal with speed (magnitude only)." },
  { q: "How fast do commercial airplanes fly in km/h?", a: "Most commercial jets cruise between 800–920 km/h (500–575 mph) at altitude — around Mach 0.78–0.85. The Concorde flew at Mach 2.04 (~2,179 km/h). The Boeing 747 cruises at about 900 km/h." },
];

export default function SpeedPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16">

        <section className="relative hero-pattern overflow-hidden py-16 px-6">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-10 left-1/3 w-56 h-56 rounded-full opacity-20 blur-3xl" style={{ background: "radial-gradient(circle, #e85d04, transparent)" }} />
          </div>
          <div className="relative max-w-4xl mx-auto text-center">
            <div className="stat-badge mb-5 mx-auto w-fit"><Gauge size={13} /> Speed Converter</div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 mb-4">
              Speed Converter<br /><span className="gradient-text">km/h · mph · m/s · knots · Mach</span>
            </h1>
            <p className="text-slate-500 max-w-md mx-auto">Convert between all speed units including Mach and the speed of light. For drivers, pilots, sailors, and physicists.</p>
          </div>
        </section>

        <section className="py-14 px-6">
          <SpeedConverter />
        </section>

        <section className="section-alt py-14 px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">Speed Reference</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                ["Walking (avg)",    "5 km/h / 3.1 mph"],
                ["Bicycle (avg)",    "20 km/h / 12.4 mph"],
                ["City speed limit", "50 km/h / 31 mph"],
                ["Highway limit",    "100–130 km/h / 62–81 mph"],
                ["Commercial jet",   "900 km/h / 559 mph"],
                ["Mach 1",           "1,225 km/h / 761 mph"],
                ["Sound of music",   "343 m/s in air"],
                ["Speed of light",   "299,792 km/s"],
                ["Space shuttle",    "27,600 km/h / 17,150 mph"],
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
            <a href="/temperature" className="bg-white/15 border border-white/30 text-white font-semibold px-6 py-3 rounded-xl text-sm">Temperature</a>
            <a href="/area" className="bg-white/15 border border-white/30 text-white font-semibold px-6 py-3 rounded-xl text-sm">Area</a>
            <a href="/volume" className="bg-white/15 border border-white/30 text-white font-semibold px-6 py-3 rounded-xl text-sm">Volume</a>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
