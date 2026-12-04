"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimate } from "framer-motion";
import { profile } from "@/data/portfolio";
import { useIntroReady } from "@/lib/effects";

const INK = "#231F2E";
const EYES = [
  [170, 214],
  [230, 214],
];

const DEFAULT_LINES = [
  `Hi, I'm ${profile.name.split(" ")[0]}`,
  "Welcome to my portfolio",
  "I build fast, reliable web products",
  "Have a project in mind?",
  "Let's build something great",
];

/**
 * Animated cartoon version of you.
 * pose:  "wave" | "laptop" | "confused"
 * Colors come from profile.avatar in src/data/portfolio.js
 */
export default function Avatar({ pose = "wave", greeting = "Hi, welcome!", lines = DEFAULT_LINES, className = "" }) {
  const { skin, hair, shirt, glasses, beard } = profile.avatar;
  const svgRef = useRef(null);
  const headRef = useRef(null);
  const pupils = useRef([]);
  const lineIndex = useRef(0);
  const [scope, animate] = useAnimate();
  const [happy, setHappy] = useState(false);
  const [say, setSay] = useState(null);
  const ready = useIntroReady();
  const confused = pose === "confused";

  /* 👀 Eyes follow the cursor, head tilts toward it */
  useEffect(() => {
    let raf = 0;
    let mx = 0;
    let my = 0;
    const update = () => {
      raf = 0;
      const svg = svgRef.current;
      if (!svg) return;
      const r = svg.getBoundingClientRect();
      const sx = r.width / 420;
      const sy = r.height / 440;
      EYES.forEach(([cx, cy], i) => {
        const ex = r.left + (cx + 10) * sx;
        const ey = r.top + cy * sy;
        const dx = mx - ex;
        const dy = my - ey;
        const d = Math.hypot(dx, dy) || 1;
        const k = Math.min(d / 140, 1) * 5.5;
        pupils.current[i]?.setAttribute("transform", `translate(${((dx / d) * k).toFixed(2)} ${((dy / d) * k * 0.8).toFixed(2)})`);
      });
      const cx = r.left + r.width / 2;
      const tilt = Math.max(-1, Math.min(1, (mx - cx) / (window.innerWidth / 2))) * 5;
      headRef.current?.style.setProperty("--look", `${tilt.toFixed(2)}deg`);
    };
    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  /* 💬 Greet the visitor once the page is ready */
  useEffect(() => {
    if (!ready || !greeting) return;
    const t = setTimeout(() => setSay(greeting), 900);
    return () => clearTimeout(t);
  }, [ready, greeting]);

  /* Hide the speech bubble after a moment */
  useEffect(() => {
    if (!say) return;
    const t = setTimeout(() => setSay(null), 3000);
    return () => clearTimeout(t);
  }, [say]);

  const poke = () => {
    lineIndex.current = (lineIndex.current + 1) % lines.length;
    setSay(null);
    requestAnimationFrame(() => setSay(lines[lineIndex.current]));
    animate(scope.current, { y: [0, -12, 0] }, { duration: 0.55, ease: "easeOut" });
  };

  const mouth = happy ? "grin" : confused ? "confused" : say ? "talk" : "smile";

  return (
    <div
      className={`avatar avatar--${pose} ${happy ? "is-happy" : ""} ${className}`}
      onPointerEnter={() => setHappy(true)}
      onPointerLeave={() => setHappy(false)}
      onClick={poke}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), poke())}
      role="button"
      tabIndex={0}
      aria-label="Animated cartoon character — click to say hi"
      data-cursor="Say hi"
    >
      <div className="avatar__blob" aria-hidden="true" />
      <div className="avatar__ring" aria-hidden="true" />

      <motion.div ref={scope} className="avatar__figure">
        <svg ref={svgRef} viewBox="-10 0 420 440" className="avatar__svg" aria-hidden="true">
          <g strokeLinejoin="round" strokeLinecap="round">
            {/* ================= BODY ================= */}
            <g className="av-body">
              {/* neck */}
              <path d="M176 268 L176 338 Q200 352 224 338 L224 268 Z" fill={skin} stroke={INK} strokeWidth="2.2" />
              <path d="M177 288 Q200 312 223 288 L223 276 L177 276 Z" fill="#000" opacity=".14" />
              {/* hoodie */}
              <path
                d="M56 440 C58 384 96 346 160 334 Q200 356 240 334 C304 346 342 384 344 440 Z"
                fill={shirt}
                stroke={INK}
                strokeWidth="2.2"
              />
              <path d="M150 336 C160 372 240 372 250 336 C236 354 164 354 150 336 Z" fill="#000" opacity=".2" />
              <path d="M150 336 C160 372 240 372 250 336" fill="none" stroke={INK} strokeWidth="2.2" />
              {/* strings */}
              <path d="M187 362 L183 398" stroke="#fff" strokeWidth="4.5" />
              <path d="M213 362 L217 398" stroke="#fff" strokeWidth="4.5" />
              <circle cx="183" cy="402" r="4.5" fill="#fff" stroke={INK} strokeWidth="2" />
              <circle cx="217" cy="402" r="4.5" fill="#fff" stroke={INK} strokeWidth="2" />
              {/* pocket */}
              <path d="M134 440 Q140 414 168 412 L232 412 Q260 414 266 440" fill="none" stroke={INK} strokeWidth="2.2" opacity=".45" />
              {/* left arm hint */}
              <path d="M108 372 Q100 404 104 440" fill="none" stroke={INK} strokeWidth="2.2" opacity=".45" />
              {pose !== "wave" && (
                <path d="M292 372 Q300 404 296 440" fill="none" stroke={INK} strokeWidth="2.2" opacity=".45" />
              )}
            </g>

            {/* ================= LAPTOP ================= */}
            {pose === "laptop" && (
              <g className="av-laptop">
                <g className="av-typing">
                  <ellipse className="av-hand-l" cx="132" cy="354" rx="20" ry="14" fill={skin} stroke={INK} strokeWidth="2.2" />
                  <ellipse className="av-hand-r" cx="268" cy="354" rx="20" ry="14" fill={skin} stroke={INK} strokeWidth="2.2" />
                </g>
                <rect x="96" y="356" width="208" height="120" rx="14" fill="#ECEDF3" stroke={INK} strokeWidth="2.2" />
                <rect x="104" y="364" width="192" height="8" rx="4" fill="#000" opacity=".07" />
                <circle cx="200" cy="406" r="20" fill="#F5B544" stroke={INK} strokeWidth="2.2" />
                <path d="M193 400 L187 406 L193 412 M207 400 L213 406 L207 412" fill="none" stroke={INK} strokeWidth="2.2" />
                <rect x="244" y="420" width="38" height="20" rx="6" fill="#8C7DFF" stroke={INK} strokeWidth="1.8" transform="rotate(-10 263 430)" />
                <circle cx="130" cy="430" r="11" fill="#34D399" stroke={INK} strokeWidth="1.8" />
              </g>
            )}

            {/* ================= HEAD ================= */}
            <g className="av-head-look" ref={headRef}>
              <g className={`av-head-bob ${confused ? "av-head-tilt" : ""}`}>
                {/* ears */}
                <ellipse cx="122" cy="218" rx="15" ry="21" fill={skin} stroke={INK} strokeWidth="2.2" />
                <path d="M126 208 Q116 218 126 230" fill="none" stroke={INK} strokeWidth="1.8" opacity=".45" />
                <ellipse cx="278" cy="218" rx="15" ry="21" fill={skin} stroke={INK} strokeWidth="2.2" />
                <path d="M274 208 Q284 218 274 230" fill="none" stroke={INK} strokeWidth="1.8" opacity=".45" />

                {/* face */}
                <path
                  d="M120 202 C120 140 158 112 200 112 C242 112 280 140 280 202 C280 264 246 298 200 298 C154 298 120 264 120 202 Z"
                  fill={skin}
                  stroke={INK}
                  strokeWidth="2.2"
                />

                {/* beard (optional) */}
                {beard && (
                  <path
                    d="M124 222 C128 272 160 298 200 298 C240 298 272 272 276 222 C268 252 248 266 230 266 C216 256 184 256 170 266 C152 266 132 252 124 222 Z"
                    fill={hair}
                    stroke={INK}
                    strokeWidth="2.2"
                  />
                )}

                {/* hair */}
                <path
                  d="M116 200 C104 128 154 90 206 92 C260 94 300 132 284 200 C278 174 268 160 252 150 C240 166 206 172 178 164 C160 160 150 152 146 144 C134 158 122 178 116 200 Z"
                  fill={hair}
                  stroke={INK}
                  strokeWidth="2.2"
                />
                <path d="M166 104 C176 74 218 64 246 84 C230 80 214 86 206 98 Z" fill={hair} stroke={INK} strokeWidth="2.2" />
                <path d="M182 112 C200 100 226 100 242 112" fill="none" stroke="#fff" strokeOpacity=".22" strokeWidth="5" />

                {/* eyebrows */}
                <g className="av-brows" fill="none" stroke={hair} strokeWidth="6">
                  {confused ? (
                    <>
                      <path d="M152 192 Q168 188 186 192" />
                      <path d="M214 180 Q232 166 248 176" />
                    </>
                  ) : (
                    <>
                      <path d="M152 190 Q168 180 186 188" />
                      <path d="M214 188 Q232 180 248 190" />
                    </>
                  )}
                </g>

                {/* eyes */}
                <g className="av-eyes">
                  {EYES.map(([cx, cy], i) => (
                    <g key={cx} className="av-eye">
                      <ellipse cx={cx} cy={cy} rx="14" ry="16" fill="#fff" stroke={INK} strokeWidth="2.2" />
                      <g ref={(el) => (pupils.current[i] = el)}>
                        <circle cx={cx} cy={cy + 2} r="7.5" fill={INK} />
                        <circle cx={cx + 3} cy={cy - 2} r="2.6" fill="#fff" />
                      </g>
                    </g>
                  ))}
                </g>
                <g className="av-eyes-happy" fill="none" stroke={INK} strokeWidth="5">
                  <path d="M156 220 Q170 202 184 220" />
                  <path d="M216 220 Q230 202 244 220" />
                </g>

                {/* glasses (optional) */}
                {glasses && (
                  <g className="av-glasses" fill="none" stroke={INK} strokeWidth="4">
                    <circle cx="170" cy="214" r="24" fill="#fff" fillOpacity=".14" />
                    <circle cx="230" cy="214" r="24" fill="#fff" fillOpacity=".14" />
                    <path d="M194 212 Q200 205 206 212" />
                    <path d="M146 208 L124 200" />
                    <path d="M254 208 L276 200" />
                    <path d="M156 200 L163 194" stroke="#fff" strokeWidth="2.2" opacity=".8" />
                    <path d="M216 200 L223 194" stroke="#fff" strokeWidth="2.2" opacity=".8" />
                  </g>
                )}

                {/* nose */}
                <path d="M201 228 Q192 246 204 250" fill="none" stroke={INK} strokeWidth="2.2" />

                {/* cheeks */}
                <ellipse className="av-cheek" cx="146" cy="252" rx="13" ry="8" fill="#FF6B6B" opacity=".35" />
                <ellipse className="av-cheek" cx="254" cy="252" rx="13" ry="8" fill="#FF6B6B" opacity=".35" />

                {/* mouth */}
                {mouth === "smile" && <path d="M180 264 Q200 282 220 264" fill="none" stroke={INK} strokeWidth="4" />}
                {mouth === "confused" && <path d="M180 272 q6 -7 12 0 t12 0 t12 0" fill="none" stroke={INK} strokeWidth="4" />}
                {mouth === "talk" && (
                  <ellipse className="av-mouth-talk" cx="200" cy="270" rx="11" ry="9" fill="#7A1F2E" stroke={INK} strokeWidth="2.6" />
                )}
                {mouth === "grin" && (
                  <g>
                    <path d="M172 260 Q200 302 228 260 Z" fill="#7A1F2E" stroke={INK} strokeWidth="2.6" />
                    <path d="M177 262 Q200 268 223 262 L221 268 Q200 274 179 268 Z" fill="#fff" />
                    <path d="M188 283 Q200 274 212 283 Q206 290 200 290 Q194 290 188 283 Z" fill="#FF7A8A" />
                  </g>
                )}
              </g>
            </g>

            {/* ================= WAVING ARM ================= */}
            {pose === "wave" && (
              <g className="av-arm">
                <path d="M298 400 C328 370 350 332 350 292" fill="none" stroke={INK} strokeWidth="44.4" />
                <path d="M298 400 C328 370 350 332 350 292" fill="none" stroke={shirt} strokeWidth="40" />
                <path d="M331 300 L369 300" stroke={INK} strokeWidth="2.2" opacity=".5" />
                <g className="av-hand">
                  <rect x="331" y="224" width="11" height="34" rx="5.5" fill={skin} stroke={INK} strokeWidth="2.2" />
                  <rect x="343" y="214" width="11" height="40" rx="5.5" fill={skin} stroke={INK} strokeWidth="2.2" />
                  <rect x="355" y="218" width="11" height="38" rx="5.5" fill={skin} stroke={INK} strokeWidth="2.2" />
                  <rect x="367" y="230" width="10" height="28" rx="5" fill={skin} stroke={INK} strokeWidth="2.2" />
                  <ellipse cx="327" cy="266" rx="8" ry="15" transform="rotate(-38 327 266)" fill={skin} stroke={INK} strokeWidth="2.2" />
                  <rect x="329" y="242" width="50" height="46" rx="19" fill={skin} stroke={INK} strokeWidth="2.2" />
                </g>
              </g>
            )}
          </g>
        </svg>
      </motion.div>

      <AnimatePresence>
        {say && (
          <motion.div
            key={say}
            className="avatar__bubble"
            initial={{ opacity: 0, scale: 0.85, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -6 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {say}
          </motion.div>
        )}
      </AnimatePresence>

      {confused && (
        <div className="avatar__questions" aria-hidden="true">
          <span>?</span>
          <span>?</span>
          <span>?</span>
        </div>
      )}
    </div>
  );
}
