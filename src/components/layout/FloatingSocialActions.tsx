import React from "react";
import Link from "next/link";
import { getWhatsAppUrl, siteConfig } from "@/config/site";

export function FloatingSocialActions() {
  const whatsAppUrl = getWhatsAppUrl(
    "Hi Shambhala Adventures, I would like to enquire about visiting Palghar."
  );
  const instagramUrl = siteConfig.social.instagram;

  return (
    <>
      {/* Floating Instagram (Bottom-Left) */}
      {instagramUrl ? (
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow Shambhala Adventures on Instagram"
          title="Instagram"
          className="group fixed bottom-5 left-4 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white shadow-[0_10px_28px_rgba(0,0,0,0.38)] ring-1 ring-white/20 transition-transform duration-200 hover:scale-110 sm:bottom-7 sm:left-7 sm:h-13 sm:w-13"
        >
          <InstagramIcon className="h-6 w-6" />
        </a>
      ) : (
        <Link
          href="/gallery"
          aria-label="View Shambhala Adventures Gallery (Instagram link not yet configured)"
          title="Instagram"
          className="group fixed bottom-5 left-4 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white shadow-[0_10px_28px_rgba(0,0,0,0.38)] ring-1 ring-white/20 transition-transform duration-200 hover:scale-110 sm:bottom-7 sm:left-7 sm:h-13 sm:w-13"
        >
          <InstagramIcon className="h-6 w-6" />
        </Link>
      )}

      {/* Floating WhatsApp (Bottom-Right) */}
      {whatsAppUrl && (
        <a
          href={whatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Shambhala Adventures on WhatsApp"
          title="WhatsApp"
          className="group fixed bottom-5 right-4 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(0,0,0,0.38)] ring-1 ring-white/20 transition-transform duration-200 hover:scale-110 sm:bottom-7 sm:right-7 sm:h-13 sm:w-13"
        >
          <WhatsAppIcon className="h-6 w-6" />
        </a>
      )}
    </>
  );
}

function InstagramIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function WhatsAppIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.96L0 24l6.31-1.65a11.87 11.87 0 0 0 5.75 1.47h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.44Zm-8.46 18.33h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.28c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 6.99c0 5.46-4.44 9.91-9.89 9.91Zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}
