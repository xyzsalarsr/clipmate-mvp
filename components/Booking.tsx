"use client";

import { createContext, useContext, useState, type FormEvent } from "react";
import { PACKAGES, PRICE, publicConfig, type PackageId } from "@/lib/config";

/* ---------- shared package selection (offer cards <-> form) ---------- */
type Ctx = { pkg: PackageId; setPkg: (p: PackageId) => void };
const PackageContext = createContext<Ctx | null>(null);

export function PackageProvider({ children }: { children: React.ReactNode }) {
  const [pkg, setPkg] = useState<PackageId>("podcast");
  return <PackageContext.Provider value={{ pkg, setPkg }}>{children}</PackageContext.Provider>;
}

function usePackage() {
  const ctx = useContext(PackageContext);
  if (!ctx) throw new Error("usePackage must be used inside <PackageProvider>");
  return ctx;
}

export function PickButton({ pkg, children }: { pkg: PackageId; children: React.ReactNode }) {
  const { setPkg } = usePackage();
  return (
    <a href="#book" className="btn btn-primary" onClick={() => setPkg(pkg)}>
      {children}
    </a>
  );
}

export function SummaryPackage() {
  const { pkg } = usePackage();
  return <span>{PACKAGES[pkg]}</span>;
}

/* ---------- booking form ---------- */
const newBookingId = () =>
  "CM-" +
  Date.now().toString(36).toUpperCase().slice(-5) +
  Math.random().toString(36).slice(2, 5).toUpperCase();

export function BookingForm({ soldOut }: { soldOut: boolean }) {
  const { pkg, setPkg } = usePackage();
  const [error, setError] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;

    const fail = (msg: string, name: string) => {
      setError(msg);
      (form.elements.namedItem(name) as HTMLElement | null)?.focus();
    };
    if (!data.name?.trim()) return fail("Please add your name.", "name");
    if (!/^\S+@\S+\.\S+$/.test(data.email || "")) return fail("Please add a valid email.", "email");
    if (!soldOut && data.agree !== "on") return fail("Please tick the box to continue.", "agree");

    const booking = {
      booking_id: newBookingId(),
      status: soldOut ? "waitlist" : "pending_payment",
      package: soldOut ? "-" : PACKAGES[pkg],
      name: data.name,
      email: data.email,
      channel: data.channel || "",
      platform: data.platform || "",
      video: data.video || "",
      notes: data.notes || "",
    };

    setState("sending");
    // Save booking server-side. Never block the payment on this.
    try {
      await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(booking),
      });
    } catch {}
    try {
      localStorage.setItem("clipmate_booking", JSON.stringify(booking));
    } catch {}

    if (soldOut) {
      setState("done");
      return;
    }

    // Gumroad keeps extra URL params on the sale, so `booking` + `package` show next to the order.
    const url = new URL(publicConfig.gumroad[pkg]);
    url.searchParams.set("wanted", "true");
    url.searchParams.set("booking", booking.booking_id);
    url.searchParams.set("package", pkg);
    window.location.href = url.toString();
  }

  const buttonLabel = soldOut
    ? state === "done"
      ? "You're on the list ✓"
      : state === "sending"
        ? "Saving…"
        : "Join the waitlist"
    : state === "sending"
      ? "Taking you to secure checkout…"
      : `Claim my spot · $${PRICE} →`;

  return (
    <form className="card" onSubmit={onSubmit} noValidate>
      {soldOut && (
        <div className="soldout">
          <h3>All 20 founding spots are taken 🎉</h3>
          <p style={{ color: "var(--muted)", margin: "6px 0 0" }}>
            Leave your email below and we&apos;ll tell you first when we open more.
          </p>
        </div>
      )}

      {!soldOut && (
        <fieldset className="fstep">
          <legend>
            <span>1</span>What do you need?
          </legend>
          <div className="choice-grid">
            {(
              [
                ["podcast", "1 podcast episode", "Full edit of up to 60 min, ready to publish."],
                ["shorts", "2 premium shorts", "Vertical clips with captions for Reels, TikTok and Shorts."],
              ] as const
            ).map(([id, title, desc]) => (
              <div className="choice" key={id}>
                <input
                  type="radio"
                  name="package"
                  id={`pkg-${id}`}
                  value={id}
                  checked={pkg === id}
                  onChange={() => setPkg(id)}
                />
                <label htmlFor={`pkg-${id}`}>
                  <b>{title}</b>
                  <small>{desc}</small>
                </label>
              </div>
            ))}
          </div>
        </fieldset>
      )}

      <fieldset className="fstep">
        <legend>
          <span>{soldOut ? 1 : 2}</span>About you
        </legend>
        <div className="field-row">
          <div className="field">
            <label htmlFor="name">Full name</label>
            <input id="name" name="name" autoComplete="name" required />
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" autoComplete="email" required />
          </div>
        </div>
        <div className="field-row">
          <div className="field">
            <label htmlFor="channel">
              Show / channel link <em>(optional)</em>
            </label>
            <input id="channel" name="channel" type="url" placeholder="https://youtube.com/@yourshow" />
          </div>
          <div className="field">
            <label htmlFor="platform">Main platform</label>
            <select id="platform" name="platform">
              <option>YouTube</option>
              <option>Spotify / Apple Podcasts</option>
              <option>Instagram</option>
              <option>TikTok</option>
              <option>LinkedIn</option>
              <option>Other</option>
            </select>
          </div>
        </div>
      </fieldset>

      {!soldOut && (
        <fieldset className="fstep">
          <legend>
            <span>3</span>Your video
          </legend>
          <div className="field">
            <label htmlFor="video">
              Link to your raw video <em>(you can also send it after paying)</em>
            </label>
            <input id="video" name="video" type="url" placeholder="Google Drive, Dropbox, WeTransfer or YouTube link" />
            <span className="hint">Make sure the link is set to “anyone with the link can view”.</span>
          </div>
          <div className="field">
            <label htmlFor="notes">
              Anything we should know? <em>(optional)</em>
            </label>
            <textarea
              id="notes"
              name="notes"
              placeholder="Brand colors, moments you love, style references, deadline…"
            />
          </div>
        </fieldset>
      )}

      {!soldOut && (
        <label className="agree">
          <input type="checkbox" name="agree" required /> I understand this is a one-time ${PRICE} founding offer
          and my edit is delivered by email within 3 business days after I send the video.
        </label>
      )}
      <p className="form-error" role="alert">
        {error}
      </p>
      <button type="submit" className="btn btn-primary btn-lg" disabled={state !== "idle"}>
        {buttonLabel}
      </button>
      {!soldOut && (
        <p className="form-note">You&apos;ll finish on Gumroad&apos;s secure checkout. Full refund if you don&apos;t love it.</p>
      )}
    </form>
  );
}
