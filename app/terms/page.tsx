import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import {
  CANCEL_POLICY, COMPANY_NAME, CONTACT_EMAIL, DELIVERY_CLIPS, DELIVERY_FULL_EPISODE, REFUND_POLICY,
  REQUEST_DEFINITION, UNLIMITED_POLICY,
} from "@/lib/config";

export const metadata: Metadata = {
  title: "Terms of service",
  description: "The terms for using Clipmate Studio's video editing service.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <LegalPage title="Terms of service" updated="December 17, 2026">
      <p>
        These terms cover the video editing service provided by {COMPANY_NAME}. By buying a plan, you agree to them.
        Questions? Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>

      <h2>What we do</h2>
      <p>
        You send us a podcast episode or long video. A human editor picks moments from it and cuts them into short
        vertical clips, with captions and your branding. Some plans also include a full episode edit, posting to
        YouTube Shorts, TikTok and Instagram Reels (LinkedIn on request), and a monthly report. What is included depends on the plan you buy.
      </p>

      <h2>Delivery</h2>
      <ul>
        <li>{DELIVERY_CLIPS}</li>
        <li>{DELIVERY_FULL_EPISODE}</li>
        <li>The clock starts when we have your episode and everything we need to start (for example, access to the file).</li>
        <li>Each short includes two revision rounds. Reply to the delivery email with your changes.</li>
      </ul>

      <h2>Payment</h2>
      <ul>
        <li>All payments are processed by Gumroad. Gumroad&apos;s own terms apply to the payment itself.</li>
        <li>The Pilot plan is a one-time payment.</li>
        <li>Growth and Scale are billed monthly. {CANCEL_POLICY} Cancelling stops the next charge; the request in progress is still delivered.</li>
        <li>Growth and Scale: {UNLIMITED_POLICY} {REQUEST_DEFINITION}</li>
      </ul>

      <h2>Refunds</h2>
      <p>
        {REFUND_POLICY} Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and we will refund the payment for
        that delivery through Gumroad.
      </p>

      <h2>Your content and ownership</h2>
      <ul>
        <li>You must own, or have permission to use, everything you send us, including music, footage and guests&apos; appearances.</li>
        <li>You own the final videos we deliver to you. You can use them anywhere, forever.</li>
        <li>We may show your work in our portfolio only with your permission.</li>
      </ul>

      <h2>Files and privacy</h2>
      <p>
        We delete raw footage 30 days after delivery. Read the <a href="/privacy">privacy policy</a> for how we handle
        your files and information.
      </p>

      <h2>What we don&apos;t promise</h2>
      <p>
        We promise quality, speed and consistency. We can&apos;t promise a specific number of views, followers or
        leads, because those depend on your audience and the platforms.
      </p>

      <h2>Liability</h2>
      <p>
        If something goes wrong, our total responsibility is limited to the amount you paid for the delivery in
        question. We are not responsible for losses caused by platforms, third-party services or content you supplied.
      </p>

      <h2>Changes</h2>
      <p>We may update these terms. If we make an important change, we will email active customers before it takes effect.</p>
    </LegalPage>
  );
}
