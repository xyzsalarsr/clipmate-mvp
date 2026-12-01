import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { BookingDetails } from "./BookingDetails";
import { publicConfig } from "@/lib/config";

export const metadata: Metadata = { title: "You're booked — Clipmate" };

export default function ThankYou() {
  return (
    <>
      <Nav minimal />
      <header className="hero center" style={{ minHeight: "80vh" }}>
        <div className="wrap" style={{ maxWidth: 640 }}>
          <p className="eyebrow">Payment received</p>
          <h1>
            You&apos;re in. <span className="hl">Welcome, founder.</span>
          </h1>
          <p className="lead">Thanks for being one of our first 20 customers. Here&apos;s what happens next.</p>
          <BookingDetails contactEmail={publicConfig.contactEmail} />
        </div>
      </header>
    </>
  );
}
