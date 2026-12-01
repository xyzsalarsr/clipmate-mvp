import { NextResponse } from "next/server";
import { escapeHtml, sendTelegram, telegramConfigured } from "@/lib/telegram";

// Details a customer sends from /start after paying on Gumroad.
const FIELDS = ["name", "email", "channel", "platform", "video", "notes"] as const;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  // Keep only known fields, as short strings.
  const d: Record<string, string> = {};
  for (const key of FIELDS) d[key] = String(body[key] ?? "").trim().slice(0, 2000);

  if (!d.name || !/^\S+@\S+\.\S+$/.test(d.email) || !/^https?:\/\/\S+/i.test(d.video)) {
    return NextResponse.json({ ok: false, error: "Name, email and a video link are required" }, { status: 400 });
  }

  const submittedAt = new Date().toISOString();
  const deliveries: Promise<unknown>[] = [];

  // 1) Telegram group
  if (telegramConfigured()) {
    const line = (label: string, value: string) => (value ? `<b>${label}:</b> ${escapeHtml(value)}\n` : "");
    const html =
      `🎬 <b>New video submitted</b>\n\n` +
      line("Name", d.name) +
      line("Email", d.email) +
      line("Video", d.video) +
      line("Channel", d.channel) +
      line("Platform", d.platform) +
      line("Notes", d.notes) +
      `\n⚠️ Check Gumroad for a payment from <code>${escapeHtml(d.email)}</code> before starting.`;
    deliveries.push(sendTelegram(html));
  }

  // 2) Optional extra webhook (e.g. Formspree)
  const webhook = process.env.BOOKING_WEBHOOK_URL;
  if (webhook) {
    deliveries.push(
      fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...d, submitted_at: submittedAt, _subject: `New video: ${d.name} (${d.email})` }),
      }).then((r) => {
        if (!r.ok) throw new Error(`Webhook responded ${r.status}`);
      })
    );
  }

  if (!deliveries.length) {
    console.log("[intake] no TELEGRAM_BOT_TOKEN or BOOKING_WEBHOOK_URL set; submission:", { ...d, submittedAt });
    return NextResponse.json({ ok: true, stored: false });
  }

  const results = await Promise.allSettled(deliveries);
  const failed = results.filter((r): r is PromiseRejectedResult => r.status === "rejected");
  failed.forEach((f) => console.error("[intake] delivery failed:", f.reason, d));

  if (failed.length === results.length) {
    return NextResponse.json({ ok: false, error: "Could not save your details" }, { status: 502 });
  }
  return NextResponse.json({ ok: true, stored: true });
}
