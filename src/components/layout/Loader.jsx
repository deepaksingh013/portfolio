"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, animate, motion } from "framer-motion";
import { EASE_IN_OUT } from "@/lib/effects";

const GREETINGS = ["Hello", "नमस्ते", "Hola", "Bonjour", "Ciao", "こんにちは", "Hallo", "Hello"];

// First-visit intro: greetings in many languages + a 0→100 counter.
export default function Loader() {
  const [done, setDone] = useState(false);
  const [count, setCount] = useState(0);
  const [word, setWord] = useState(0);

  useEffect(() => {
    const html = document.documentElement;
    if (html.dataset.intro === "skip" || html.dataset.intro === "done") {
      setDone(true);
      return;
    }
    document.body.style.overflow = "hidden";
    const wordTimer = setInterval(() => setWord((w) => Math.min(w + 1, GREETINGS.length - 1)), 230);
    const controls = animate(0, 100, {
      duration: 1.9,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => {
        setTimeout(() => {
          html.dataset.intro = "done";
          try {
            sessionStorage.setItem("intro-seen", "1");
          } catch {}
          window.dispatchEvent(new Event("intro:done"));
          document.body.style.overflow = "";
          setDone(true);
        }, 200);
      },
    });
    return () => {
      clearInterval(wordTimer);
      controls.stop();
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="loader"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.9, ease: EASE_IN_OUT }}
        >
          <div className="loader__center">
            <AnimatePresence mode="wait">
              <motion.p
                key={word}
                className="loader__word"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.18 }}
              >
                <span className="loader__dot" />
                {GREETINGS[word]}
              </motion.p>
            </AnimatePresence>
          </div>
          <div className="loader__bottom">
            <span className="loader__count">{count}</span>
            <div className="loader__bar">
              <span style={{ transform: `scaleX(${count / 100})` }} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
