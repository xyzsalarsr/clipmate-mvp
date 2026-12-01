"use client";

import { useState, type FormEvent } from "react";

export function IntakeForm({ contactEmail }: { contactEmail: string }) {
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
    if (!/^\S+@\S+\.\S+$/.test(data.email || "")) return fail("Please add the email you used on Gumroad.", "email");
    if (!/^https?:\/\/\S+/i.test(data.video || "")) return fail("Please paste a link to your video (starting with https://).", "video");

    setState("sending");
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setState("done");
    } catch {
      setState("idle");
      setError(`Something went wrong. Please email your video link to ${contactEmail}.`);
    }
  }

  if (state === "done") {
    return (
      <div className="card" style={{ textAlign: "center" }}>
        <h3 style={{ fontSize: 24 }}>Got it. Your editor is on it.</h3>
        <p style={{ color: "var(--muted)", margin: "10px 0 0" }}>
          We&apos;ll match this with your Gumroad order and email you within 3 business days. Questions? Write to{" "}
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
        </p>
      </div>
    );
  }

  return (
    <form className="card" onSubmit={onSubmit} noValidate>
      <fieldset className="fstep">
        <legend><span>1</span>About you</legend>
        <div className="field-row">
          <div className="field">
            <label htmlFor="name">Full name</label>
            <input id="name" name="name" autoComplete="name" required />
          </div>
          <div className="field">
            <label htmlFor="email">Email you used on Gumroad</label>
            <input id="email" name="email" type="email" autoComplete="email" required />
          </div>
        </div>
        <div className="field-row">
          <div className="field">
            <label htmlFor="channel">Show / channel link <em>(optional)</em></label>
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

      <fieldset className="fstep">
        <legend><span>2</span>Your video</legend>
        <div className="field">
          <label htmlFor="video">Link to your raw video</label>
          <input id="video" name="video" type="url" required placeholder="Google Drive, Dropbox, WeTransfer or YouTube link" />
          <span className="hint">Make sure the link is set to &ldquo;anyone with the link can view&rdquo;.</span>
        </div>
        <div className="field">
          <label htmlFor="notes">Anything we should know? <em>(optional)</em></label>
          <textarea id="notes" name="notes" placeholder="Brand colors, moments you love, style references, deadline…" />
        </div>
      </fieldset>

      <p className="form-error" role="alert">{error}</p>
      <button type="submit" className="btn btn-primary btn-lg" disabled={state !== "idle"}>
        {state === "sending" ? "Sending…" : "Send my video"}
      </button>
    </form>
  );
}
