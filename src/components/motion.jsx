"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { EASE } from "@/lib/effects";

/* ------------------------------------------------------------------
   Reveal — fades/slides children in when they scroll into view
------------------------------------------------------------------- */
export function Reveal({ children, delay = 0, y = 40, x = 0, scale = 1, className, as = "div", amount = 0.2, ...rest }) {
  const Comp = motion[as] ?? motion.div;
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y, x, scale }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

/* ------------------------------------------------------------------
   Stagger + StaggerItem — children appear one after another
------------------------------------------------------------------- */
export function Stagger({ children, className, stagger = 0.1, delay = 0, as = "div", amount = 0.15, ...rest }) {
  const Comp = motion[as] ?? motion.div;
  return (
    <Comp
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

export const itemVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: EASE } },
};

export function StaggerItem({ children, className, as = "div", variants = itemVariants, ...rest }) {
  const Comp = motion[as] ?? motion.div;
  return (
    <Comp className={className} variants={variants} {...rest}>
      {children}
    </Comp>
  );
}

/* ------------------------------------------------------------------
   SplitText — letters slide up out of a mask
   inView: animate when scrolled into view (else animate on mount / when `play` is true)
------------------------------------------------------------------- */
export function SplitText({ text, className = "", delay = 0, stagger = 0.028, inView = false, play = true, as = "span", accent = [] }) {
  const Comp = motion[as] ?? motion.span;
  const words = text.split(" ");
  const accentWords = new Set((Array.isArray(accent) ? accent : [accent]).filter(Boolean));
  const trigger = inView
    ? { whileInView: "show", viewport: { once: true, amount: 0.6 } }
    : { animate: play ? "show" : "hidden" };
  return (
    <Comp
      className={`split ${className}`}
      aria-label={text}
      initial="hidden"
      {...trigger}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {words.map((word, wi) => (
        <Fragment key={wi}>
          <span className={`split__word ${accentWords.has(word) ? "split__word--accent" : ""}`} aria-hidden="true">
            {Array.from(word).map((ch, ci) => (
              <span className="split__mask" key={ci}>
                <motion.span
                  className="split__char"
                  variants={{
                    hidden: { y: "110%" },
                    show: { y: "0%", transition: { duration: 0.85, ease: EASE } },
                  }}
                >
                  {ch}
                </motion.span>
              </span>
            ))}
          </span>
          {wi < words.length - 1 && " "}
        </Fragment>
      ))}
    </Comp>
  );
}

/* ------------------------------------------------------------------
   Typewriter — types & deletes a list of words
------------------------------------------------------------------- */
export function Typewriter({ words, typeSpeed = 75, deleteSpeed = 40, pause = 1700 }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    let t;
    if (!deleting && text === word) {
      t = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      t = setTimeout(() => {
        setDeleting(false);
        setIndex((v) => v + 1);
      }, 250);
    } else {
      t = setTimeout(
        () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        deleting ? deleteSpeed : typeSpeed
      );
    }
    return () => clearTimeout(t);
  }, [text, deleting, index, words, typeSpeed, deleteSpeed, pause]);

  return (
    <span className="typewriter">
      <span className="typewriter__text">{text}</span>
      <span className="typewriter__caret" aria-hidden="true" />
    </span>
  );
}

/* ------------------------------------------------------------------
   Magnetic — element gently follows the cursor
------------------------------------------------------------------- */
export function Magnetic({ children, strength = 0.35, className = "" }) {
  const ref = useRef(null);
  const x = useSpring(0, { stiffness: 220, damping: 14, mass: 0.4 });
  const y = useSpring(0, { stiffness: 220, damping: 14, mass: 0.4 });
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.div ref={ref} className={`magnetic ${className}`} style={{ x, y }} onPointerMove={onMove} onPointerLeave={reset}>
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------
   TiltCard — 3D tilt + glare following the cursor
------------------------------------------------------------------- */
export function TiltCard({ children, className = "", max = 8, style, ...rest }) {
  const ref = useRef(null);
  const rx = useSpring(0, { stiffness: 160, damping: 16 });
  const ry = useSpring(0, { stiffness: 160, damping: 16 });
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const glare = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,.38), transparent 55%)`;

  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * max * 2);
    rx.set(-(py - 0.5) * max * 2);
    gx.set(px * 100);
    gy.set(py * 100);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={`tilt ${className}`}
      style={{ ...style, rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      onPointerMove={onMove}
      onPointerLeave={reset}
      {...rest}
    >
      {children}
      <motion.div className="tilt__glare" style={{ background: glare }} aria-hidden="true" />
    </motion.div>
  );
}

/* ------------------------------------------------------------------
   Counter — counts up when visible
------------------------------------------------------------------- */
export function Counter({ value, suffix = "", prefix = "", duration = 2.2 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(0);
  const decimals = Number.isInteger(value) ? 0 : 1;

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, { duration, ease: [0.16, 1, 0.3, 1], onUpdate: setDisplay });
    return () => controls.stop();
  }, [inView, value, duration]);

  return (
    <span ref={ref} className="counter">
      {prefix}
      {display.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

/* ------------------------------------------------------------------
   Marquee — infinite scrolling ribbon
------------------------------------------------------------------- */
export function Marquee({ items, reverse = false, speed = 32, className = "", separator = "•" }) {
  return (
    <div className={`marquee ${reverse ? "marquee--reverse" : ""} ${className}`} style={{ "--speed": `${speed}s` }}>
      <div className="marquee__track">
        {[0, 1].map((k) => (
          <div className="marquee__group" aria-hidden={k === 1} key={k}>
            {items.map((item, i) => (
              <span className="marquee__item" key={i}>
                {item}
                <span className="marquee__sep">{separator}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------
   ScrollText — paragraph lights up word by word as you scroll
------------------------------------------------------------------- */
export function ScrollText({ text, className = "" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={`scroll-text ${className}`}>
      {words.map((w, i) => (
        <ScrollWord key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </ScrollWord>
      ))}
    </p>
  );
}

function ScrollWord({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className="scroll-text__word">
      {children}{" "}
    </motion.span>
  );
}

/* ------------------------------------------------------------------
   DrawLine — SVG scribble that draws itself
------------------------------------------------------------------- */
export function Scribble({ className = "", delay = 0.6, play = true, color = "var(--accent)" }) {
  return (
    <svg className={`scribble ${className}`} viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
      <motion.path
        d="M3 15 C 60 4, 120 4, 170 12 S 260 20, 297 7"
        fill="none"
        stroke={color}
        strokeWidth="6"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: play ? 1 : 0 }}
        transition={{ duration: 1.1, delay, ease: EASE }}
      />
    </svg>
  );
}
