"use client";
import ConverterWidget from "@/components/ConverterWidget";

const UNITS = [
  { label: "m/s",                  toBase: (v: number) => v,            fromBase: (v: number) => v },
  { label: "km/h",                 toBase: (v: number) => v / 3.6,      fromBase: (v: number) => v * 3.6 },
  { label: "mph",                  toBase: (v: number) => v * 0.44704,  fromBase: (v: number) => v / 0.44704 },
  { label: "Knots (kn)",           toBase: (v: number) => v * 0.514444, fromBase: (v: number) => v / 0.514444 },
  { label: "ft/s",                 toBase: (v: number) => v * 0.3048,   fromBase: (v: number) => v / 0.3048 },
  { label: "Mach (Ma)",            toBase: (v: number) => v * 340.3,    fromBase: (v: number) => v / 340.3 },
  { label: "Speed of Light (c)",   toBase: (v: number) => v * 299792458, fromBase: (v: number) => v / 299792458 },
];

export default function SpeedConverter() {
  return <ConverterWidget title="Speed Converter" icon="🚀" units={UNITS} defaultFrom={100} defaultFromUnit={1} defaultToUnit={2} />;
}
