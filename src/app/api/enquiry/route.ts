import { NextResponse } from "next/server";

interface EnquiryPayload {
  fullName: string;
  phone: string;
  email?: string;
  visitDate: string;
  visitors: number;
  visitType: string;
  activities: string[];
  message?: string;
  website?: string; // Honeypot field
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<EnquiryPayload>;

    // Spam honeypot check
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json(
        { ok: false, error: "Invalid submission detected." },
        { status: 400 }
      );
    }

    const fullName = body.fullName?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const visitDate = body.visitDate?.trim() ?? "";
    const visitors = Number(body.visitors ?? 0);
    const visitType = body.visitType?.trim() ?? "";
    const activities = Array.isArray(body.activities) ? body.activities : [];
    const message = body.message?.trim() ?? "";

    const errors: Record<string, string> = {};
    if (fullName.length < 2) {
      errors.fullName = "Please enter your full name.";
    }
    if (!/^[+\d][\d\s-]{7,15}$/.test(phone)) {
      errors.phone = "Please enter a valid contact phone number.";
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "Please enter a valid email address.";
    }
    if (!visitDate) {
      errors.visitDate = "Please select a preferred visit date.";
    }
    if (!Number.isFinite(visitors) || visitors < 1 || visitors > 500) {
      errors.visitors = "Please enter a valid number of visitors (1–500).";
    }
    if (activities.length === 0) {
      errors.activities = "Please select at least one activity or Café & Garden.";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ ok: false, errors }, { status: 400 });
    }

    const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();

    if (!webhookUrl) {
      // Honest handling: do not pretend an email/CRM booking was dispatched if no endpoint is connected yet
      return NextResponse.json(
        {
          ok: true,
          mode: "placeholder",
          summary: {
            fullName,
            phone,
            email: email || undefined,
            visitDate,
            visitors,
            visitType,
            activities,
            message: message || undefined,
          },
          notice:
            "Enquiry validated. Copy your summary below or tap Send on WhatsApp to confirm your slot directly with our team.",
        },
        { status: 200 }
      );
    }

    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "shambhala-adventures-web",
        submittedAt: new Date().toISOString(),
        fullName,
        phone,
        email,
        visitDate,
        visitors,
        visitType,
        activities,
        message,
      }),
    });

    if (!upstream.ok) {
      return NextResponse.json(
        {
          ok: false,
          error: "Enquiry service is temporarily unavailable. Please try again shortly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      mode: "delivered",
      notice:
        "Thank you! Your visit enquiry has been submitted to the Shambhala Adventures team.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not process enquiry request." },
      { status: 400 }
    );
  }
}
