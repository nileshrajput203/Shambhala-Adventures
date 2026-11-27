import React from "react";

interface ShambhalaLogoProps {
  variant?: "ivory" | "charcoal" | "orange" | "olive-dual";
  className?: string;
  compact?: boolean;
}

/**
 * Custom vector recreation of the official Shambhala Adventures slanted geometric wordmark
 * and tracked sub-wordmark from the brand identity board.
 */
export function ShambhalaLogo({
  variant = "ivory",
  className = "h-10 w-auto",
  compact = false,
}: ShambhalaLogoProps) {
  const mainFill =
    variant === "charcoal"
      ? "#0B0B0B"
      : variant === "orange"
        ? "#F57C00"
        : "#F8F6EF";

  const subFill =
    variant === "charcoal"
      ? "#1F2A1F"
      : variant === "olive-dual" || variant === "orange"
        ? "#F57C00"
        : "#C9B28B";

  return (
    <span className={`inline-flex flex-col items-center select-none ${className}`}>
      <svg
        viewBox={compact ? "0 0 420 52" : "0 0 420 76"}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto"
        role="img"
        aria-label="Shambhala Adventures"
      >
        {/* Slanted geometric display wordmark matching the official brand sheet */}
        <g transform="skewX(-15) translate(16, 0)">
          <text
            x="0"
            y="40"
            fill={mainFill}
            fontFamily="var(--font-barlow-condensed), 'Arial Narrow', sans-serif"
            fontWeight="800"
            fontSize="48"
            letterSpacing="4.5"
          >
            SHAMBHALA
          </text>
        </g>
        {/* Tactical cut-line accent inspired by the slanted stencil geometry */}
        <path
          d="M14 45.5H402"
          stroke={subFill}
          strokeOpacity="0.32"
          strokeWidth="1"
        />
        {!compact && (
          <text
            x="210"
            y="67"
            textAnchor="middle"
            fill={subFill}
            fontFamily="var(--font-plus-jakarta), sans-serif"
            fontWeight="600"
            fontSize="13.5"
            letterSpacing="12.5"
          >
            ADVENTURES
          </text>
        )}
      </svg>
    </span>
  );
}
