import React from "react";
import Image from "next/image";

interface ShambhalaLogoProps {
  variant?: "ivory" | "charcoal" | "orange" | "olive-dual";
  className?: string;
}

const LOGO_SRC: Record<NonNullable<ShambhalaLogoProps["variant"]>, string> = {
  ivory: "/images/shambhala-logo-ivory.png",
  charcoal: "/images/shambhala-logo-dark.png",
  orange: "/images/shambhala-logo-orange.png",
  "olive-dual": "/images/shambhala-logo-ivory.png",
};

/**
 * Renders the official Shambhala Adventures custom wordmark.
 */
export function ShambhalaLogo({
  variant = "ivory",
  className = "h-8 w-auto",
}: ShambhalaLogoProps) {
  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <Image
        src={LOGO_SRC[variant]}
        alt="Shambhala Adventures"
        width={962}
        height={126}
        priority
        className="h-full w-auto object-contain"
      />
    </span>
  );
}
