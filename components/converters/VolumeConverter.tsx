"use client";
import ConverterWidget from "@/components/ConverterWidget";

const UNITS = [
  { label: "Milliliters (mL)",     toBase: (v: number) => v / 1000,        fromBase: (v: number) => v * 1000 },
  { label: "Liters (L)",           toBase: (v: number) => v,               fromBase: (v: number) => v },
  { label: "Cubic meters (m³)",    toBase: (v: number) => v * 1000,        fromBase: (v: number) => v / 1000 },
  { label: "US Fluid oz (fl oz)",  toBase: (v: number) => v * 0.0295735,   fromBase: (v: number) => v / 0.0295735 },
  { label: "US Cup",               toBase: (v: number) => v * 0.236588,    fromBase: (v: number) => v / 0.236588 },
  { label: "US Pint (pt)",         toBase: (v: number) => v * 0.473176,    fromBase: (v: number) => v / 0.473176 },
  { label: "US Quart (qt)",        toBase: (v: number) => v * 0.946353,    fromBase: (v: number) => v / 0.946353 },
  { label: "US Gallon (gal)",      toBase: (v: number) => v * 3.78541,     fromBase: (v: number) => v / 3.78541 },
  { label: "UK Gallon (imp. gal)", toBase: (v: number) => v * 4.54609,     fromBase: (v: number) => v / 4.54609 },
  { label: "Tablespoon (tbsp)",    toBase: (v: number) => v * 0.0147868,   fromBase: (v: number) => v / 0.0147868 },
  { label: "Teaspoon (tsp)",       toBase: (v: number) => v * 0.00492892,  fromBase: (v: number) => v / 0.00492892 },
];

export default function VolumeConverter() {
  return <ConverterWidget title="Volume Converter" icon="💧" units={UNITS} defaultFrom={1} defaultFromUnit={1} defaultToUnit={7} />;
}
