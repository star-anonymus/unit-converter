import type { Metadata } from "next";
import { Ruler, Weight, Thermometer, SquareStack, Droplets, Gauge, ArrowRight, Zap, RefreshCw, Globe, CheckCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LengthConverter from "@/components/converters/LengthConverter";
import FAQSection from "@/components/FAQSection";

export const metadata: Metadata = {
  title: "Length Converter — mm, cm, m, km, ft, in, mi",
  description: "Free online length converter. Convert between millimeters, centimeters, meters, kilometers, inches, feet, yards, and miles instantly.",
};

const converters = [
  { href: "/weight",      icon: Weight,      label: "Weight",      desc: "kg, lb, oz, g, stone, ton" },
  { href: "/temperature", icon: Thermometer, label: "Temperature", desc: "°C, °F, K, °R" },
  { href: "/area",        icon: SquareStack, label: "Area",        desc: "m², ft², acre, hectare" },
  { href: "/volume",      icon: Droplets,    label: "Volume",      desc: "L, mL, gal, fl oz, cup" },
  { href: "/speed",       icon: Gauge,       label: "Speed",       desc: "km/h, mph, m/s, knots" },
];

const faqItems = [
  { q: "How many centimeters are in an inch?", a: "There are exactly 2.54 centimeters in one inch. This is a defined conversion factor — it's exact, not an approximation. So 1 inch = 2.54 cm, and 1 cm ≈ 0.3937 inches." },
  { q: "What's the difference between metric and imperial units?", a: "The metric system (SI) uses base-10 relationships — millimeters, centimeters, meters, kilometers. It's used by most of the world. Imperial units (inches, feet, yards, miles) are used primarily in the United States and are based on historical conventions without consistent base-10 scaling." },
  { q: "How do I convert feet and inches to centimeters?", a: "Multiply feet by 30.48 and inches by 2.54, then add the results. For example: 5 feet 10 inches = (5 × 30.48) + (10 × 2.54) = 152.4 + 25.4 = 177.8 cm." },
  { q: "How accurate are these conversions?", a: "Our conversions use exact SI-defined factors where available (e.g., 1 inch = 2.54 cm exactly). Results are calculated with floating-point precision and rounded to 8 significant figures for display clarity." },
  { q: "Can I use this converter offline?", a: "Once the page loads, all conversions happen entirely in your browser using JavaScript. No internet connection is needed after the initial page load — you can even add it to your home screen as a PWA." },
  { q: "What is a nautical mile?", a: "A nautical mile is exactly 1,852 meters and was originally defined as one arcminute of latitude along any meridian. It's used in aviation and maritime navigation. 1 nautical mile ≈ 1.15078 statute miles." },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pt-16">

        {/* Hero */}
        <section className="relative hero-pattern overflow-hidden py-20 px-6">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-12 left-1/4 w-72 h-72 rounded-full opacity-20 blur-3xl" style={{ background: "radial-gradient(circle, #e85d04, transparent)" }} />
            <div className="absolute bottom-8 right-1/4 w-56 h-56 rounded-full opacity-15 blur-3xl" style={{ background: "radial-gradient(circle, #fb923c, transparent)" }} />
          </div>
          <div className="relative max-w-4xl mx-auto text-center">
            <div className="stat-badge mb-6 mx-auto w-fit">
              <Zap size={13} /> 6 Converters · Instant Results · Always Free
            </div>
            <h1 className="text-5xl md:text-6xl font-black tracking-tight text-slate-900 leading-tight mb-5">
              Convert Any Unit<br />
              <span className="gradient-text">In One Click</span>
            </h1>
            <p className="text-lg text-slate-500 max-w-xl mx-auto mb-8">
              Metric to imperial. Imperial to metric. Length, weight, temperature, area, volume, speed. All in your browser — instantly.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a href="#converter" className="btn-orange px-7 py-3.5 rounded-xl font-semibold text-sm flex items-center gap-2">
                Start Converting <ArrowRight size={15} />
              </a>
              <a href="/weight" className="btn-outline px-7 py-3.5 rounded-xl font-semibold text-sm">
                Weight Converter
              </a>
            </div>
          </div>
        </section>

        {/* Stats strip */}
        <section className="border-y border-[#e85d04]/10 bg-[#fff7ed] py-8 px-6">
          <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              ["6+", "Converters"],
              ["100%", "Browser-Based"],
              ["0ms", "Server Delay"],
              ["∞", "Free Forever"],
            ].map(([v, l]) => (
              <div key={l}>
                <div className="text-3xl font-black text-[#e85d04]">{v}</div>
                <div className="text-xs text-slate-500 font-semibold mt-1 uppercase tracking-wide">{l}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Converter */}
        <section id="converter" className="py-16 px-6">
          <div className="max-w-2xl mx-auto mb-8 text-center">
            <div className="flex items-center gap-2 justify-center mb-2">
              <Ruler size={20} className="text-[#e85d04]" />
              <h2 className="text-2xl font-bold text-slate-800">Length Converter</h2>
            </div>
            <p className="text-slate-500 text-sm">mm · cm · m · km · in · ft · yd · mi · nmi</p>
          </div>
          <LengthConverter />
        </section>

        {/* Other converters grid */}
        <section className="section-alt py-16 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-slate-900 mb-3">More Converters</h2>
              <p className="text-slate-500">Pick the category you need</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {converters.map(({ href, icon: Icon, label, desc }) => (
                <a key={href} href={href}
                  className="tool-card group bg-white rounded-2xl border border-[#e85d04]/12 p-6 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#e85d04]/10 flex items-center justify-center shrink-0 group-hover:bg-[#e85d04]/20 transition-colors">
                    <Icon size={22} className="text-[#e85d04]" />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-slate-800 mb-1 flex items-center gap-2">
                      {label}
                      <ArrowRight size={14} className="text-[#e85d04] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    </div>
                    <p className="text-xs text-slate-500">{desc}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-3">How It Works</h2>
              <p className="text-slate-500">Three steps — less than 5 seconds</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { n: "1", title: "Enter a Value", desc: "Type any number into the input field. Decimals and negatives are supported." },
                { n: "2", title: "Pick Your Units", desc: "Choose your source unit and target unit from the dropdowns." },
                { n: "3", title: "Copy the Result", desc: "See the instant result and copy it to your clipboard with one click." },
              ].map(({ n, title, desc }) => (
                <div key={n} className="flex flex-col items-center text-center">
                  <div className="step-num mb-5">{n}</div>
                  <h3 className="font-bold text-slate-800 text-lg mb-2">{title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Common reference */}
        <section className="section-alt py-16 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-slate-900 mb-3">Common Length Conversions</h2>
              <p className="text-slate-500">Quick reference for the most-used conversions</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                ["1 inch",     "2.54 cm"],
                ["1 foot",     "30.48 cm"],
                ["1 yard",     "91.44 cm"],
                ["1 mile",     "1.609 km"],
                ["1 meter",    "3.281 ft"],
                ["1 kilometer","0.621 mi"],
                ["1 cm",       "0.394 in"],
                ["5 ft 11 in", "180.34 cm"],
                ["6 ft",       "182.88 cm"],
              ].map(([from, to]) => (
                <div key={from} className="unit-card flex items-center justify-between">
                  <span className="text-slate-600 text-sm font-medium">{from}</span>
                  <span className="text-[#e85d04] font-bold text-sm">= {to}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Who uses it */}
        <section className="py-16 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-slate-900 mb-3">Who Uses UnitConvert?</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { emoji: "🏗️", title: "Engineers",    desc: "Switching between SI and imperial specs on the fly." },
                { emoji: "🎓", title: "Students",     desc: "Homework problems in physics, chemistry, and math." },
                { emoji: "✈️", title: "Travelers",    desc: "Converting miles to km, Fahrenheit to Celsius abroad." },
                { emoji: "🍳", title: "Home Cooks",   desc: "US cups to metric liters and grams while cooking." },
              ].map(({ emoji, title, desc }) => (
                <div key={title} className="persona-card">
                  <div className="text-4xl mb-3">{emoji}</div>
                  <h3 className="font-bold text-slate-800 mb-2">{title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why UnitConvert */}
        <section className="section-alt py-16 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-slate-900 mb-3">Why UnitConvert?</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                { icon: <Zap size={20} className="text-[#e85d04]" />,      title: "Instant Results",       desc: "Conversions update as you type — zero delay, no button to click." },
                { icon: <RefreshCw size={20} className="text-[#e85d04]" />, title: "Swap in One Click",     desc: "Flip from → to with the swap button. Bidirectional by design." },
                { icon: <Globe size={20} className="text-[#e85d04]" />,     title: "All Unit Systems",      desc: "Metric (SI), US imperial, UK imperial — all covered in one tool." },
                { icon: <CheckCircle size={20} className="text-[#e85d04]" />, title: "Scientifically Exact", desc: "Uses ISO-defined conversion factors. Accurate to 8 significant figures." },
                { icon: <Ruler size={20} className="text-[#e85d04]" />,     title: "Full Conversion Table", desc: "Every result shows a table of all units at once — no back-and-forth." },
                { icon: <Weight size={20} className="text-[#e85d04]" />,    title: "No Ads, No Signup",    desc: "Free forever. No account, no cookies banner, no distractions." },
              ].map(({ icon, title, desc }) => (
                <div key={title} className="bg-white rounded-2xl border border-[#e85d04]/12 p-6 card-shadow">
                  <div className="w-10 h-10 rounded-xl bg-[#e85d04]/10 flex items-center justify-center mb-4">{icon}</div>
                  <h3 className="font-bold text-slate-800 mb-2">{title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 px-6">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-slate-900 mb-3">Frequently Asked Questions</h2>
            </div>
            <FAQSection items={faqItems} />
          </div>
        </section>

        {/* CTA */}
        <section className="cta-gradient py-16 px-6 text-center text-white">
          <h2 className="text-3xl font-black mb-3">6 Converters. Zero Cost.</h2>
          <p className="text-white/80 mb-7 max-w-md mx-auto">Length, weight, temperature, area, volume, speed — all free, all instant, all in your browser.</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a href="/weight" className="bg-white text-[#e85d04] font-bold px-7 py-3.5 rounded-xl text-sm hover:bg-orange-50 transition-colors">Weight Converter</a>
            <a href="/temperature" className="bg-white/15 border border-white/30 text-white font-semibold px-7 py-3.5 rounded-xl text-sm hover:bg-white/25 transition-colors">Temperature Converter</a>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
