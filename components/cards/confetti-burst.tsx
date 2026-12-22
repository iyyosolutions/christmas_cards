"use client";

import { useEffect } from "react";

type Piece = {
  kind: "rect" | "spiral";
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  rot: number;
  vr: number;
  flip: number;
  vf: number;
  color: string;
  back: string;
  sway: number;
  turns: number;
};

const PALETTE = [
  { color: "#9e2b2f", back: "#6f1d22" },
  { color: "#c4a15a", back: "#8d7038" },
  { color: "#1f5c45", back: "#143d2e" },
  { color: "#efe6d4", back: "#cfc3ad" },
  { color: "#7a3040", back: "#54202c" },
];

const BURST_VIBRATION = [140, 40, 220, 50, 320];

function buzz() {
  try {
    if (typeof navigator.vibrate !== "function") return false;
    navigator.vibrate(0);
    return navigator.vibrate(BURST_VIBRATION);
  } catch {
    return false;
  }
}

export function ConfettiBurst() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let buzzed = buzz();
    const unlock = () => {
      if (buzzed) return;
      buzzed = buzz();
      if (!buzzed) return;
      window.removeEventListener("pointerup", unlock, true);
      window.removeEventListener("touchend", unlock, true);
      window.removeEventListener("click", unlock, true);
    };
    window.addEventListener("pointerup", unlock, { capture: true });
    window.addEventListener("touchend", unlock, { capture: true });
    window.addEventListener("click", unlock, { capture: true });

    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText = "pointer-events:none;position:fixed;inset:0;z-index:80;width:100%;height:100%;";
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      canvas.remove();
      return () => {
        window.removeEventListener("pointerup", unlock, true);
        window.removeEventListener("touchend", unlock, true);
        window.removeEventListener("click", unlock, true);
      };
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = { w: window.innerWidth, h: window.innerHeight };

    const applySize = () => {
      size.w = window.innerWidth;
      size.h = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(size.w * dpr));
      canvas.height = Math.max(1, Math.floor(size.h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    applySize();

    const pieces: Piece[] = [];
    const cannons = [size.w * 0.18, size.w * 0.5, size.w * 0.82];

    cannons.forEach((originX, cannonIndex) => {
      for (let i = 0; i < 22; i++) {
        const tone = PALETTE[(i + cannonIndex) % PALETTE.length];
        const spiral = i % 3 === 0;
        pieces.push({
          kind: spiral ? "spiral" : "rect",
          x: originX + (Math.random() - 0.5) * 40,
          y: -18 - Math.random() * 28,
          vx: (Math.random() - 0.5) * (spiral ? 220 : 280),
          vy: spiral ? 22 + Math.random() * 36 : 36 + Math.random() * 54,
          w: spiral ? 2.4 + Math.random() * 0.7 : 7 + Math.random() * 3,
          h: spiral ? 58 + Math.random() * 34 : 13 + Math.random() * 6,
          rot: Math.random() * Math.PI,
          vr: (Math.random() - 0.5) * (spiral ? 2.2 : 3.4),
          flip: Math.random() * Math.PI * 2,
          vf: spiral ? 3.2 + Math.random() * 2.2 : 4.2 + Math.random() * 3.2,
          color: tone.color,
          back: tone.back,
          sway: Math.random() * Math.PI * 2,
          turns: spiral ? 4.4 + Math.random() * 1.8 : 0,
        });
      }
    });

    let raf = 0;
    let last = performance.now();
    const start = last;
    const duration = 4600;

    const tick = (now: number) => {
      const dt = Math.min(0.032, Math.max(0, (now - last) / 1000));
      last = now;
      const elapsed = now - start;
      const fade = elapsed > 3400 ? Math.max(0, 1 - (elapsed - 3400) / 1200) : 1;
      ctx.clearRect(0, 0, size.w, size.h);

      for (const p of pieces) {
        p.vy += (p.kind === "spiral" ? 118 : 168) * dt;
        p.vx *= 1 - 0.28 * dt;
        p.x += (p.vx + Math.sin(p.sway + elapsed / 320) * (p.kind === "spiral" ? 34 : 22)) * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        p.flip += p.vf * dt;
        if (p.y > size.h + 48) continue;

        const face = Math.cos(p.flip);
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = fade;
        ctx.strokeStyle = face >= 0 ? p.color : p.back;
        ctx.fillStyle = face >= 0 ? p.color : p.back;
        if (p.kind === "spiral") {
          const radius = 6.2 + Math.abs(face) * 2.8;
          ctx.lineWidth = p.w;
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.beginPath();
          for (let step = 0; step <= 40; step++) {
            const t = step / 40;
            const angle = t * p.turns * Math.PI * 2 + p.flip;
            const px = Math.cos(angle) * radius;
            const py = (t - 0.5) * p.h + Math.sin(angle) * radius * 0.28;
            if (step === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();
        } else {
          const width = Math.max(1.3, p.w * Math.abs(face));
          ctx.fillRect(-width / 2, -p.h / 2, width, p.h);
        }
        ctx.restore();
      }

      if (elapsed < duration) raf = requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, size.w, size.h);
    };

    raf = requestAnimationFrame(tick);
    window.addEventListener("resize", applySize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", applySize);
      window.removeEventListener("pointerup", unlock, true);
      window.removeEventListener("touchend", unlock, true);
      window.removeEventListener("click", unlock, true);
      canvas.remove();
    };
  }, []);

  return null;
}
