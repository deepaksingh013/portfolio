"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { navLinks } from "@/data/portfolio";

// Re-mounts on every navigation → plays a curtain-wipe page transition.
function labelFor(pathname) {
  const clean = (pathname || "/").replace(/\/+$/, "") || "/";
  if (clean.startsWith("/projects/")) return "Case study";
  const match = navLinks.find((l) => (l.href.replace(/\/+$/, "") || "/") === clean);
  return match ? match.label : "Hello";
}

export default function Template({ children }) {
  const pathname = usePathname();
  return (
    <>
      <motion.div
        className="curtain"
        aria-hidden="true"
        initial={{ y: "0%" }}
        animate={{ y: "-100%" }}
        transition={{ duration: 0.85, delay: 0.25, ease: [0.76, 0, 0.24, 1] }}
      >
        <motion.span
          className="curtain__label"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: [0, 1, 1, 0], y: [20, 0, 0, -20] }}
          transition={{ duration: 0.7, times: [0, 0.3, 0.7, 1] }}
        >
          <span className="curtain__dot" />
          {labelFor(pathname)}
        </motion.span>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </>
  );
}
