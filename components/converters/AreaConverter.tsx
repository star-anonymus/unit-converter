"use client";
import ConverterWidget from "@/components/ConverterWidget";

const UNITS = [
  { label: "Square mm (mm²)", toBase: (v: number) => v / 1e6,         fromBase: (v: number) => v * 1e6 },
  { label: "Square cm (cm²)", toBase: (v: number) => v / 10000,       fromBase: (v: number) => v * 10000 },
  { label: "Square m (m²)",   toBase: (v: number) => v,               fromBase: (v: number) => v },
  { label: "Hectare (ha)",    toBase: (v: number) => v * 10000,       fromBase: (v: number) => v / 10000 },
  { label: "Square km (km²)", toBase: (v: number) => v * 1e6,         fromBase: (v: number) => v / 1e6 },
  { label: "Square in (in²)", toBase: (v: number) => v * 0.00064516,  fromBase: (v: number) => v / 0.00064516 },
  { label: "Square ft (ft²)", toBase: (v: number) => v * 0.0929,      fromBase: (v: number) => v / 0.0929 },
  { label: "Square yd (yd²)", toBase: (v: number) => v * 0.836127,    fromBase: (v: number) => v / 0.836127 },
  { label: "Acre",            toBase: (v: number) => v * 4046.86,     fromBase: (v: number) => v / 4046.86 },
  { label: "Square mi (mi²)", toBase: (v: number) => v * 2.59e6,      fromBase: (v: number) => v / 2.59e6 },
];

export default function AreaConverter() {
  return <ConverterWidget title="Area Converter" icon="📐" units={UNITS} defaultFrom={1} defaultFromUnit={2} defaultToUnit={6} />;
}
