import type { Metadata } from "next";
import { Nav, Footer } from "@/components/Nav";
import { HeroBackground } from "@/components/Visuals";
import { BookingDetails } from "./BookingDetails";
import { publicConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "You're booked",
  robots: { index: false, follow: false },
};

export default function ThankYou() {
  return (
    <>
      <Nav minimal />
      <header className="hero" style={{ minHeight: "90vh" }}>
        <HeroBackground />
        <div className="wrap hero-inner" style={{ maxWidth: 660 }}>
          <p className="eyebrow">Payment received</p>
          <h1>
            You&apos;re in.
            <br />
            <span className="hl">Welcome, founder.</span>
          </h1>
          <p className="lead">Thanks for being one of our first 20 customers. Here&apos;s exactly what happens next.</p>
          <div style={{ textAlign: "left" }}>
            <BookingDetails contactEmail={publicConfig.contactEmail} />
          </div>
        </div>
      </header>
      <Footer />
    </>
  );
}
