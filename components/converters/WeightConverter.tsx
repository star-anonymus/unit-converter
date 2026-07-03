"use client";
import ConverterWidget from "@/components/ConverterWidget";

const UNITS = [
  { label: "Milligrams (mg)",   toBase: (v: number) => v / 1e6,       fromBase: (v: number) => v * 1e6 },
  { label: "Grams (g)",         toBase: (v: number) => v / 1000,      fromBase: (v: number) => v * 1000 },
  { label: "Kilograms (kg)",    toBase: (v: number) => v,             fromBase: (v: number) => v },
  { label: "Metric Tons (t)",   toBase: (v: number) => v * 1000,      fromBase: (v: number) => v / 1000 },
  { label: "Ounces (oz)",       toBase: (v: number) => v * 0.0283495, fromBase: (v: number) => v / 0.0283495 },
  { label: "Pounds (lb)",       toBase: (v: number) => v * 0.453592,  fromBase: (v: number) => v / 0.453592 },
  { label: "Stone (st)",        toBase: (v: number) => v * 6.35029,   fromBase: (v: number) => v / 6.35029 },
  { label: "US Tons (short t)", toBase: (v: number) => v * 907.185,   fromBase: (v: number) => v / 907.185 },
];

export default function WeightConverter() {
  return <ConverterWidget title="Weight Converter" icon="⚖️" units={UNITS} defaultFrom={1} defaultFromUnit={2} defaultToUnit={5} />;
}
