"use client";

import { useEffect, useRef, useState } from "react";
import { celebrate } from "@/lib/celebrate";

const SIZE = 160;
const FOIL: [number, string][] = [
  [0, "#610B14"],
  [0.15, "#efe3cf"],
  [0.3, "#b49a72"],
  [0.5, "#610B14"],
  [0.65, "#fff5df"],
  [0.8, "#d2c1a5"],
  [1, "#610B14"],
];

function ScratchCard({ text, onDone }: { text: string; onDone: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const ctx = canvas.current!.getContext("2d", { willReadFrequently: true })!;
    const foil = ctx.createConicGradient
      ? ctx.createConicGradient(0, SIZE / 2, SIZE / 2)
      : ctx.createLinearGradient(0, 0, SIZE, SIZE);
    FOIL.forEach(([at, color]) => foil.addColorStop(at, color));
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = foil;
    ctx.fillRect(0, 0, SIZE, SIZE);
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineWidth = 34;
  }, []);

  const point = (e: React.PointerEvent) => {
    const r = canvas.current!.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * SIZE,
      y: ((e.clientY - r.top) / r.height) * SIZE,
    };
  };

  const scratch = (e: React.PointerEvent) => {
    if (!last.current || done) return;
    const ctx = canvas.current!.getContext("2d")!;
    const to = point(e);
    ctx.beginPath();
    ctx.moveTo(last.current.x, last.current.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
    last.current = to;

    // Sample every 4th pixel; reveal fully once a fifth of the foil is gone.
    const { data } = ctx.getImageData(0, 0, SIZE, SIZE);
    let clear = 0;
    for (let i = 3; i < data.length; i += 16) if (data[i] < 50) clear++;
    if (clear / (data.length / 16) > 0.2) {
      last.current = null;
      setDone(true);
      onDone();
    }
  };

  const stop = () => {
    last.current = null;
  };

  return (
    <div className={`scratch-card ${done ? "done" : ""}`}>
      <span className="scratch-date">{text}</span>
      <canvas
        ref={canvas}
        width={SIZE}
        height={SIZE}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          last.current = point(e);
        }}
        onPointerMove={scratch}
        onPointerUp={stop}
        onPointerCancel={stop}
      />
    </div>
  );
}

export default function ScratchDate({ parts, label }: { parts: string[]; label: string }) {
  const container = useRef<HTMLDivElement>(null);
  const revealed = useRef(0);

  const onDone = () => {
    revealed.current += 1;
    if (revealed.current === parts.length) celebrate(container.current!, 200, 120);
  };

  return (
    <div ref={container} className="scratch-container" role="img" aria-label={label}>
      {parts.map((text) => (
        <ScratchCard key={text} text={text} onDone={onDone} />
      ))}
    </div>
  );
}
