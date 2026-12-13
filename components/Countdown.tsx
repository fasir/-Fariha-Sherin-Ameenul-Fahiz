"use client";

import { useEffect, useState } from "react";

export default function Countdown({ target }: { target: number }) {
  const [left, setLeft] = useState(0);

  useEffect(() => {
    const tick = () => setLeft(Math.max(0, Math.floor((target - Date.now()) / 1000)));
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [target]);

  const units: [string, number][] = [
    ["Days", Math.floor(left / 86400)],
    ["Hours", Math.floor(left / 3600) % 24],
    ["Minutes", Math.floor(left / 60) % 60],
    ["Secs", left % 60],
  ];

  return (
    <div className="timer">
      {units.map(([label, value]) => (
        <div key={label}>
          <span>{String(value).padStart(2, "0")}</span>
          <p>{label}</p>
        </div>
      ))}
    </div>
  );
}
