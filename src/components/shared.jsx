"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { guaranteeIntro, guarantees, profile, projects, team, teamIntro, teamLeadPoints } from "@/data/portfolio";
import { EASE, useIntroReady } from "@/lib/effects";
import { copyEmail, mailHref, telHref, whatsappHref } from "@/lib/contact";
import { Magnetic, Reveal, SplitText, Stagger, StaggerItem, TiltCard } from "@/components/motion";
import ProjectMockup from "@/components/ProjectMockup";
import Icon from "@/components/Icon";

/* ------------------------------------------------------------------
   Section heading with eyebrow + animated title
------------------------------------------------------------------- */
export function SectionHead({ eyebrow, title, accent, text, align = "left", children }) {
  return (
    <div className={`section-head section-head--${align}`}>
      <div className="section-head__main">
        {eyebrow && (
          <Reveal y={20}>
            <p className="eyebrow">{eyebrow}</p>
          </Reveal>
        )}
        <h2 className="section-title">
          <SplitText text={title} accent={accent} inView />
        </h2>
        {text && (
          <Reveal delay={0.15} y={20}>
            <p className="section-text">{text}</p>
          </Reveal>
        )}
      </div>
      {children && (
        <Reveal delay={0.25} y={20} className="section-head__aside">
          {children}
        </Reveal>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------
   Inner-page hero (About, Skills, Projects, ...)
------------------------------------------------------------------- */
export function PageHero({ eyebrow, title, accent, text, visual, actions, children }) {
  const ready = useIntroReady();
  const show = (delay) => ({
    initial: { opacity: 0, y: 30 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 },
    transition: { duration: 0.9, delay, ease: EASE },
  });
  return (
    <section className={`page-hero ${visual ? "page-hero--split" : ""}`}>
      <div className="container page-hero__grid">
        <div className="page-hero__content">
          <motion.p className="eyebrow" {...show(0.2)}>
            {eyebrow}
          </motion.p>
          <h1 className="page-hero__title">
            <SplitText text={title} accent={accent} delay={0.3} play={ready} />
          </h1>
          {text && (
            <motion.p className="page-hero__text" {...show(0.6)}>
              {text}
            </motion.p>
          )}
          {actions && (
            <motion.div className="page-hero__actions" {...show(0.75)}>
              {actions}
            </motion.div>
          )}
          {children}
        </div>
        {visual && (
          <motion.div
            className="page-hero__visual"
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={ready ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ duration: 1.1, delay: 0.4, ease: EASE }}
          >
            {visual}
          </motion.div>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   Shopify highlight — any project with "Shopify" in its tech list
------------------------------------------------------------------- */
export const isShopify = (project) => project.tech?.includes("Shopify");

export const tagClass = (tech, base = "tag") => (tech === "Shopify" ? `${base} tag--shopify` : base);

/* Experience is told through projects: newest year first, "2025 — Present" for ongoing work */
export const projectPeriod = (p) => (p.duration === "Ongoing" ? `${p.year} — Present` : p.year);
export const projectsByYear = [...projects].sort((a, b) => Number(b.year) - Number(a.year));

export function ShopifyBadge({ floating = false, size = "md", label = "Built on Shopify" }) {
  return (
    <span className={`shopify-badge shopify-badge--${size} ${floating ? "shopify-badge--float" : ""}`}>
      <span className="shopify-badge__icon">
        <Icon name="bag" size={size === "lg" ? 15 : 13} strokeWidth={2.4} />
      </span>
      {label}
    </span>
  );
}

/* ------------------------------------------------------------------
   Project card (used on Projects page & Home)
------------------------------------------------------------------- */
export function ProjectCard({ project }) {
  const [c1, c2] = project.colors;
  const shopify = isShopify(project);
  return (
    <TiltCard className={`project-card ${shopify ? "is-shopify" : ""}`} style={{ "--c1": c1, "--c2": c2 }} max={6}>
      <Link href={`/projects/${project.slug}/`} className="project-card__link" data-cursor="View ↗">
        <div className="project-card__media">
          <ProjectMockup project={project} />
          {shopify && <ShopifyBadge floating />}
        </div>
        <div className="project-card__body">
          <div className="project-card__meta">
            <span className="chip chip--sm">{project.category}</span>
            <span className="project-card__year">{project.year}</span>
          </div>
          <h3 className="project-card__title">{project.title}</h3>
          <p className="project-card__text">{project.summary}</p>
          <div className="tags">
            {project.tech.slice(0, 3).map((t) => (
              <span className={tagClass(t)} key={t}>
                {t}
              </span>
            ))}
          </div>
          <span className="project-card__arrow" aria-hidden="true">
            <Icon name="arrow-up-right" size={20} strokeWidth={2.5} />
          </span>
        </div>
      </Link>
    </TiltCard>
  );
}

/* ------------------------------------------------------------------
   Quick contact chips: copy email · WhatsApp · call (hero, menus)
------------------------------------------------------------------- */
export function QuickContact({ className = "", call = true }) {
  const [copied, setCopied] = useState(false);
  const wa = whatsappHref();
  const onCopy = async () => {
    if (await copyEmail()) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };
  return (
    <div className={`quick-contact ${className}`}>
      <button type="button" className="reach-chip reach-chip--mail" onClick={onCopy} data-cursor="Copy" title="Copy email address">
        <Icon name="mail" size={16} />
        <span className="reach-chip__text">{profile.email}</span>
        <span className="reach-chip__end" aria-hidden="true">
          <Icon name={copied ? "check" : "copy"} size={14} strokeWidth={copied ? 3 : 2} />
        </span>
      </button>
      {wa && (
        <a className="reach-chip reach-chip--wa" href={wa} target="_blank" rel="noreferrer">
          <Icon name="whatsapp" size={16} /> WhatsApp
        </a>
      )}
      {call && telHref && (
        <a className="reach-chip" href={telHref}>
          <Icon name="phone" size={15} /> Call
        </a>
      )}
    </div>
  );
}

/* "Available · replies within 24 hours · India" reassurance line */
export function ContactPromise({ className = "" }) {
  return (
    <ul className={`contact-promise ${className}`}>
      {mainGuarantee && (
        <li className="contact-promise__guarantee">
          <Icon name="shield" size={16} /> {mainGuarantee.title}
        </li>
      )}
      <li>
        <span className="pulse-dot" /> {profile.available ? "Available for new projects" : "Booked, but happy to chat"}
      </li>
      <li>
        <Icon name="clock" size={15} /> Replies {profile.responseTime}
      </li>
      <li>
        <Icon name="pin" size={15} /> {profile.location} · working worldwide
      </li>
    </ul>
  );
}

/* ------------------------------------------------------------------
   Guarantee: gold seal, hero pill and the "My promise to you" section
   (all wording comes from `guarantees` in data/portfolio.js)
------------------------------------------------------------------- */
export const mainGuarantee = guarantees.find((g) => g.featured) ?? guarantees[0];

export function GuaranteeSeal({ size = "md", href = "/contact/" }) {
  const pathId = `seal-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  if (!mainGuarantee) return null;
  return (
    <Link href={href} className={`seal seal--${size}`} aria-label={`${mainGuarantee.title}. Start a project`} data-cursor="Risk-free">
      <svg viewBox="0 0 120 120" className="seal__text" aria-hidden="true">
        <defs>
          <path id={pathId} d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
        </defs>
        <text textLength="280" lengthAdjust="spacing">
          <textPath href={`#${pathId}`}>100% MONEY-BACK GUARANTEE • RISK-FREE •</textPath>
        </text>
      </svg>
      <span className="seal__core" aria-hidden="true">
        <Icon name="shield" size={size === "lg" ? 22 : 18} strokeWidth={2.2} />
        <strong>100%</strong>
        <span>Risk-free</span>
      </span>
    </Link>
  );
}

export function GuaranteePill({ href = "#guarantee" }) {
  if (!mainGuarantee) return null;
  return (
    <a href={href} className="guarantee-pill">
      <span className="guarantee-pill__icon">
        <Icon name="shield" size={14} strokeWidth={2.4} />
      </span>
      {mainGuarantee.title}
    </a>
  );
}

export function Guarantees({ id = "guarantee" }) {
  if (!guarantees.length) return null;
  return (
    <section className="section guarantee" id={id}>
      <div className="container">
        <Reveal className="guarantee__card" y={50}>
          <div className="guarantee__intro">
            <GuaranteeSeal size="lg" />
            <p className="eyebrow">My promise to you</p>
            <h2 className="section-title guarantee__title">
              <SplitText text="100% satisfaction, or your money back." accent={["money", "back."]} inView />
            </h2>
            <p className="guarantee__text">{guaranteeIntro}</p>
            <Magnetic>
              <Link href="/contact/" className="btn btn--primary btn--lg">
                Start risk-free <Icon name="arrow-right" size={18} />
              </Link>
            </Magnetic>
          </div>
          <Stagger as="ul" className="guarantee__list" stagger={0.1}>
            {guarantees.map((g) => (
              <StaggerItem as="li" key={g.title} className={`guarantee-item ${g.featured ? "is-featured" : ""}`}>
                <span className="guarantee-item__icon">
                  <Icon name={g.icon} size={22} />
                </span>
                <h3 className="guarantee-item__title">{g.title}</h3>
                <p className="guarantee-item__text">{g.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   Team: Deepak as the single point of contact + specialist roles
------------------------------------------------------------------- */
const initialsOf = (name) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

export function Team({ id = "team" }) {
  if (!team.length) return null;
  const wa = whatsappHref();
  return (
    <section className="section team" id={id}>
      <div className="container">
        <SectionHead
          eyebrow="The team behind your project"
          title="One point of contact. A full team behind it."
          accent={["full", "team"]}
          text={teamIntro}
        />
        <div className="team__layout">
          <Reveal className="team-lead" y={40}>
            <span className="team-lead__label">
              <Icon name="users" size={14} /> Project lead
            </span>
            <div className="team-lead__head">
              <span className="team-lead__mark">{profile.initials}</span>
              <div>
                <strong>{profile.name}</strong>
                <span>Your single point of contact</span>
              </div>
            </div>
            <p className="team-lead__text">
              I scope your project, plan the work with the team, review everything they build and keep you updated, so you never have to chase anyone.
            </p>
            <ul className="team-lead__points">
              {teamLeadPoints.map((p) => (
                <li key={p}>
                  <span className="team-lead__check">
                    <Icon name="check" size={13} strokeWidth={3} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <div className="team-lead__actions">
              {wa && (
                <a href={wa} target="_blank" rel="noreferrer" className="btn btn--primary btn--whatsapp btn--sm">
                  <Icon name="whatsapp" size={16} /> WhatsApp me
                </a>
              )}
              <a href={mailHref()} className="btn btn--sm">
                <Icon name="mail" size={16} /> Email me
              </a>
            </div>
          </Reveal>

          <Stagger className="team__grid" stagger={0.1}>
            {team.map((t) => (
              <StaggerItem key={t.role} className="team-card" style={{ "--c": t.color }}>
                <div className="team-card__top">
                  <span className="team-card__icon">
                    <Icon name={t.icon} size={22} />
                  </span>
                  <h3 className="team-card__title">{t.role}</h3>
                </div>
                <p className="team-card__text">{t.text}</p>
                {t.members?.length > 0 && (
                  <ul className="team-card__members">
                    {t.members.map((m) => (
                      <li key={m}>
                        <span className="team-card__avatar">{initialsOf(m)}</span>
                        {m}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="tags team-card__tags">
                  {t.skills.map((s) => (
                    <span key={s} className="tag">
                      {s}
                    </span>
                  ))}
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   Big call-to-action banner (bottom of most pages)
------------------------------------------------------------------- */
export function CTA({ title = "Have a project in mind? Let's build it together.", accent = ["together."], text }) {
  return (
    <section className="section cta-section">
      <div className="container">
        <Reveal className="cta" y={60}>
          <div className="cta__content">
            <h2 className="cta__title">
              <SplitText text={title} accent={accent} inView />
            </h2>
            <p className="cta__text">
              {text ??
                `I'm currently ${profile.available ? "taking on" : "booked, but happy to discuss"} new projects. Tell me what you're building.`}
            </p>
            <div className="cta__actions">
              <Magnetic>
                <Link href="/contact/" className="btn btn--primary btn--lg">
                  Start a project <Icon name="arrow-right" size={18} />
                </Link>
              </Magnetic>
              {whatsappHref() && (
                <Magnetic>
                  <a href={whatsappHref()} target="_blank" rel="noreferrer" className="btn btn--lg btn--whatsapp">
                    <Icon name="whatsapp" size={18} /> WhatsApp
                  </a>
                </Magnetic>
              )}
              <Magnetic>
                <a href={mailHref()} className="btn btn--lg">
                  <Icon name="mail" size={18} /> Email me
                </a>
              </Magnetic>
            </div>
            <ContactPromise className="cta__promise" />
          </div>
          <GuaranteeSeal size="lg" />
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   Social icon buttons
------------------------------------------------------------------- */
export function Socials({ className = "" }) {
  if (!profile.socials.length) return null;
  return (
    <div className={`socials ${className}`}>
      {profile.socials.map((s) => (
        <Magnetic key={s.name} strength={0.5}>
          <a href={s.url} target="_blank" rel="noreferrer" className="social-btn" aria-label={s.name} data-cursor={s.name}>
            <Icon name={s.icon} size={19} />
          </a>
        </Magnetic>
      ))}
    </div>
  );
}
