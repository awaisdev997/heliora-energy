import { NextResponse } from "next/server";
import { planRequestSchema } from "@/lib/validators";
import { sendAutoReply, sendNotificationEmail } from "@/lib/email";
import { clientIp, isRateLimited } from "@/lib/rate-limit";

export async function POST(request: Request) {
  if (isRateLimited(`maintenance:${clientIp(request)}`)) {
    return NextResponse.json(
      { error: "Too many requests — please wait a few minutes and try again." },
      { status: 429 },
    );
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid submission." }, { status: 400 });
  }

  if ((body as Record<string, unknown>).companyWebsite) {
    return NextResponse.json({ ok: true }); // honeypot
  }

  const parsed = planRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the form and try again.", issues: parsed.error.issues },
      { status: 422 },
    );
  }
  const values = parsed.data;

  try {
    await sendNotificationEmail({
      subject: `Maintenance plan request — ${values.plan} (${values.name})`,
      replyTo: values.email,
      text: [
        `Plan: ${values.plan} · Billing: ${values.billing}`,
        values.systemSizeKw ? `System size: ${values.systemSizeKw} kW` : "",
        values.installedBy ? `Installed by: ${values.installedBy}` : "",
        values.preferredDate ? `Preferred first visit: ${values.preferredDate}` : "",
        "",
        `Name: ${values.name}`,
        `Email: ${values.email}`,
        `Phone: ${values.phone}`,
        values.message ? `\nMessage:\n${values.message}` : "",
      ]
        .filter(Boolean)
        .join("\n"),
    });
    await sendAutoReply(values.email, values.name, "maintenance plan");
  } catch (error) {
    console.error("Maintenance email failed:", error);
    return NextResponse.json(
      { error: "We couldn't send your request just now — please call us instead." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
