"use client";

import { useEffect, useRef } from "react";

type Props = {
  pixels: string;
};

export default function NormieCanvas({ pixels }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current || !pixels) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const pixelSize = 12;

    canvas.width = 40 * pixelSize;
    canvas.height = 40 * pixelSize;

    ctx.fillStyle = "#050505";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (let y = 0; y < 40; y++) {
      for (let x = 0; x < 40; x++) {
        const index = y * 40 + x;

        if (pixels[index] === "1") {
          ctx.fillStyle = "#f5f5f5";

          ctx.fillRect(
            x * pixelSize,
            y * pixelSize,
            pixelSize,
            pixelSize
          );
        }
      }
    }
  }, [pixels]);

  return (
    <div className="relative">
      <div className="absolute inset-0 bg-white/10 blur-3xl rounded-full" />

      <canvas
        ref={canvasRef}
        className="relative border border-neutral-800 shadow-[0_0_40px_rgba(255,255,255,0.08)]"
      />
    </div>
  );
}