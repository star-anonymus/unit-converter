"use client";
import { useId } from "react";

const ORANGE = "#e85d04";
const DARK   = "#7c2d12";
const AMBER  = "#fb923c";

export default function UnitConvertLogo({ size = 40, iconOnly = false }: { size?: number; iconOnly?: boolean }) {
  const id = useId().replace(/:/g, "");
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: size * 0.22 }}>
      <svg width={size} height={size} viewBox="0 0 44 44" fill="none">
        <defs>
          <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={ORANGE} />
            <stop offset="100%" stopColor="#c2410c" />
          </linearGradient>
        </defs>
        {/* Rounded square background */}
        <rect x="2" y="2" width="40" height="40" rx="10" fill={`url(#${id}-bg)`} />
        {/* Left arrow — pointing left (outward) */}
        <path d="M 18 14 L 10 22 L 18 30" stroke="white" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <line x1="10" y1="22" x2="24" y2="22" stroke="white" strokeWidth="2.8" strokeLinecap="round" />
        {/* Right arrow — pointing right (outward) */}
        <path d="M 26 14 L 34 22 L 26 30" stroke={AMBER} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <line x1="20" y1="22" x2="34" y2="22" stroke={AMBER} strokeWidth="2.8" strokeLinecap="round" />
      </svg>
      {!iconOnly && (
        <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
          <div style={{ display: "flex", alignItems: "baseline" }}>
            <span style={{ fontSize: size * 0.44, fontWeight: 900, letterSpacing: "-0.02em", color: ORANGE }}>Unit</span>
            <span style={{ fontSize: size * 0.44, fontWeight: 900, letterSpacing: "-0.02em", color: DARK }}>Convert</span>
          </div>
          <span style={{ fontSize: size * 0.17, fontWeight: 700, letterSpacing: "0.14em", color: ORANGE, textTransform: "uppercase" as const, marginTop: 1 }}>Free Converter</span>
        </div>
      )}
    </div>
  );
}
