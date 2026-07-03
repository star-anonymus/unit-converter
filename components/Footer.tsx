import { Zap, RefreshCw, Globe } from "lucide-react";
import UnitConvertLogo from "./UnitConvertLogo";

export default function Footer() {
  return (
    <footer className="border-t border-[#e85d04]/12 bg-[#fff7ed] py-12 px-6 mt-20">
      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-3 gap-8 mb-10">
          <div>
            <div className="mb-3">
              <UnitConvertLogo size={28} />
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">Free unit conversion tools covering length, weight, temperature, area, volume, and speed. Instant, accurate, no ads.</p>
          </div>
          <div>
            <h4 className="text-slate-800 font-semibold text-sm mb-3">Converters</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              {[
                ["Length Converter",      "/"],
                ["Weight Converter",      "/weight"],
                ["Temperature Converter", "/temperature"],
                ["Area Converter",        "/area"],
                ["Volume Converter",      "/volume"],
                ["Speed Converter",       "/speed"],
              ].map(([l, h]) => (
                <li key={h}><a href={h} className="hover:text-[#e85d04] transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-slate-800 font-semibold text-sm mb-3">Why UnitConvert</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              {([
                ["zap",     "Instant conversion — no page reload"],
                ["refresh", "Bidirectional — swap units in one click"],
                ["globe",   "All systems: metric, imperial, SI"],
              ] as const).map(([type, t], i) => (
                <li key={i} className="flex items-start gap-2">
                  {type === "zap"     && <Zap       size={14} className="mt-0.5 shrink-0 text-[#e85d04]" />}
                  {type === "refresh" && <RefreshCw size={14} className="mt-0.5 shrink-0 text-[#e85d04]" />}
                  {type === "globe"   && <Globe     size={14} className="mt-0.5 shrink-0 text-[#fb923c]" />}
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-[#e85d04]/12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-400">
          <p>© {new Date().getFullYear()} UnitConvert. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            <Zap size={13} className="text-[#e85d04]" />
            <span className="text-[#e85d04] font-medium">Instant & accurate</span> — no server needed
          </p>
        </div>
      </div>
    </footer>
  );
}
