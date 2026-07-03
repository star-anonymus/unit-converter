"use client";
import ConverterWidget from "@/components/ConverterWidget";

const UNITS = [
  { label: "Celsius (°C)",    toBase: (v: number) => v,                     fromBase: (v: number) => v },
  { label: "Fahrenheit (°F)", toBase: (v: number) => (v - 32) * 5 / 9,     fromBase: (v: number) => v * 9 / 5 + 32 },
  { label: "Kelvin (K)",      toBase: (v: number) => v - 273.15,            fromBase: (v: number) => v + 273.15 },
  { label: "Rankine (°R)",    toBase: (v: number) => (v - 491.67) * 5 / 9, fromBase: (v: number) => (v + 273.15) * 9 / 5 },
];

export default function TemperatureConverter() {
  return <ConverterWidget title="Temperature Converter" icon="🌡️" units={UNITS} defaultFrom={100} defaultFromUnit={0} defaultToUnit={1} />;
}
