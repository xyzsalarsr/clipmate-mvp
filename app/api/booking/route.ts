import { NextResponse } from "next/server";

const FIELDS = ["booking_id", "status", "package", "name", "email", "channel", "platform", "video", "notes"] as const;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  // Keep only known fields, as short strings.
  const booking: Record<string, string> = {};
  for (const key of FIELDS) booking[key] = String(body[key] ?? "").slice(0, 2000);

  if (!booking.name.trim() || !/^\S+@\S+\.\S+$/.test(booking.email)) {
    return NextResponse.json({ ok: false, error: "Name and a valid email are required" }, { status: 400 });
  }

  const payload = {
    ...booking,
    submitted_at: new Date().toISOString(),
    _subject:
      booking.status === "waitlist"
        ? `Waitlist: ${booking.name}`
        : `New booking ${booking.booking_id}: ${booking.name} (${booking.package})`,
  };

  const webhook = process.env.BOOKING_WEBHOOK_URL;
  if (!webhook) {
    console.log("[booking] BOOKING_WEBHOOK_URL not set; booking:", payload);
    return NextResponse.json({ ok: true, stored: false });
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    return NextResponse.json({ ok: true, stored: true });
  } catch (err) {
    console.error("[booking] failed to forward booking", err, payload);
    return NextResponse.json({ ok: false, error: "Could not save booking" }, { status: 502 });
  }
}
