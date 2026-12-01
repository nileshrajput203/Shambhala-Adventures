"use client";

import React from "react";
import { useComingSoonModal } from "@/components/ui/ComingSoonModalContext";

interface EnquireTriggerButtonProps {
  activity?: string;
  source?: string;
  className?: string;
  dataCursor?: string;
  ariaLabel?: string;
  children: React.ReactNode;
}

export function EnquireTriggerButton({
  activity,
  source,
  className = "",
  dataCursor,
  ariaLabel,
  children,
}: EnquireTriggerButtonProps) {
  const { openComingSoon } = useComingSoonModal();

  return (
    <button
      type="button"
      data-cursor={dataCursor}
      aria-label={ariaLabel}
      onClick={() => openComingSoon({ activity, source })}
      className={`cursor-pointer ${className}`}
    >
      {children}
    </button>
  );
}
