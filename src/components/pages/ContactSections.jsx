"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { faqs, profile } from "@/data/portfolio";
import { EASE } from "@/lib/effects";
import { copyText, mailHref, telHref, whatsappHref } from "@/lib/contact";
import { Magnetic, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { ContactPromise, PageHero, SectionHead, Socials } from "@/components/shared";
import { LocalClock } from "@/components/layout/Footer";
import Avatar from "@/components/Avatar";
import Icon from "@/components/Icon";

export function ContactHero() {
  const wa = whatsappHref();
  return (
    <PageHero
      eyebrow="Contact"
      title="Let's build something great together"
      accent={["great"]}
      text={`Have a project in mind, a question, or just want to say hi? Message me on WhatsApp, send an email or give me a call. I reply ${profile.responseTime}.`}
      actions={
        <>
          {wa && (
            <Magnetic>
              <a href={wa} target="_blank" rel="noreferrer" className="btn btn--primary btn--lg btn--whatsapp">
                <Icon name="whatsapp" size={19} /> WhatsApp me
              </a>
            </Magnetic>
          )}
          <Magnetic>
            <a href={mailHref()} className="btn btn--lg">
              <Icon name="mail" size={18} /> Email me
            </a>
          </Magnetic>
          {telHref && (
            <Magnetic>
              <a href={telHref} className="btn btn--lg">
                <Icon name="phone" size={17} /> Call
              </a>
            </Magnetic>
          )}
        </>
      }
      visual={
        <Avatar
          pose="wave"
          greeting="Have a project in mind?"
          lines={["Tell me about your idea", "I usually reply within 24 hours", "Happy to jump on a quick call", "Let's build something great"]}
        />
      }
    >
      <Reveal delay={0.9} y={16}>
        <ContactPromise className="contact-hero__promise" />
      </Reveal>
    </PageHero>
  );
}

function CopyButton({ text, message }) {
  const [copied, setCopied] = useState(false);
  const onCopy = async () => {
    if (await copyText(text, message)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };
  return (
    <button type="button" className="btn btn--sm contact-card__copy" onClick={onCopy}>
      <Icon name={copied ? "check" : "copy"} size={15} strokeWidth={copied ? 3 : 2} /> {copied ? "Copied" : "Copy"}
    </button>
  );
}

/* Contact details: one large card per channel */
export function ContactSection() {
  const wa = whatsappHref();
  const cards = [
    wa && {
      key: "wa",
      icon: "whatsapp",
      label: "WhatsApp",
      value: profile.whatsapp,
      href: wa,
      external: true,
      hint: "The fastest way to reach me. Just send a message.",
      c: "#25D366",
      badge: "Fastest reply",
      action: { label: "Start chat", icon: "whatsapp", className: "btn--whatsapp" },
      copy: { text: profile.whatsapp, message: "Number copied" },
    },
    {
      key: "mail",
      icon: "mail",
      label: "Email",
      value: profile.email,
      href: mailHref(),
      hint: "Best for project details, briefs and files.",
      c: "#8C7DFF",
      action: { label: "Send email", icon: "send" },
      copy: { text: profile.email, message: "Email copied to clipboard" },
    },
    telHref && {
      key: "call",
      icon: "phone",
      label: "Phone",
      value: profile.phone,
      href: telHref,
      hint: "Happy to jump on a quick call to talk through your idea.",
      c: "#3CC6F5",
      action: { label: "Call now", icon: "phone" },
      copy: { text: profile.phone, message: "Number copied" },
    },
    {
      key: "loc",
      icon: "pin",
      label: "Based in",
      value: profile.location,
      hint: "Working with clients worldwide.",
      c: "#F5A524",
      clock: true,
    },
  ].filter(Boolean);

  return (
    <section className="section contact">
      <div className="container">
        <Stagger className="contact-cards" stagger={0.1}>
          {cards.map((c) => {
            const ext = c.external ? { target: "_blank", rel: "noreferrer" } : {};
            return (
              <StaggerItem key={c.key} className={`contact-card ${c.badge ? "contact-card--featured" : ""}`} style={{ "--c": c.c }}>
                <div className="contact-card__top">
                  <span className="contact-card__icon">
                    <Icon name={c.icon} size={24} />
                  </span>
                  {c.badge && <span className="contact-card__badge">{c.badge}</span>}
                </div>
                <p className="contact-card__label">{c.label}</p>
                {c.href ? (
                  <a className="contact-card__value" href={c.href} {...ext}>
                    {c.value}
                  </a>
                ) : (
                  <p className="contact-card__value">{c.value}</p>
                )}
                <p className="contact-card__hint">{c.hint}</p>

                {c.action && (
                  <div className="contact-card__actions">
                    <a className={`btn btn--primary btn--sm ${c.action.className ?? ""}`} href={c.href} {...ext}>
                      <Icon name={c.action.icon} size={16} /> {c.action.label}
                    </a>
                    <CopyButton text={c.copy.text} message={c.copy.message} />
                  </div>
                )}
                {c.clock && (
                  <div className="contact-card__meta">
                    <span>
                      <Icon name="clock" size={16} /> Local time <LocalClock className="contact-card__clock" />
                    </span>
                    {profile.available && (
                      <span>
                        <span className="pulse-dot" /> Open to new projects
                      </span>
                    )}
                  </div>
                )}
              </StaggerItem>
            );
          })}
        </Stagger>

        {profile.socials.length > 0 && (
          <Reveal className="contact__socials" y={20}>
            <p className="eyebrow">Find me online</p>
            <Socials />
          </Reveal>
        )}
      </div>
    </section>
  );
}

export function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section faq">
      <div className="container faq__grid">
        <SectionHead eyebrow="FAQ" title="Questions you might have" accent={["might"]} text="Can't find your answer? Just send me a message on WhatsApp or email. I'm happy to help." />
        <Stagger className="faq__list" stagger={0.1}>
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <StaggerItem key={f.q} className={`faq-item ${isOpen ? "is-open" : ""}`}>
                <button className="faq-item__q" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}>
                  <span>{f.q}</span>
                  <motion.span className="faq-item__icon" animate={{ rotate: isOpen ? 135 : 0 }} transition={{ type: "spring", stiffness: 300, damping: 18 }}>
                    <Icon name="plus" size={20} strokeWidth={2.5} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="faq-item__a"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: EASE }}
                    >
                      <p>{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

export function NotFoundContent() {
  return (
    <section className="not-found">
      <div className="container not-found__grid">
        <div>
          <motion.p className="not-found__code" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.3 }}>
            4<span>0</span>4
          </motion.p>
          <motion.h1 className="not-found__title" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8, ease: EASE }}>
            Oops! This page went on vacation 🏝️
          </motion.h1>
          <motion.p className="page-hero__text" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65, duration: 0.8, ease: EASE }}>
            The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back home.
          </motion.p>
          <motion.div className="page-hero__actions" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.8, ease: EASE }}>
            <Magnetic>
              <Link href="/" className="btn btn--primary btn--lg">
                <Icon name="arrow-left" size={18} /> Take me home
              </Link>
            </Magnetic>
            <Magnetic>
              <Link href="/projects/" className="btn btn--lg">
                See projects
              </Link>
            </Magnetic>
          </motion.div>
        </div>
        <Avatar pose="confused" greeting="This page doesn't exist" lines={["Let's get you back on track", "Try the home page", "Error 404: page not found"]} />
      </div>
    </section>
  );
}
