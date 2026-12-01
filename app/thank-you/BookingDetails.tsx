"use client";

import { useEffect, useState } from "react";

type Booking = { booking_id: string; package: string; video?: string };

export function BookingDetails({ contactEmail }: { contactEmail: string }) {
  const [b, setB] = useState<Booking | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("clipmate_booking");
      if (raw) setB(JSON.parse(raw));
    } catch {}
  }, []);

  return (
    <>
      <div className="summary" style={{ textAlign: "left", marginTop: 28 }}>
        <div className="summary-row"><span>Booking ID</span><b>{b?.booking_id ?? "—"}</b></div>
        <div className="summary-row"><span>Package</span><span>{b?.package ?? "—"}</span></div>
        <div className="summary-row"><span>Delivery</span><span>3 business days after we get your video</span></div>
      </div>

      <div className="steps" style={{ gridTemplateColumns: "1fr", textAlign: "left", marginTop: 20 }}>
        <div className="step">
          <h3>Send your video</h3>
          {b?.video ? (
            <p>We already have your video link. Nothing else to do. We&apos;ll email you if anything is missing.</p>
          ) : (
            <p>
              Email your raw video link (Google Drive, Dropbox, WeTransfer) to{" "}
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a> with your booking ID in the subject.
            </p>
          )}
        </div>
        <div className="step"><h3>We edit</h3><p>Your editor gets to work. If we have a question, we&apos;ll email you.</p></div>
        <div className="step"><h3>You get it by email</h3><p>Reply to the delivery email if you&apos;d like one round of changes.</p></div>
      </div>
    </>
  );
}
