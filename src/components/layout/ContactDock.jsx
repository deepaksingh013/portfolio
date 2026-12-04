"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { guarantees, profile } from "@/data/portfolio";
import { EASE, useIntroReady } from "@/lib/effects";
import { copyEmail, mailHref, telHref, whatsappHref } from "@/lib/contact";
import Icon from "@/components/Icon";

/* Floating "Let's talk" button (bottom-right on every page). Opens a small
   panel with one-tap WhatsApp, email and call options. */
export default function ContactDock() {
  const pathname = usePathname() || "/";
  const ready = useIntroReady();
  const [open, setOpen] = useState(false);
  const [nudge, setNudge] = useState(false);
  const [copied, setCopied] = useState(false);
  const [footerInView, setFooterInView] = useState(false);
  const root = useRef(null);
  const onContactPage = pathname.startsWith("/contact");
  const visible = ready && !onContactPage && (!footerInView || open);

  useEffect(() => setOpen(false), [pathname]);

  // close on Escape or a click outside the panel
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onDown = (e) => root.current && !root.current.contains(e.target) && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  // step aside once the footer (which has its own big contact area) scrolls into view
  useEffect(() => {
    const footer = document.querySelector(".footer__main");
    if (!footer) return;
    const io = new IntersectionObserver(([entry]) => setFooterInView(entry.isIntersecting));
    io.observe(footer);
    return () => io.disconnect();
  }, [pathname]);

  // lets the back-to-top button sit above the dock
  useEffect(() => {
    document.documentElement.dataset.dock = visible ? "on" : "off";
  }, [visible]);

  // one friendly nudge per visit, after the visitor has looked around for a while
  useEffect(() => {
    if (!ready || onContactPage) return;
    try {
      if (sessionStorage.getItem("contact-nudge")) return;
    } catch {}
    const id = setTimeout(() => {
      setNudge(true);
      try {
        sessionStorage.setItem("contact-nudge", "1");
      } catch {}
    }, 10000);
    return () => clearTimeout(id);
  }, [ready, onContactPage]);

  useEffect(() => {
    if (!nudge) return;
    const id = setTimeout(() => setNudge(false), 9000);
    return () => clearTimeout(id);
  }, [nudge]);

  const onCopy = async () => {
    if (await copyEmail()) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const guarantee = guarantees.find((g) => g.featured);
  const wa = whatsappHref();
  const channels = [
    wa && { key: "wa", icon: "whatsapp", label: "WhatsApp", value: "Chat with me directly", href: wa, external: true, c: "#25D366", badge: "Fastest" },
    { key: "mail", icon: "mail", label: "Email", value: profile.email, href: mailHref(), c: "#8C7DFF", copy: true },
    telHref && { key: "call", icon: "phone", label: "Call", value: profile.phone, href: telHref, c: "#3CC6F5" },
    profile.bookingUrl && { key: "book", icon: "calendar", label: "Book a call", value: "Pick a time that suits you", href: profile.bookingUrl, external: true, c: "#F5A524" },
  ].filter(Boolean);

  if (onContactPage) return null;

  return (
    <div className="dock" ref={root}>
      <AnimatePresence>
        {open && (
          <motion.div
            className="dock__panel"
            role="dialog"
            aria-label="Contact options"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <div className="dock__head">
              <span className="dock__avatar">
                {profile.initials}
                {profile.available && <span className="dock__online" />}
              </span>
              <span className="dock__who">
                <strong>{profile.name}</strong>
                <span>{profile.available ? "Available for new projects" : "Booked, but happy to chat"}</span>
              </span>
              <button className="dock__close" onClick={() => setOpen(false)} aria-label="Close contact options">
                <Icon name="close" size={18} />
              </button>
            </div>

            <p className="dock__hello">
              Have a project in mind? Pick whichever is easiest for you. I reply <strong>{profile.responseTime}</strong>.
            </p>

            <ul className="dock__channels">
              {channels.map((c) => (
                <li key={c.key} className="dock-channel" style={{ "--c": c.c }}>
                  <a className="dock-channel__link" href={c.href} {...(c.external ? { target: "_blank", rel: "noreferrer" } : {})}>
                    <span className="dock-channel__icon">
                      <Icon name={c.icon} size={20} />
                    </span>
                    <span className="dock-channel__body">
                      <span className="dock-channel__label">
                        {c.label}
                        {c.badge && <em>{c.badge}</em>}
                      </span>
                      <span className="dock-channel__value">{c.value}</span>
                    </span>
                    {!c.copy && <Icon name="arrow-up-right" size={16} className="dock-channel__go" />}
                  </a>
                  {c.copy && (
                    <button className="dock-channel__copy" onClick={onCopy} aria-label="Copy email address" title="Copy email">
                      <Icon name={copied ? "check" : "copy"} size={16} strokeWidth={copied ? 3 : 2} />
                    </button>
                  )}
                </li>
              ))}
            </ul>

            {guarantee && (
              <p className="dock__guarantee">
                <span className="dock__guarantee-icon">
                  <Icon name="shield" size={16} strokeWidth={2.2} />
                </span>
                <span>
                  <strong>{guarantee.title}</strong>
                  {guarantee.short}
                </span>
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {nudge && !open && visible && (
          <motion.div
            className="dock__nudge"
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <button
              className="dock__nudge-text"
              onClick={() => {
                setNudge(false);
                setOpen(true);
              }}
            >
              Got a project in mind? <strong>Let&apos;s talk.</strong>
            </button>
            <button className="dock__nudge-close" onClick={() => setNudge(false)} aria-label="Dismiss">
              <Icon name="close" size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        className={`dock__trigger ${open ? "is-open" : ""}`}
        onClick={() => {
          setOpen((o) => !o);
          setNudge(false);
        }}
        aria-expanded={open}
        aria-haspopup="dialog"
        initial={false}
        animate={visible ? { opacity: 1, y: 0, pointerEvents: "auto" } : { opacity: 0, y: 30, pointerEvents: "none" }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <span className="dock__trigger-avatar">
          {profile.initials}
          {profile.available && <span className="dock__online" />}
        </span>
        <span className="dock__trigger-text">
          <strong>Let&apos;s talk</strong>
          <span>Replies {profile.responseTime}</span>
        </span>
        <span className="dock__trigger-icon">
          <Icon name={open ? "close" : "message"} size={17} />
        </span>
      </motion.button>
    </div>
  );
}
