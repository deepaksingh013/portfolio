"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useMotionMode } from "@/lib/effects";

// Custom cursor: a dot + a springy ring that grows over links and shows labels.
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState("default");
  const [label, setLabel] = useState("");
  const [down, setDown] = useState(false);
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 380, damping: 32, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 380, damping: 32, mass: 0.6 });

  const mode = useMotionMode();

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine || mode === "reduced") {
      setEnabled(false);
      return;
    }
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");

    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const over = (e) => {
      const el = e.target.closest?.("[data-cursor], a, button, input, textarea, select, label, [role='button']");
      if (!el) {
        setVariant("default");
        setLabel("");
        return;
      }
      const text = el.getAttribute("data-cursor");
      if (el.matches("input, textarea")) {
        setVariant("text");
        setLabel("");
      } else if (text) {
        setVariant("label");
        setLabel(text);
      } else {
        setVariant("hover");
        setLabel("");
      }
    };
    const leave = () => setVisible(false);
    const pressed = () => setDown(true);
    const released = () => setDown(false);

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over);
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", pressed);
    window.addEventListener("pointerup", released);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", pressed);
      window.removeEventListener("pointerup", released);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [x, y, mode]);

  if (!enabled) return null;

  return (
    <div className={`cursor ${visible ? "is-visible" : ""} ${down ? "is-down" : ""}`} aria-hidden="true">
      <motion.div className="cursor__dot" style={{ x, y }} />
      <motion.div className={`cursor__ring is-${variant}`} style={{ x: sx, y: sy }}>
        <span className="cursor__circle">
          <span className="cursor__label">{label}</span>
        </span>
      </motion.div>
    </div>
  );
}
