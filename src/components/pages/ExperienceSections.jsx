"use client";

import { Fragment, useRef } from "react";
import Link from "next/link";
import { motion, useScroll } from "framer-motion";
import { certifications, education, profile, projects } from "@/data/portfolio";
import { Counter, Magnetic, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { PageHero, SectionHead, ShopifyBadge, isShopify, projectPeriod, projectsByYear, tagClass } from "@/components/shared";
import Icon from "@/components/Icon";

export function ExperienceHero() {
  const shopify = projects.filter(isShopify).length;
  const apps = projects.length - shopify;
  const counts = [
    { value: projects.length, label: "Real client projects" },
    { value: shopify, label: "Shopify stores" },
    { value: apps, label: "SaaS platforms & web apps" },
  ];
  return (
    <PageHero
      eyebrow="Experience"
      title="My experience, told through real projects"
      accent={["real", "projects"]}
      text="Here's what I've actually built: SaaS platforms, business web apps and Shopify stores for real clients, with my role, the tech stack and what each project delivers."
      actions={
        profile.resumeUrl ? (
          <Magnetic>
            <a href={profile.resumeUrl} className="btn btn--primary btn--lg" download>
              <Icon name="download" size={18} /> Download résumé
            </a>
          </Magnetic>
        ) : null
      }
    >
      <div className="exp-stats">
        {counts.map((s) => (
          <div key={s.label} className="exp-stats__item">
            <strong>
              <Counter value={s.value} />
            </strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </PageHero>
  );
}

export function Timeline() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  return (
    <section className="section">
      <div className="container">
        <SectionHead eyebrow="Project timeline" title="What I've built, year by year" accent={["built,"]} />
        <div ref={ref} className="timeline timeline--projects">
          <div className="timeline__line" aria-hidden="true">
            <motion.span style={{ scaleY: scrollYProgress }} />
          </div>
          {projectsByYear.map((p, i) => {
            const newYear = i === 0 || projectsByYear[i - 1].year !== p.year;
            const shopify = isShopify(p);
            return (
              <Fragment key={p.slug}>
                {newYear && (
                  <div className="timeline__year">
                    <span>{p.year}</span>
                  </div>
                )}
                <div className="timeline__item">
                  <motion.span
                    className="timeline__dot"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 14 }}
                    aria-hidden="true"
                  />
                  <Reveal className={`timeline__card ${shopify ? "is-shopify" : ""}`} y={40}>
                    {p.image && (
                      <Link href={`/projects/${p.slug}/`} className="timeline__thumb" data-cursor="View ↗" aria-label={`${p.title} case study`}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={p.image} alt="" loading="lazy" style={p.imagePosition ? { objectPosition: p.imagePosition } : undefined} />
                        {shopify && <ShopifyBadge floating />}
                      </Link>
                    )}
                    <div className="timeline__body">
                      <div className="timeline__chips">
                        <span className="chip chip--sm">{projectPeriod(p)}</span>
                        <span className="chip chip--sm chip--outline">{p.category}</span>
                      </div>
                      <h3 className="timeline__role">{p.title}</h3>
                      <p className="timeline__company">
                        <Icon name="briefcase" size={16} /> {p.role}
                        {p.client && p.client !== p.title && (
                          <>
                            <span className="timeline__sep">•</span> Client: {p.client}
                          </>
                        )}
                      </p>
                      <p className="timeline__summary">{p.summary}</p>
                      <ul className="timeline__points">
                        {p.features.slice(0, 3).map((f) => (
                          <li key={f}>{f}</li>
                        ))}
                      </ul>
                      <div className="tags">
                        {p.tech.map((t) => (
                          <span key={t} className={tagClass(t)}>
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="timeline__links">
                        <Link href={`/projects/${p.slug}/`} className="btn btn--primary btn--sm">
                          Case study <Icon name="arrow-right" size={15} />
                        </Link>
                        {p.liveUrl && (
                          <a href={p.liveUrl} target="_blank" rel="noreferrer" className="btn btn--sm">
                            Live site <Icon name="external" size={15} />
                          </a>
                        )}
                      </div>
                    </div>
                  </Reveal>
                </div>
              </Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* Appears only once real education or certificates are added in data/portfolio.js */
export function Education() {
  if (!education.length && !certifications.length) return null;
  const both = education.length > 0 && certifications.length > 0;
  return (
    <section className="section education">
      <div className={`container education__grid ${both ? "" : "education__grid--single"}`}>
        {education.length > 0 && (
          <div>
            <SectionHead eyebrow="Education" title="Where I learned" accent={["learned"]} />
            <Stagger className="edu-list" stagger={0.15}>
              {education.map((e) => (
                <StaggerItem key={e.degree} className="edu-card">
                  <span className="edu-card__icon">
                    <Icon name="graduation" size={24} />
                  </span>
                  <div>
                    <span className="chip chip--sm">{e.period}</span>
                    <h3>{e.degree}</h3>
                    <p className="edu-card__school">{e.school}</p>
                    <p>{e.text}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        )}
        {certifications.length > 0 && (
          <div>
            <SectionHead eyebrow="Certifications" title="Badges earned" accent={["earned"]} />
            <Stagger className="cert-list" stagger={0.12}>
              {certifications.map((c, i) => (
                <StaggerItem key={c.title} className="cert-card" style={{ "--c": ["#8C7DFF", "#3CC6F5", "#34D399"][i % 3] }}>
                  <span className="cert-card__icon">
                    <Icon name="award" size={22} />
                  </span>
                  <div>
                    <h3>{c.title}</h3>
                    <p>
                      {c.issuer} · {c.year}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        )}
      </div>
    </section>
  );
}
