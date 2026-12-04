"use client";

import { useEffect, useState } from "react";

/* ---------- Intro (loader) state ---------- */
// Returns true once the first-visit loader has finished, so hero animations
// play *after* the loader instead of underneath it.
export function useIntroReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const intro = document.documentElement.dataset.intro;
    if (intro === "done" || intro === "skip") {
      setReady(true);
      return;
    }
    const onDone = () => setReady(true);
    window.addEventListener("intro:done", onDone);
    return () => window.removeEventListener("intro:done", onDone);
  }, []);
  return ready;
}

/* ---------- Motion preference ----------
   "full"    → every animation plays
   "reduced" → gentle mode (fades + character only). Defaults to the visitor's
               OS "reduce motion" setting; the navbar play/pause button switches it.
*/
export function getMotionMode() {
  if (typeof document === "undefined") return "full";
  return document.documentElement.dataset.motion === "reduced" ? "reduced" : "full";
}

export function setMotionMode(mode) {
  document.documentElement.dataset.motion = mode;
  try {
    localStorage.setItem("motion", mode);
  } catch {}
  window.dispatchEvent(new Event("motionchange"));
}

export function useMotionMode() {
  const [mode, setMode] = useState("full");
  useEffect(() => {
    setMode(getMotionMode());
    const onChange = () => setMode(getMotionMode());
    window.addEventListener("motionchange", onChange);
    return () => window.removeEventListener("motionchange", onChange);
  }, []);
  return mode;
}

/* ---------- Toasts ---------- */
export function toast(message) {
  window.dispatchEvent(new CustomEvent("toast", { detail: message }));
}

/* ---------- Confetti burst ---------- */
const CONFETTI_COLORS = ["#FF5B2E", "#FFC940", "#7C5CFF", "#2BD4A4", "#FF8FB1", "#3FA9F5"];

export function confetti(x = window.innerWidth / 2, y = window.innerHeight / 2, count = 90) {
  if (getMotionMode() === "reduced") return;
  const canvas = document.createElement("canvas");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  Object.assign(canvas.style, {
    position: "fixed",
    inset: "0",
    width: "100%",
    height: "100%",
    pointerEvents: "none",
    zIndex: "9999",
  });
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const parts = Array.from({ length: count }, () => {
    const angle = Math.random() * Math.PI * 2;
    const speed = 4 + Math.random() * 9;
    return {
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 6,
      size: 6 + Math.random() * 7,
      rot: Math.random() * 360,
      vr: (Math.random() - 0.5) * 18,
      color: CONFETTI_COLORS[(Math.random() * CONFETTI_COLORS.length) | 0],
      round: Math.random() > 0.6,
    };
  });

  const start = performance.now();
  const tick = (now) => {
    const t = now - start;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    parts.forEach((p) => {
      p.vy += 0.32;
      p.vx *= 0.985;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - t / 2600);
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      if (p.round) {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      }
      ctx.restore();
    });
    if (t < 2600) requestAnimationFrame(tick);
    else canvas.remove();
  };
  requestAnimationFrame(tick);
}

/* ---------- Shared easing ---------- */
export const EASE = [0.22, 1, 0.36, 1];
export const EASE_IN_OUT = [0.76, 0, 0.24, 1];
