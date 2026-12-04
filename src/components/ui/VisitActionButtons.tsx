"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Phone, ArrowUpRight, Info } from "lucide-react";
import { getPhoneHref, getWhatsAppUrl } from "@/config/site";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

interface VisitActionButtonsProps {
  message?: string;
  variant?: "default" | "compact";
  tone?: "dark" | "light";
  fullWidth?: boolean;
  className?: string;
}

/**
 * Renders live click-to-WhatsApp and click-to-call actions when verified credentials
 * are set in src/config/site.ts / env variables; otherwise guides visitors cleanly
 * to the live enquiry form with an honest configuration notice (never dead links or fake numbers).
 */
export function VisitActionButtons({
  message = "Hi Shambhala Adventures, I would like to enquire about visiting and booking activities in Palghar.",
  variant = "default",
  tone = "dark",
  fullWidth = false,
  className = "",
}: VisitActionButtonsProps) {
  const [notice, setNotice] = useState<string | null>(null);
  const whatsappUrl = getWhatsAppUrl(message);
  const phoneHref = getPhoneHref();
  const isLight = tone === "light";
  const secondaryBtnClass = isLight
    ? "border-charcoal/20 text-charcoal hover:border-orange hover:text-orange"
    : "border-sand/30 text-ivory hover:border-orange hover:text-orange";

  const btnPadding = variant === "compact" ? "px-3.5 py-2.5 text-[11px]" : "px-5 py-3 text-xs";
  const layoutClass = fullWidth
    ? "grid grid-cols-1 gap-3 sm:grid-cols-2"
    : "flex flex-wrap items-center gap-3";
  const itemWidthClass = fullWidth ? "w-full justify-center" : "";

  return (
    <div className={`space-y-3 ${className}`}>
      <div className={layoutClass}>
        {whatsappUrl ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 bg-[#25D366] font-bold uppercase tracking-[0.14em] text-charcoal transition-transform hover:-translate-y-0.5 ${itemWidthClass} ${btnPadding}`}
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            WhatsApp Enquiry
          </a>
        ) : (
          <button
            type="button"
            onClick={() =>
              setNotice(
                "Use the online enquiry form below and our team will reply on WhatsApp to confirm your booking."
              )
            }
            className={`inline-flex items-center gap-2 border border-sand/30 bg-olive/80 font-bold uppercase tracking-[0.14em] text-ivory transition-colors hover:border-orange cursor-pointer ${itemWidthClass} ${btnPadding}`}
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0 text-orange" />
            WhatsApp Enquiry
          </button>
        )}

        {phoneHref ? (
          <a
            href={phoneHref}
            className={`inline-flex items-center gap-2 border font-bold uppercase tracking-[0.14em] transition-colors ${secondaryBtnClass} ${itemWidthClass} ${btnPadding}`}
          >
            <Phone className="h-4 w-4 shrink-0" />
            Call Now
          </a>
        ) : (
          <button
            type="button"
            onClick={() =>
              setNotice(
                "Share your number in the Plan Your Visit form and our team will call you back shortly."
              )
            }
            className={`inline-flex items-center gap-2 border font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer ${secondaryBtnClass} ${itemWidthClass} ${btnPadding}`}
          >
            <Phone className={`h-4 w-4 shrink-0 ${isLight ? "text-olive" : "text-sand"}`} />
            Call Enquiry
          </button>
        )}
      </div>

      {notice && (
        <div
          role="status"
          className="flex flex-col gap-2 border border-orange/40 bg-charcoal-card p-3.5 text-xs text-ivory/85 sm:flex-row sm:items-center sm:justify-between"
        >
          <span className="flex items-start gap-2">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
            <span>{notice}</span>
          </span>
          <Link
            href="/contact#enquiry-form"
            className="inline-flex shrink-0 items-center gap-1 font-bold uppercase tracking-wider text-orange hover:underline"
          >
            Open Enquiry Form
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}
    </div>
  );
}
