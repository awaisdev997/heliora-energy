import { Resend } from "resend";
import { siteConfig } from "@/config/siteConfig";

/**
 * Email notifications via Resend.
 * Degrades gracefully: with no RESEND_API_KEY set (local dev), messages are
 * logged to the server console and the form still succeeds.
 */
interface EmailMessage {
  subject: string;
  text: string;
  replyTo?: string;
}

export async function sendNotificationEmail(message: EmailMessage): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM ?? `${siteConfig.name} <onboarding@resend.dev>`;
  const to = process.env.EMAIL_TO ?? siteConfig.contact.email;

  if (!apiKey) {
    console.info("[email:dev] Would send notification:", { to, from, ...message });
    return;
  }
  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to,
    subject: message.subject,
    text: message.text,
    replyTo: message.replyTo,
  });
  if (error) throw new Error(`Resend error: ${error.message}`);
}

export async function sendAutoReply(to: string, name: string, kind: string): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM ?? `${siteConfig.name} <onboarding@resend.dev>`;
  const subject = `Thanks for your ${kind} request — ${siteConfig.name}`;
  const text = [
    `Hi ${name},`,
    "",
    `Thanks for reaching out to ${siteConfig.name}. We've received your ${kind} request and a member of our team will get back to you within one business day.`,
    "",
    `If it's urgent, call us on ${siteConfig.contact.phone}.`,
    "",
    siteConfig.tagline,
    `— The ${siteConfig.name} team`,
  ].join("\n");

  if (!apiKey) {
    console.info("[email:dev] Would send auto-reply:", { to, from, subject, text });
    return;
  }
  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({ from, to, subject, text });
  if (error) throw new Error(`Resend error: ${error.message}`);
}
