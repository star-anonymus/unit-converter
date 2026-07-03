"use client";
import ConverterWidget from "@/components/ConverterWidget";

const UNITS = [
  { label: "Millimeters (mm)",     toBase: (v: number) => v / 1000,      fromBase: (v: number) => v * 1000 },
  { label: "Centimeters (cm)",     toBase: (v: number) => v / 100,       fromBase: (v: number) => v * 100 },
  { label: "Meters (m)",           toBase: (v: number) => v,             fromBase: (v: number) => v },
  { label: "Kilometers (km)",      toBase: (v: number) => v * 1000,      fromBase: (v: number) => v / 1000 },
  { label: "Inches (in)",          toBase: (v: number) => v * 0.0254,    fromBase: (v: number) => v / 0.0254 },
  { label: "Feet (ft)",            toBase: (v: number) => v * 0.3048,    fromBase: (v: number) => v / 0.3048 },
  { label: "Yards (yd)",           toBase: (v: number) => v * 0.9144,    fromBase: (v: number) => v / 0.9144 },
  { label: "Miles (mi)",           toBase: (v: number) => v * 1609.344,  fromBase: (v: number) => v / 1609.344 },
  { label: "Nautical Miles (nmi)", toBase: (v: number) => v * 1852,      fromBase: (v: number) => v / 1852 },
];

export default function LengthConverter() {
  return <ConverterWidget title="Length Converter" icon="📏" units={UNITS} defaultFrom={1} defaultFromUnit={2} defaultToUnit={4} />;
}
