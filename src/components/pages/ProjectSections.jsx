"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { projects } from "@/data/portfolio";
import { EASE, useIntroReady, useMotionMode } from "@/lib/effects";
import { Counter, Magnetic, Reveal, SplitText, Stagger, StaggerItem } from "@/components/motion";
import { PageHero, ProjectCard, SectionHead, ShopifyBadge, isShopify, tagClass } from "@/components/shared";
import ProjectMockup from "@/components/ProjectMockup";
import Icon from "@/components/Icon";

/* =====================================================================
   PROJECTS LIST PAGE
===================================================================== */
export function ProjectsHero() {
  return (
    <PageHero
      eyebrow={`Portfolio · ${projects.length} projects`}
      title="Things I've designed, built and shipped"
      accent={["shipped"]}
      text="SaaS platforms, business web apps and Shopify stores I have built for real clients, each one crafted with clean code and careful UX."
    />
  );
}

export function ProjectsGallery() {
  const SHOPIFY = "Shopify";
  const hasShopify = projects.some(isShopify);
  const categories = ["All", ...(hasShopify ? [SHOPIFY] : []), ...new Set(projects.map((p) => p.category))];
  const [active, setActive] = useState("All");
  const matches = (p, c) => (c === "All" ? true : c === SHOPIFY ? isShopify(p) : p.category === c);
  const list = projects.filter((p) => matches(p, active));

  return (
    <section className="section projects-gallery">
      <div className="container">
        <Reveal className="filters" y={20}>
          {categories.map((c) => {
            const count = projects.filter((p) => matches(p, c)).length;
            const shop = c === SHOPIFY;
            return (
              <button
                key={c}
                className={`filter ${shop ? "filter--shopify" : ""} ${active === c ? "is-active" : ""}`}
                onClick={() => setActive(c)}
              >
                {active === c && <motion.span layoutId="filter-pill" className="filter__pill" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                {shop && <Icon name="bag" size={15} strokeWidth={2.2} />}
                <span className="filter__label">{c}</span>
                <span className="filter__count">{count}</span>
              </button>
            );
          })}
        </Reveal>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 60, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.25 } }}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.06, ease: EASE }}
              >
                <ProjectCard project={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

/* =====================================================================
   PROJECT DETAIL PAGE
===================================================================== */
export function ProjectDetail({ project, next }) {
  const ready = useIntroReady();
  const full = useMotionMode() === "full";
  const showcase = useRef(null);
  const { scrollYProgress } = useScroll({ target: showcase, offset: ["start end", "center center"] });
  const scaleValue = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const rotateValue = useTransform(scrollYProgress, [0, 1], [14, 0]);
  const scale = full ? scaleValue : 1;
  const rotateX = full ? rotateValue : 0;
  const [c1, c2] = project.colors;
  const shopify = isShopify(project);

  const up = (delay) => ({
    initial: { opacity: 0, y: 30 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.9, delay, ease: EASE },
  });

  const meta = [
    { label: "Role", value: project.role },
    { label: "Client", value: project.client },
    { label: "Duration", value: project.duration },
    { label: "Year", value: project.year },
  ];

  return (
    <article className="project-detail" style={{ "--c1": c1, "--c2": c2 }}>
      <section className="page-hero project-hero">
        <div className="container">
          <motion.div {...up(0.1)}>
            <Link href="/projects/" className="back-link">
              <Icon name="arrow-left" size={18} /> All projects
            </Link>
          </motion.div>
          <motion.div className="project-hero__chips" {...up(0.2)}>
            <span className="chip">{project.category}</span>
            {shopify && (
              <span className="chip chip--shopify">
                <Icon name="bag" size={12} strokeWidth={2.4} /> Shopify
              </span>
            )}
            <span className="chip chip--outline">{project.year}</span>
          </motion.div>
          <h1 className="page-hero__title project-hero__title">
            <SplitText text={project.title} delay={0.3} play={ready} stagger={0.04} />
          </h1>
          <motion.p className="page-hero__text" {...up(0.55)}>
            {project.tagline}
          </motion.p>

          <motion.dl className="project-meta" {...up(0.7)}>
            {meta.map((m) => (
              <div key={m.label} className="project-meta__item">
                <dt>{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </motion.dl>

          <motion.div className="page-hero__actions" {...up(0.85)}>
            {project.liveUrl && (
              <Magnetic>
                <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn--primary btn--lg">
                  Live site <Icon name="external" size={18} />
                </a>
              </Magnetic>
            )}
            {project.githubUrl && (
              <Magnetic>
                <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn btn--lg">
                  <Icon name="github" size={18} /> Source code
                </a>
              </Magnetic>
            )}
          </motion.div>
        </div>
      </section>

      <section ref={showcase} className="project-showcase">
        <div className="container">
          <motion.div className="project-showcase__frame" style={{ scale, rotateX, transformPerspective: 1200 }}>
            <ProjectMockup project={project} />
            {shopify && <ShopifyBadge floating size="lg" />}
          </motion.div>
        </div>
      </section>

      <section className="section project-overview">
        <div className="container project-overview__grid">
          <div>
            <Reveal y={20}>
              <p className="eyebrow">Overview</p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="project-overview__lead">{project.overview}</p>
            </Reveal>
          </div>
          <Stagger className="project-cards" stagger={0.15}>
            <StaggerItem className="info-card info-card--challenge">
              <span className="info-card__icon">
                <Icon name="target" size={22} />
              </span>
              <h3>The challenge</h3>
              <p>{project.challenge}</p>
            </StaggerItem>
            <StaggerItem className="info-card info-card--solution">
              <span className="info-card__icon">
                <Icon name="zap" size={22} />
              </span>
              <h3>The solution</h3>
              <p>{project.solution}</p>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      <section className="section project-features">
        <div className="container project-features__grid">
          <div>
            <SectionHead eyebrow="Key features" title="What makes it special" accent={["special"]} />
            <Stagger as="ul" className="feature-list" stagger={0.1}>
              {project.features.map((f) => (
                <StaggerItem as="li" key={f} className="feature-list__item">
                  <span className="feature-list__check">
                    <Icon name="check" size={16} strokeWidth={3} />
                  </span>
                  {f}
                </StaggerItem>
              ))}
            </Stagger>
          </div>
          <Reveal className="tech-card" delay={0.2}>
            <p className="eyebrow">Built with</p>
            <div className="tech-card__list">
              {project.tech.map((t, i) => (
                <motion.span
                  key={t}
                  className={tagClass(t, "tag tag--lg")}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.3 + i * 0.07 }}
                >
                  {t}
                </motion.span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section project-results">
        <div className="container">
          <SectionHead eyebrow="Impact" title="The results" accent={["results"]} align="center" />
          <Stagger className="results-grid" stagger={0.12}>
            {project.results.map((r, i) => (
              <StaggerItem key={r.label} className="result-card" style={{ "--c": [c1, c2, "#8C7DFF"][i % 3] }}>
                <span className="result-card__value">
                  <Counter value={r.value} prefix={r.prefix} suffix={r.suffix} />
                </span>
                <span className="result-card__label">{r.label}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {next && (
        <section className="section next-project">
          <div className="container">
            <Reveal>
              <Link href={`/projects/${next.slug}/`} className="next-project__link" style={{ "--c1": next.colors[0], "--c2": next.colors[1] }} data-cursor="Next ↗">
                <span className="eyebrow">Next project</span>
                <span className="next-project__title">
                  {next.title}
                  <Icon name="arrow-right" size={48} strokeWidth={2.5} />
                </span>
                <span className="next-project__preview" aria-hidden="true">
                  <ProjectMockup project={next} />
                </span>
              </Link>
            </Reveal>
          </div>
        </section>
      )}
    </article>
  );
}
