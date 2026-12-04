"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import Icon from "@/components/Icon";
import { setMotionMode, useMotionMode } from "@/lib/effects";

/* Gentle mode turns transform animations into simple fades */
export function MotionProvider({ children }) {
  const mode = useMotionMode();
  return <MotionConfig reducedMotion={mode === "reduced" ? "always" : "never"}>{children}</MotionConfig>;
}

/* Play / pause button for animations (remembers the choice) */
export function MotionToggle() {
  const mode = useMotionMode();
  const full = mode === "full";
  return (
    <button
      className="theme-toggle motion-toggle"
      onClick={() => setMotionMode(full ? "reduced" : "full")}
      aria-label={full ? "Reduce animations" : "Turn on all animations"}
      title={full ? "Reduce animations" : "Turn on all animations"}
      aria-pressed={!full}
    >
      <Icon name={full ? "pause" : "play"} size={16} strokeWidth={2.5} />
    </button>
  );
}

/* Thin gradient bar at the very top showing scroll progress */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}

/* Floating back-to-top button with a circular progress ring */
export function BackToTop() {
  const { scrollY, scrollYProgress } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setShow(v > 700));
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          className="to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.6, opacity: 0 }}
          aria-label="Back to top"
        >
          <svg viewBox="0 0 52 52" className="to-top__ring" aria-hidden="true">
            <motion.circle cx="26" cy="26" r="23" pathLength="1" style={{ pathLength: scrollYProgress }} />
          </svg>
          <Icon name="arrow-up" size={18} strokeWidth={2.5} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/* Soft glow that follows the cursor inside cards (see SPOTLIGHT in globals.css) */
const SPOT_CARDS =
  ".stat-card, .service-card, .project-card, .stack-card, .info-card, .skill-group, .timeline__card, .edu-card, .cert-card, .contact-card, .value-card, .result-card, .facts-card, .tech-card, .faq-item";

export function Spotlight() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e) => {
      const card = e.target.closest?.(SPOT_CARDS);
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);
  return null;
}

/* Toast notifications — trigger with toast("message") from lib/effects */
export function Toaster() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    const onToast = (e) => {
      const id = Math.random().toString(36).slice(2);
      setItems((list) => [...list, { id, text: e.detail }]);
      setTimeout(() => setItems((list) => list.filter((t) => t.id !== id)), 2600);
    };
    window.addEventListener("toast", onToast);
    return () => window.removeEventListener("toast", onToast);
  }, []);
  return (
    <div className="toaster" aria-live="polite">
      <AnimatePresence>
        {items.map((t) => (
          <motion.div
            key={t.id}
            className="toast"
            layout
            initial={{ opacity: 0, y: 40, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
          >
            <Icon name="check" size={16} strokeWidth={3} /> {t.text}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
