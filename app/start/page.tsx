import type { Metadata } from "next";
import { Nav, Footer } from "@/components/Nav";
import { HeroBackground } from "@/components/Visuals";
import { IntakeForm } from "@/components/IntakeForm";
import { CONTACT_EMAIL, DELIVERY_CLIPS, DELIVERY_FULL_EPISODE } from "@/lib/config";

// Customers reach this page from the link in their Gumroad receipt.
export const metadata: Metadata = {
  title: "Send us your video",
  robots: { index: false, follow: false },
};

export default function Start() {
  return (
    <>
      <Nav minimal />
      <header className="hero">
        <HeroBackground />
        <div className="wrap hero-inner" style={{ maxWidth: 720 }}>
          <p className="eyebrow">Thanks for your order</p>
          <h1>
            You&apos;re in.
            <br />
            <span className="hl">Now send us your episode.</span>
          </h1>
          <p className="lead">
            Fill this in once. {DELIVERY_CLIPS} {DELIVERY_FULL_EPISODE} The clock starts as soon as we have your episode.
          </p>
          <div style={{ textAlign: "left", marginTop: 36 }}>
            <IntakeForm contactEmail={CONTACT_EMAIL} />
          </div>
        </div>
      </header>
      <Footer />
    </>
  );
}
