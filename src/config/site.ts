export interface SiteConfig {
  brandName: string;
  shortName: string;
  tagline: string;
  subTagline: string;
  domain: string;
  location: {
    landmark: string;
    city: string;
    state: string;
    country: string;
    fullAddress: string;
    regionServed: string[];
    coordinatesLabel: string;
    /** Set NEXT_PUBLIC_GOOGLE_MAPS_URL when verified */
    mapsUrl: string | null;
    /** Set NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL when verified */
    mapsEmbedUrl: string | null;
  };
  contact: {
    /** Set NEXT_PUBLIC_PHONE_NUMBER (e.g. +91XXXXXXXXXX) when verified */
    phone: string | null;
    phonePlaceholder: string;
    /** Set NEXT_PUBLIC_WHATSAPP_NUMBER (digits with country code, e.g. 91XXXXXXXXXX) when verified */
    whatsappNumber: string | null;
    whatsappPlaceholder: string;
    /** Set NEXT_PUBLIC_CONTACT_EMAIL when verified */
    email: string | null;
    emailPlaceholder: string;
    /** Set NEXT_PUBLIC_OPENING_HOURS when verified */
    openingHours: string | null;
    openingHoursPlaceholder: string;
  };
  integrations: {
    /** Optional webhook / CRM endpoint for /api/enquiry forwarding */
    enquiryWebhookConfigured: boolean;
    /** Set NEXT_PUBLIC_GOOGLE_REVIEWS_EMBED_URL or API key when Google Business Profile is live */
    googleReviewsConfigured: boolean;
    /** Set NEXT_PUBLIC_GA_MEASUREMENT_ID for Google Analytics 4 */
    gaMeasurementId: string | null;
  };
  social: {
    instagram: string | null;
    facebook: string | null;
    youtube: string | null;
  };
}

const cleanEnv = (value: string | undefined): string | null => {
  if (!value) return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
};

export const siteConfig: SiteConfig = {
  brandName: "Shambhala Adventures",
  shortName: "Shambhala",
  tagline: "More Than a Game. It's an Adventure.",
  subTagline: "Outdoor Paintball, Archery, Target Shooting & Cricket in Palghar.",
  domain: cleanEnv(process.env.NEXT_PUBLIC_SITE_URL) ?? "https://shambhala-adventures.com",
  location: {
    landmark: "Near Shambhala Farms",
    city: "Palghar",
    state: "Maharashtra",
    country: "India",
    fullAddress: "Near Shambhala Farms, Palghar, Maharashtra, India",
    regionServed: ["Palghar", "Mumbai", "Thane", "Vasai-Virar", "Boisar"],
    coordinatesLabel: "PALGHAR · MAHARASHTRA · NEAR SHAMBHALA FARMS",
    mapsUrl:
      cleanEnv(process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL) ??
      "https://maps.app.goo.gl/DjfR8N7P9ehE4iu97",
    mapsEmbedUrl: cleanEnv(process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL),
  },
  contact: {
    phone: cleanEnv(process.env.NEXT_PUBLIC_PHONE_NUMBER) ?? "+91 87664 43764",
    phonePlaceholder: "Call or WhatsApp +91 87664 43764",
    whatsappNumber: cleanEnv(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER) ?? "918766443764",
    whatsappPlaceholder: "Message us on WhatsApp at +91 87664 43764",
    email: cleanEnv(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
    emailPlaceholder: "Enquire via phone, WhatsApp, or the form",
    openingHours: cleanEnv(process.env.NEXT_PUBLIC_OPENING_HOURS),
    openingHoursPlaceholder: "Timings shared upon booking enquiry",
  },
  integrations: {
    enquiryWebhookConfigured: Boolean(cleanEnv(process.env.ENQUIRY_WEBHOOK_URL)),
    googleReviewsConfigured: Boolean(cleanEnv(process.env.NEXT_PUBLIC_GOOGLE_PLACE_ID)),
    gaMeasurementId: cleanEnv(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID),
  },
  social: {
    instagram:
      cleanEnv(process.env.NEXT_PUBLIC_INSTAGRAM_URL) ??
      "https://www.instagram.com/shambhala.adventures/",
    facebook: cleanEnv(process.env.NEXT_PUBLIC_FACEBOOK_URL),
    youtube: cleanEnv(process.env.NEXT_PUBLIC_YOUTUBE_URL),
  },
};

export function getWhatsAppUrl(prefilledMessage: string): string | null {
  if (!siteConfig.contact.whatsappNumber) return null;
  const digits = siteConfig.contact.whatsappNumber.replace(/[^\d]/g, "");
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(prefilledMessage)}`;
}

export function getPhoneHref(): string | null {
  if (!siteConfig.contact.phone) return null;
  const cleaned = siteConfig.contact.phone.replace(/[^\d+]/g, "");
  return cleaned ? `tel:${cleaned}` : null;
}
