"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { navLinks, profile } from "@/data/portfolio";
import { EASE, EASE_IN_OUT } from "@/lib/effects";
import { mailHref, telHref, whatsappHref } from "@/lib/contact";
import { Magnetic } from "@/components/motion";
import Icon from "@/components/Icon";
import ThemeToggle from "./ThemeToggle";
import { MotionToggle } from "./Extras";

const clean = (p) => (p || "/").replace(/\/+$/, "") || "/";

export function isActive(pathname, href) {
  const p = clean(pathname);
  const h = clean(href);
  return h === "/" ? p === "/" : p === h || p.startsWith(h + "/");
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(latest > prev && latest > 240);
    setScrolled(latest > 24);
  });

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <motion.header
        className={`nav ${scrolled ? "is-scrolled" : ""}`}
        animate={{ y: hidden && !open ? -110 : 0 }}
        transition={{ duration: 0.45, ease: EASE }}
      >
        <div className="nav__inner">
          <Link href="/" className="nav__logo" aria-label="Home">
            <span className="nav__logo-mark">{profile.initials}</span>
            <span className="nav__logo-text">
              {profile.firstName.toLowerCase()}
              <span>.dev</span>
            </span>
          </Link>

          <nav className="nav__links" aria-label="Main">
            {navLinks.map((l) => {
              const active = isActive(pathname, l.href);
              return (
                <Link key={l.href} href={l.href} className={`nav__link ${active ? "is-active" : ""}`}>
                  {active && <motion.span layoutId="nav-pill" className="nav__pill" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
                  <span className="roll">
                    <span className="roll__a">{l.label}</span>
                    <span className="roll__b" aria-hidden="true">
                      {l.label}
                    </span>
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="nav__actions">
            <MotionToggle />
            <ThemeToggle />
            <Magnetic className="nav__cta">
              <Link href="/contact/" className="btn btn--primary btn--sm nav__hire">
                {profile.available && <span className="pulse-dot" />} Hire me <Icon name="arrow-up-right" size={16} />
              </Link>
            </Magnetic>
            <button
              className={`nav__burger ${open ? "is-open" : ""}`}
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 44px) 44px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
            transition={{ duration: 0.7, ease: EASE_IN_OUT }}
          >
            <nav className="mobile-menu__links">
              {navLinks.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 30 }}
                  transition={{ delay: 0.2 + i * 0.06, duration: 0.6, ease: EASE }}
                >
                  <Link href={l.href} className={`mobile-menu__link ${isActive(pathname, l.href) ? "is-active" : ""}`}>
                    <span className="mobile-menu__num">0{i + 1}</span>
                    {l.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div
              className="mobile-menu__footer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.6 }}
            >
              <p className="mobile-menu__label">
                <span className="pulse-dot" /> Let&apos;s talk · I reply {profile.responseTime}
              </p>
              <div className="mobile-menu__contact">
                <Link href="/contact/" className="btn btn--primary btn--lg mobile-menu__start">
                  Start a project <Icon name="arrow-right" size={18} />
                </Link>
                {whatsappHref() && (
                  <a href={whatsappHref()} target="_blank" rel="noreferrer" className="btn btn--whatsapp">
                    <Icon name="whatsapp" size={18} /> WhatsApp
                  </a>
                )}
                <a href={mailHref()} className="btn">
                  <Icon name="mail" size={18} /> Email
                </a>
                {telHref && (
                  <a href={telHref} className="btn">
                    <Icon name="phone" size={17} /> Call
                  </a>
                )}
              </div>
              {profile.socials.length > 0 && (
                <div className="mobile-menu__socials">
                  {profile.socials.map((s) => (
                    <a key={s.name} href={s.url} target="_blank" rel="noreferrer" aria-label={s.name}>
                      <Icon name={s.icon} size={20} />
                    </a>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
