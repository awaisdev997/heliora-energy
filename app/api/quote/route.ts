import { NextResponse } from "next/server";
import { quoteSchema } from "@/lib/validators";
import { sendAutoReply, sendNotificationEmail } from "@/lib/email";
import { clientIp, isRateLimited } from "@/lib/rate-limit";

export async function POST(request: Request) {
  if (isRateLimited(`quote:${clientIp(request)}`)) {
    return NextResponse.json(
      { error: "Too many requests — please wait a few minutes and try again." },
      { status: 429 },
    );
  }

  const formData = await request.formData().catch(() => null);
  if (!formData) {
    return NextResponse.json({ error: "Invalid submission." }, { status: 400 });
  }

  const raw = Object.fromEntries(
    [...formData.entries()].filter(([, v]) => typeof v === "string"),
  ) as Record<string, string>;

  // Honeypot: silently accept so bots don't learn they were caught.
  if (raw.companyWebsite) return NextResponse.json({ ok: true });

  const parsed = quoteSchema.safeParse({
    ...raw,
    consent: raw.consent === "true",
  });
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the form and try again.", issues: parsed.error.issues },
      { status: 422 },
    );
  }
  const values = parsed.data;

  const bill = formData.get("bill");
  const billNote =
    bill instanceof File && bill.size > 0
      ? `\nBill uploaded: ${bill.name} (${Math.round(bill.size / 1024)} KB) — ask the customer to re-send by email if you need the file.`
      : "";

  try {
    await sendNotificationEmail({
      subject: `New quote request — ${values.serviceType} (${values.name})`,
      replyTo: values.email,
      text: [
        `Service: ${values.serviceType}`,
        `Property: ${values.propertyType} · Roof: ${values.roofType}`,
        `Monthly bill: $${values.monthlyBill} · Timeline: ${values.timeline}`,
        "",
        `Name: ${values.name}`,
        `Email: ${values.email}`,
        `Phone: ${values.phone}`,
        `Postcode/ZIP: ${values.postcode}`,
        values.message ? `\nMessage:\n${values.message}` : "",
        billNote,
      ].join("\n"),
    });
    await sendAutoReply(values.email, values.name, "quote");
  } catch (error) {
    console.error("Quote email failed:", error);
    return NextResponse.json(
      { error: "We couldn't send your request just now — please call us instead." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
