import nodemailer from "nodemailer";

const configured = Boolean(process.env.SMTP_HOST && process.env.ENQUIRY_NOTIFY_TO);

export function mailConfigured(): boolean {
  return configured;
}

export async function sendNotification(subject: string, text: string): Promise<{ sent: boolean; error?: string }> {
  if (!configured) return { sent: false, error: "SMTP not configured" };
  try {
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
    });
    await transport.sendMail({
      from: process.env.SMTP_FROM || "Events by Emlen <noreply@eventsbyemlen.com>",
      to: process.env.ENQUIRY_NOTIFY_TO,
      subject,
      text,
    });
    return { sent: true };
  } catch (e) {
    return { sent: false, error: e instanceof Error ? e.message : "send failed" };
  }
}
