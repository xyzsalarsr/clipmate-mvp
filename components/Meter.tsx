"use client";

import { useEffect, useState } from "react";

export function Meter({ taken, total }: { taken: number; total: number }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const id = requestAnimationFrame(() => setWidth(Math.min(100, (taken / total) * 100)));
    return () => cancelAnimationFrame(id);
  }, [taken, total]);

  return (
    <div className="meter" aria-hidden="true">
      <div className="meter-bar">
        <div className="meter-fill" style={{ width: `${width}%` }} />
      </div>
      <div className="meter-label">
        <span>{taken} booked</span>
        <span>{total} spots only</span>
      </div>
    </div>
  );
}
