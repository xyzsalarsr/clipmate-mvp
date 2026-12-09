import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { COMPANY_NAME, CONTACT_EMAIL, REFUND_POLICY } from "@/lib/config";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Clipmate Studio handles your files and personal information.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <LegalPage title="Privacy policy" updated="December 2, 2026">
      <p>
        {COMPANY_NAME} is a small video editing service. This page explains what we collect, why, and how long we keep
        it. If something is unclear, email us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li><b>Your details:</b> your name, email address, show or channel link and platform, which you give us when you send your episode.</li>
        <li><b>Your files:</b> the episodes, recordings, logos and brand assets you share with us, usually as a Google Drive, Dropbox or YouTube link.</li>
        <li><b>Your notes:</b> anything you tell us about your audience, style or deadlines.</li>
        <li><b>Payment records:</b> payments are handled by Gumroad. We see your name, email and what you bought. We never see or store your card details.</li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To edit your videos and deliver them to you.</li>
        <li>To contact you about your order, revisions and delivery.</li>
        <li>To match your submission with your Gumroad payment.</li>
      </ul>
      <p>We do not sell your information, and we do not use your footage to train AI models.</p>

      <h2>How long we keep your files</h2>
      <ul>
        <li>We delete your raw footage 30 days after delivery.</li>
        <li>We keep the final edited videos for up to 90 days so we can handle revisions and re-sends, then delete them unless you are on an active monthly plan.</li>
        <li>We keep order and payment records as long as the law requires for tax and accounting.</li>
      </ul>

      <h2>Who else sees your information</h2>
      <p>We only share what is needed to do the work:</p>
      <ul>
        <li><b>Our editors,</b> who work on your files under confidentiality.</li>
        <li><b>Gumroad,</b> which processes payments and refunds.</li>
        <li><b>Cal.com,</b> if you book a call with us.</li>
        <li><b>Telegram and our email provider,</b> which we use internally to receive your submissions.</li>
      </ul>

      <h2>Showing your work</h2>
      <p>We may show clips we made for you in our portfolio only with your permission. You can ask us to remove them at any time.</p>

      <h2>Your choices</h2>
      <p>
        You can ask us to see, correct or delete your information and files at any time. Email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and we will reply within 5 business days.
      </p>

      <h2>Refunds</h2>
      <p>{REFUND_POLICY} See our <a href="/terms">terms of service</a> for details.</p>
    </LegalPage>
  );
}
