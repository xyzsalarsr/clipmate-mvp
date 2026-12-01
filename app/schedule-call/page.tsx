import type { Metadata } from "next";
import { Nav, Footer } from "@/components/Nav";
import { CalEmbed } from "@/components/CalEmbed";
import { CAL_URL } from "@/lib/config";

export const metadata: Metadata = { title: "Book a call | Clipmate" };

export default function ScheduleCall() {
  return (
    <>
      <Nav minimal />
      <section className="center" style={{ paddingTop: 56, paddingBottom: 64 }}>
        <div className="wrap">
          <p className="eyebrow">Let&apos;s talk content</p>
          <h1 style={{ fontSize: "clamp(34px, 5vw, 49px)" }}>
            A good partnership starts with
            <br />
            <span>a conversation.</span>
          </h1>
          <div style={{ marginTop: 40 }}>
            <CalEmbed />
          </div>
          <noscript>
            <a href={CAL_URL} className="btn btn-primary">Open the booking calendar</a>
          </noscript>
        </div>
      </section>
      <Footer />
    </>
  );
}
