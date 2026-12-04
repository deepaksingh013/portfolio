"use client";

import Link from "next/link";
import { languages, profile, stats, story, values } from "@/data/portfolio";
import { Magnetic, Reveal, ScrollText, Stagger, StaggerItem } from "@/components/motion";
import { PageHero, SectionHead, isShopify, projectPeriod, projectsByYear } from "@/components/shared";
import Avatar from "@/components/Avatar";
import Icon from "@/components/Icon";

export function AboutHero() {
  return (
    <PageHero
      eyebrow="About me"
      title="Engineering products people trust and enjoy using"
      accent={["trust"]}
      text={profile.bio}
      visual={
        <Avatar
          pose="laptop"
          greeting="Shipping a new feature…"
          lines={["Writing clean, tested code", "Reviewing a pull request", "Deploying to production", "Optimising performance"]}
        />
      }
      actions={
        <>
          <Magnetic>
            <Link href="/contact/" className="btn btn--primary btn--lg">
              Work with me <Icon name="arrow-right" size={20} />
            </Link>
          </Magnetic>
          {profile.resumeUrl && (
            <Magnetic>
              <a href={profile.resumeUrl} className="btn btn--lg" download>
                <Icon name="download" size={18} /> Download CV
              </a>
            </Magnetic>
          )}
        </>
      }
    />
  );
}

export function Story() {
  const facts = [
    { icon: "pin", label: "Based in", value: profile.location },
    { icon: "briefcase", label: "Projects", value: `${stats[0].value} for real clients` },
    { icon: "sparkles", label: "Freelance", value: profile.available ? "Available" : "Booked" },
    { icon: "mail", label: "Email", value: profile.email },
    profile.whatsapp && { icon: "whatsapp", label: "WhatsApp", value: profile.whatsapp },
    languages.length > 0 && { icon: "message", label: "Speaks", value: languages.join(", ") },
  ].filter(Boolean);
  return (
    <section className="section story">
      <div className="container story__grid">
        <div className="story__aside">
          <Reveal y={20}>
            <p className="eyebrow">My story</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="facts-card">
              <div className="facts-card__head">
                <span className="facts-card__mark">{profile.initials}</span>
                <div>
                  <strong>{profile.name}</strong>
                  <span>{profile.role}</span>
                </div>
              </div>
              <ul className="facts-card__list">
                {facts.map((f) => (
                  <li key={f.label}>
                    <span className="facts-card__icon">
                      <Icon name={f.icon} size={16} />
                    </span>
                    <span className="facts-card__label">{f.label}</span>
                    <span className="facts-card__value">
                      {f.label === "Freelance" && profile.available && <span className="pulse-dot" />}
                      {f.value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
        <div className="story__text">
          {story.map((p, i) => (
            <ScrollText key={i} text={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Values() {
  return (
    <section className="section values">
      <div className="container">
        <SectionHead eyebrow="What drives me" title="Values I bring to every project" accent={["every"]} />
        <Stagger className="values__grid" stagger={0.15}>
          {values.map((v, i) => (
            <StaggerItem key={v.title} className="value-card" style={{ "--c": ["#8C7DFF", "#3CC6F5", "#34D399"][i % 3] }}>
              <span className="value-card__emoji">
                <Icon name={v.icon} size={22} />
              </span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export function Journey() {
  return (
    <section className="section journey">
      <div className="container">
        <SectionHead eyebrow="Journey so far" title="Projects I've delivered" accent={["delivered"]}>
          <Magnetic>
            <Link href="/experience/" className="btn">
              Project timeline <Icon name="arrow-right" size={18} />
            </Link>
          </Magnetic>
        </SectionHead>
        <Stagger className="journey__list" stagger={0.08}>
          {projectsByYear.map((p) => (
            <StaggerItem key={p.slug}>
              <Link href={`/projects/${p.slug}/`} className="journey__row" data-cursor="View ↗">
                <span className="journey__period">{projectPeriod(p)}</span>
                <span className="journey__role">
                  {p.title}
                  {isShopify(p) && (
                    <span className="chip chip--shopify journey__shopify">
                      <Icon name="bag" size={11} strokeWidth={2.4} /> Shopify
                    </span>
                  )}
                </span>
                <span className="journey__company">
                  {p.role} · {p.category}
                </span>
                <span className="journey__arrow" aria-hidden="true">
                  <Icon name="arrow-up-right" size={20} />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
