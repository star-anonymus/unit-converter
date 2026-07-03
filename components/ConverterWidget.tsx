"use client";
import { useState, useCallback } from "react";
import { ArrowLeftRight, Copy, Check } from "lucide-react";
import toast from "react-hot-toast";

export interface UnitDef {
  label: string;
  toBase: (v: number) => number;
  fromBase: (v: number) => number;
}

interface Props {
  title: string;
  icon: string;
  units: UnitDef[];
  defaultFrom?: number;
  defaultFromUnit?: number;
  defaultToUnit?: number;
  formula?: (from: string, to: string) => string;
}

export default function ConverterWidget({ title, icon, units, defaultFrom = 1, defaultFromUnit = 0, defaultToUnit = 1, formula }: Props) {
  const [fromIdx, setFromIdx] = useState(defaultFromUnit);
  const [toIdx, setToIdx]     = useState(defaultToUnit);
  const [fromVal, setFromVal] = useState(String(defaultFrom));
  const [copied, setCopied]   = useState(false);
  const [swapping, setSwapping] = useState(false);

  const convert = useCallback((val: string, fi: number, ti: number): string => {
    const n = parseFloat(val);
    if (isNaN(n)) return "";
    const base   = units[fi].toBase(n);
    const result = units[ti].fromBase(base);
    if (!isFinite(result)) return "∞";
    const abs = Math.abs(result);
    if (abs === 0) return "0";
    if (abs >= 1e9 || (abs < 1e-4 && abs > 0)) return result.toExponential(6);
    return parseFloat(result.toPrecision(8)).toString();
  }, [units]);

  const toVal = convert(fromVal, fromIdx, toIdx);

  function handleSwap() {
    setSwapping(true);
    setTimeout(() => setSwapping(false), 400);
    const newFrom = toVal;
    setFromIdx(toIdx);
    setToIdx(fromIdx);
    setFromVal(newFrom || "");
  }

  async function handleCopy() {
    if (!toVal) return;
    await navigator.clipboard.writeText(`${toVal} ${units[toIdx].label}`);
    setCopied(true);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  }

  const fromLabel = units[fromIdx].label;
  const toLabel   = units[toIdx].label;

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-[#e85d04]/10 p-8 max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <span className="text-3xl">{icon}</span>
        <h1 className="text-2xl font-bold text-slate-800">{title}</h1>
      </div>

      {/* From */}
      <div className="mb-4">
        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">From</label>
        <div className="flex gap-3">
          <input
            type="number"
            value={fromVal}
            onChange={e => setFromVal(e.target.value)}
            className="input-base flex-1"
            placeholder="Enter value…"
          />
          <select
            value={fromIdx}
            onChange={e => setFromIdx(Number(e.target.value))}
            className="select-base w-44"
          >
            {units.map((u, i) => <option key={i} value={i}>{u.label}</option>)}
          </select>
        </div>
      </div>

      {/* Swap */}
      <div className="flex justify-center my-4">
        <button
          onClick={handleSwap}
          className={`p-3 rounded-full bg-[#e85d04]/10 hover:bg-[#e85d04]/20 text-[#e85d04] transition-all ${swapping ? "swap-spin" : ""}`}
          title="Swap units"
        >
          <ArrowLeftRight size={20} />
        </button>
      </div>

      {/* To */}
      <div className="mb-6">
        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">To</label>
        <div className="flex gap-3">
          <div className="input-base flex-1 bg-[#fff7ed] font-semibold text-lg text-[#e85d04] select-all cursor-text">
            {toVal || <span className="text-slate-300 font-normal text-base">Result</span>}
          </div>
          <select
            value={toIdx}
            onChange={e => setToIdx(Number(e.target.value))}
            className="select-base w-44"
          >
            {units.map((u, i) => <option key={i} value={i}>{u.label}</option>)}
          </select>
        </div>
      </div>

      {/* Copy */}
      <button
        onClick={handleCopy}
        disabled={!toVal}
        className="btn-orange w-full py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-40"
      >
        {copied ? <><Check size={16} /> Copied!</> : <><Copy size={16} /> Copy Result</>}
      </button>

      {/* Formula hint */}
      {formula && toVal && fromVal && (
        <p className="mt-4 text-xs text-center text-slate-400">
          {fromVal} {fromLabel} = {toVal} {toLabel}
          {formula(fromLabel, toLabel) ? ` · ${formula(fromLabel, toLabel)}` : ""}
        </p>
      )}

      {/* Quick conversion table */}
      {fromVal && !isNaN(parseFloat(fromVal)) && (
        <div className="mt-8 border-t border-[#e85d04]/08 pt-6">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">All conversions for {fromVal} {fromLabel}</p>
          <div className="grid grid-cols-2 gap-2">
            {units.filter((_, i) => i !== fromIdx).map((u, i) => {
              const idx = units.indexOf(u);
              const r = convert(fromVal, fromIdx, idx);
              return (
                <div key={i} className="flex items-center justify-between bg-[#fff7ed] rounded-xl px-4 py-2.5">
                  <span className="text-xs text-slate-500 font-medium">{u.label}</span>
                  <span className="text-sm font-bold text-slate-800">{r}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
