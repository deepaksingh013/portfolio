"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { navLinks, profile } from "@/data/portfolio";
import { Magnetic } from "@/components/motion";
import { GuaranteePill, Socials, projectsByYear } from "@/components/shared";
import { mailHref, telHref, whatsappHref } from "@/lib/contact";
import Icon from "@/components/Icon";

/* Live local time, e.g. "04:51 PM IST" */
export function LocalClock({ className = "footer__clock" }) {
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    const clock = new Intl.DateTimeFormat("en-US", { hour: "2-digit", minute: "2-digit", hour12: true, timeZone: profile.timezone });
    const zone = new Intl.DateTimeFormat("en-IN", { timeZone: profile.timezone, timeZoneName: "short" });
    const tick = () => {
      const now = new Date();
      const tz = zone.formatToParts(now).find((p) => p.type === "timeZoneName")?.value ?? "";
      setTime(`${clock.format(now)} ${tz}`.trim());
    };
    tick();
    const id = setInterval(tick, 10000);
    return () => clearInterval(id);
  }, []);
  return <span className={className}>{time}</span>;
}

function FooterLink({ href, children, external }) {
  const props = external ? { target: "_blank", rel: "noreferrer" } : {};
  const Tag = external || href.startsWith("mailto:") || href.startsWith("tel:") ? "a" : Link;
  return (
    <Tag href={href} className="footer__link" {...props}>
      <span>{children}</span>
      <Icon name="arrow-up-right" size={14} className="footer__link-arrow" />
    </Tag>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  const wa = whatsappHref();
  const recent = projectsByYear.slice(0, 5);

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__main">
          {/* Brand + quick contact */}
          <div className="footer__brand">
            <Link href="/" className="footer__logo" aria-label="Home">
              <span className="footer__logo-mark">{profile.initials}</span>
              <span className="footer__logo-text">
                {profile.firstName.toLowerCase()}
                <span>.dev</span>
              </span>
            </Link>
            <p className="footer__tagline">{profile.tagline}</p>
            <div className="footer__badges">
              {profile.available && (
                <span className="footer__badge">
                  <span className="pulse-dot" /> Available for new projects
                </span>
              )}
              <GuaranteePill href="/#guarantee" />
            </div>
            <div className="footer__actions">
              <Magnetic>
                <a href={mailHref()} className="btn btn--primary">
                  <Icon name="mail" size={17} /> Email me
                </a>
              </Magnetic>
              {wa && (
                <Magnetic>
                  <a href={wa} target="_blank" rel="noreferrer" className="btn btn--whatsapp">
                    <Icon name="whatsapp" size={17} /> WhatsApp
                  </a>
                </Magnetic>
              )}
            </div>
            <Socials className="footer__socials" />
          </div>

          <nav className="footer__col" aria-label="Footer">
            <h4 className="footer__heading">Navigate</h4>
            <ul className="footer__list">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <FooterLink href={l.href}>{l.label}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__col">
            <h4 className="footer__heading">Recent work</h4>
            <ul className="footer__list">
              {recent.map((p) => (
                <li key={p.slug}>
                  <FooterLink href={`/projects/${p.slug}/`}>{p.title}</FooterLink>
                </li>
              ))}
              <li>
                <Link href="/projects/" className="footer__more">
                  All projects <Icon name="arrow-right" size={14} />
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer__col footer__col--contact">
            <h4 className="footer__heading">Get in touch</h4>
            <ul className="footer__contact">
              <li>
                <span className="footer__contact-icon">
                  <Icon name="mail" size={16} />
                </span>
                <a href={mailHref()} className="footer__contact-value">
                  {profile.email}
                </a>
              </li>
              {telHref && (
                <li>
                  <span className="footer__contact-icon">
                    <Icon name="phone" size={15} />
                  </span>
                  <a href={telHref} className="footer__contact-value">
                    {profile.phone}
                  </a>
                </li>
              )}
              {wa && (
                <li>
                  <span className="footer__contact-icon footer__contact-icon--wa">
                    <Icon name="whatsapp" size={16} />
                  </span>
                  <a href={wa} target="_blank" rel="noreferrer" className="footer__contact-value">
                    Chat on WhatsApp
                  </a>
                </li>
              )}
              <li>
                <span className="footer__contact-icon">
                  <Icon name="pin" size={16} />
                </span>
                <span className="footer__contact-value">{profile.location} · working worldwide</span>
              </li>
              <li>
                <span className="footer__contact-icon">
                  <Icon name="clock" size={16} />
                </span>
                <span className="footer__contact-value footer__contact-value--stack">
                  <LocalClock className="footer__clock" />
                  <span className="footer__muted">My local time · replies {profile.responseTime}</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <button className="footer__top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            Back to top
            <span className="footer__top-icon">
              <Icon name="arrow-up" size={15} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
