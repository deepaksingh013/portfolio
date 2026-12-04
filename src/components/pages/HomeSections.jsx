"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { profile, projects, services, stats, techStack, testimonials, workProcess } from "@/data/portfolio";
import { EASE, useIntroReady, useMotionMode } from "@/lib/effects";
import { Counter, Magnetic, Marquee, Reveal, SplitText, Stagger, StaggerItem, Typewriter } from "@/components/motion";
import { GuaranteePill, QuickContact, SectionHead, ShopifyBadge, Socials, isShopify, tagClass } from "@/components/shared";
import Avatar from "@/components/Avatar";
import ProjectMockup from "@/components/ProjectMockup";
import Icon from "@/components/Icon";

/* =====================================================================
   HERO
===================================================================== */
export function Hero() {
  const ready = useIntroReady();
  const full = useMotionMode() === "full";
  const { scrollY } = useScroll();
  const yVisual = useTransform(scrollY, [0, 800], [0, 140]);
  const yText = useTransform(scrollY, [0, 800], [0, -70]);
  const hintOpacity = useTransform(scrollY, [0, 300], [1, 0]);

  const up = (delay) => ({
    initial: { opacity: 0, y: 30 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 },
    transition: { duration: 0.9, delay, ease: EASE },
  });
  const pop = (delay) => ({
    initial: { opacity: 0, scale: 0.85, y: 12 },
    animate: ready ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.85, y: 12 },
    transition: { duration: 0.8, delay, ease: EASE },
  });
  // Real client projects (the ones with screenshots) power the "Recent work with" strip
  const clients = [...new Set(projects.filter((p) => p.image).map((p) => p.client))];

  return (
    <section className="hero">
      <div className="hero__bg" aria-hidden="true">
        <span className="hero__blob hero__blob--1" />
        <span className="hero__blob hero__blob--2" />
      </div>

      <div className="container hero__grid">
        <motion.div className="hero__content" style={{ y: full ? yText : 0 }}>
          <motion.div className="hero__badges" {...up(0.1)}>
            {profile.available && (
              <span className="hero__badge">
                <span className="pulse-dot" /> Available for new projects
              </span>
            )}
            <GuaranteePill />
          </motion.div>

          <h1 className="hero__title">
            <span className="hero__hi">
              <SplitText text={`Hi, I'm ${profile.name} — ${profile.role}`} play={ready} delay={0.2} stagger={0.01} />
            </span>
            <span className="hero__name">
              <SplitText text={profile.headline} accent={profile.headlineAccent} play={ready} delay={0.35} stagger={0.014} />
            </span>
          </h1>

          <motion.p className="hero__roles" {...up(0.9)}>
            <span className="hero__roles-label">Specialising in</span>
            <Typewriter words={profile.roles} />
          </motion.p>

          <motion.p className="hero__bio" {...up(1)}>
            {profile.tagline}
          </motion.p>

          <motion.div className="hero__ctas" {...up(1.1)}>
            <Magnetic>
              <Link href="/contact/" className="btn btn--primary btn--lg">
                Start a project <Icon name="arrow-right" size={18} />
              </Link>
            </Magnetic>
            <Magnetic>
              <Link href="/projects/" className="btn btn--lg">
                View my work
              </Link>
            </Magnetic>
            {profile.resumeUrl && (
              <a href={profile.resumeUrl} className="btn btn--ghost btn--lg" download>
                <Icon name="download" size={18} /> CV
              </a>
            )}
          </motion.div>

          <motion.div className="hero__reach" {...up(1.2)}>
            <span className="hero__reach-label">Reach me directly · I reply {profile.responseTime}</span>
            <div className="hero__reach-row">
              <QuickContact call={false} />
              <Socials className="hero__socials" />
            </div>
          </motion.div>

          {clients.length > 0 && (
            <motion.div className="hero__trust" {...up(1.3)}>
              <span className="hero__trust-label">Recent work with</span>
              <Marquee items={clients} speed={34} className="hero__trust-marquee" />
            </motion.div>
          )}
        </motion.div>

        <motion.div className="hero__visual" style={{ y: full ? yVisual : 0 }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={ready ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.3, ease: EASE }}
          >
            <Avatar pose="wave" />
          </motion.div>

          <motion.div className="float-chip hero__chip hero__chip--1" style={{ "--c": "#8C7DFF" }} {...pop(1.1)}>
            <span className="float-chip__dot" /> React &amp; Next.js
          </motion.div>
          <motion.div className="float-chip hero__chip hero__chip--2" style={{ "--c": "#34D399" }} {...pop(1.25)}>
            <span className="float-chip__dot" /> Shopify
          </motion.div>
          <motion.div className="float-chip hero__chip hero__chip--3" style={{ "--c": "#3CC6F5" }} {...pop(1.4)}>
            <span className="float-chip__dot" /> Node.js
          </motion.div>

          <motion.div className="hero-stat hero-stat--1" {...pop(1.5)}>
            <strong>{stats[0].value}</strong>
            <span>
              Client
              <br />
              projects
            </span>
          </motion.div>
          <motion.div className="hero-stat hero-stat--2" {...pop(1.65)}>
            <strong>{stats[1].value}</strong>
            <span>
              Shopify
              <br />
              stores
            </span>
          </motion.div>
        </motion.div>
      </div>

      <motion.div className="hero__scroll" style={{ opacity: hintOpacity }} aria-hidden="true">
        <span className="mouse">
          <span />
        </span>
        Scroll to explore
      </motion.div>
    </section>
  );
}

/* =====================================================================
   SKILL RIBBON
===================================================================== */
export function Ribbon() {
  return (
    <section className="ribbon" aria-label="Technologies">
      <Marquee items={techStack} className="ribbon__a" speed={55} />
    </section>
  );
}

/* =====================================================================
   INTRO + STATS
===================================================================== */
export function Intro() {
  return (
    <section className="section intro">
      <div className="container intro__grid">
        <div>
          <Reveal y={20}>
            <p className="eyebrow">About me</p>
          </Reveal>
          <h2 className="intro__title">
            <SplitText
              text="I partner with startups and growing brands to turn ideas into reliable, high-performing products."
              accent={["reliable,", "high-performing"]}
              inView
              stagger={0.012}
            />
          </h2>
        </div>
        <div className="intro__side">
          <Reveal delay={0.1}>
            <p className="intro__text">{profile.bio}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <Magnetic>
              <Link href="/about/" className="btn">
                More about me <Icon name="arrow-right" size={18} />
              </Link>
            </Magnetic>
          </Reveal>
        </div>
      </div>

      <div className="container">
        <Stagger className="stats" stagger={0.12}>
          {stats.map((s) => (
            <StaggerItem key={s.label} className="stat-card">
              <span className="stat-card__value">
                <Counter value={s.value} suffix={s.suffix} />
              </span>
              <span className="stat-card__label">{s.label}</span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* =====================================================================
   SERVICES
===================================================================== */
export function Services() {
  return (
    <section className="section services">
      <div className="container">
        <SectionHead
          eyebrow="What I do"
          title="Services built around your business goals"
          accent={["goals"]}
          text="From the first wireframe to production launch, I build digital products that are fast, secure and easy to grow."
        />
        <Stagger className="services__grid" stagger={0.12}>
          {services.map((s, i) => (
            <StaggerItem key={s.title} className="service-card" style={{ "--c": s.color }}>
              <span className="service-card__num">0{i + 1}</span>
              <span className="service-card__icon">
                <Icon name={s.icon} size={28} />
              </span>
              <h3 className="service-card__title">{s.title}</h3>
              <p className="service-card__text">{s.text}</p>
              <span className="service-card__arrow" aria-hidden="true">
                <Icon name="arrow-up-right" size={20} />
              </span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* =====================================================================
   FEATURED PROJECTS — cards stack on top of each other while scrolling
===================================================================== */
export function FeaturedProjects() {
  const featured = projects.filter((p) => p.featured);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section className="section featured">
      <div className="container">
        <SectionHead
          eyebrow="Selected work"
          title="Featured projects"
          accent={["projects"]}
          text="Real products for real clients — from SaaS platforms and CRMs to Shopify storefronts."
        >
          <Magnetic>
            <Link href="/projects/" className="btn">
              All projects <Icon name="arrow-right" size={18} />
            </Link>
          </Magnetic>
        </SectionHead>

        <div ref={ref} className="stack">
          {featured.map((p, i) => (
            <StackCard key={p.slug} project={p} index={i} total={featured.length} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StackCard({ project, index, total, progress }) {
  const full = useMotionMode() === "full";
  // keep the stack compact when there are many cards (fits shorter laptop screens)
  const scaleStep = Math.min(0.05, 0.25 / total);
  const offsetStep = Math.min(30, 150 / total);
  const targetScale = 1 - (total - index - 1) * scaleStep;
  const scaleValue = useTransform(progress, [index / total, 1], [1, targetScale]);
  const scale = full ? scaleValue : 1;
  const [c1, c2] = project.colors;
  const shopify = isShopify(project);
  return (
    <div className="stack__item" style={{ top: `calc(100px + ${Math.round(index * offsetStep)}px)` }}>
      <motion.article className={`stack-card ${shopify ? "is-shopify" : ""}`} style={{ scale, "--c1": c1, "--c2": c2 }}>
        <div className="stack-card__info">
          <div className="stack-card__top">
            <span className="stack-card__num">0{index + 1}</span>
            <span className="chip">{project.category}</span>
            {shopify && (
              <span className="chip chip--shopify">
                <Icon name="bag" size={12} strokeWidth={2.4} /> Shopify
              </span>
            )}
            <span className="stack-card__year">{project.year}</span>
          </div>
          <h3 className="stack-card__title">{project.title}</h3>
          <p className="stack-card__text">{project.overview}</p>
          <ul className="stack-card__results">
            {project.results.slice(0, 2).map((r) => (
              <li key={r.label}>
                <strong>
                  {r.prefix}
                  {r.value.toLocaleString("en-US")}
                  {r.suffix}
                </strong>
                <span>{r.label}</span>
              </li>
            ))}
          </ul>
          <div className="tags">
            {project.tech.slice(0, 4).map((t) => (
              <span key={t} className={tagClass(t)}>
                {t}
              </span>
            ))}
          </div>
          <Link href={`/projects/${project.slug}/`} className="btn btn--primary stack-card__btn">
            View case study <Icon name="arrow-up-right" size={18} />
          </Link>
        </div>
        <Link href={`/projects/${project.slug}/`} className="stack-card__media" data-cursor="View ↗" aria-label={`Open ${project.title}`}>
          <ProjectMockup project={project} />
          {shopify && <ShopifyBadge floating size="lg" />}
        </Link>
      </motion.article>
    </div>
  );
}

/* =====================================================================
   PROCESS
===================================================================== */
export function Process() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  return (
    <section className="section process">
      <div className="container">
        <SectionHead eyebrow="How I work" title="A clear process from idea to launch" accent={["launch"]} align="center" />
        <div ref={ref} className="process__track">
          <div className="process__line" aria-hidden="true">
            <motion.span style={{ scaleX: scrollYProgress }} />
          </div>
          <Stagger className="process__grid" stagger={0.15}>
            {workProcess.map((step) => (
              <StaggerItem key={step.step} className="process-step">
                <span className="process-step__num">{step.step}</span>
                <h3 className="process-step__title">{step.title}</h3>
                <p className="process-step__text">{step.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

/* =====================================================================
   TESTIMONIALS — swipeable, auto-playing slider
===================================================================== */
const initials = (name) =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

export function Testimonials() {
  const [[index, dir], setState] = useState([0, 1]);
  const [paused, setPaused] = useState(false);
  const n = testimonials.length;
  const paginate = (d) => setState(([i]) => [(i + d + n) % n, d]);

  useEffect(() => {
    if (paused || !n) return;
    const t = setTimeout(() => paginate(1), 6000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, paused]);

  const t = testimonials[index];
  if (!n) return null; // shows only once real client reviews are added

  return (
    <section className="section testimonials">
      <div className="container">
        <SectionHead eyebrow="Testimonials" title="What clients say" accent={["clients"]} align="center" />
        <Reveal className="testimonial-wrap" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
          <div className="testimonial-back testimonial-back--1" aria-hidden="true" />
          <div className="testimonial-back testimonial-back--2" aria-hidden="true" />
          <AnimatePresence mode="wait" custom={dir} initial={false}>
            <motion.figure
              key={index}
              className="testimonial"
              style={{ "--c": t.color }}
              custom={dir}
              variants={{
                enter: (d) => ({ x: d * 80, opacity: 0 }),
                center: { x: 0, opacity: 1 },
                exit: (d) => ({ x: d * -80, opacity: 0 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: EASE }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.5}
              onDragEnd={(e, { offset, velocity }) => {
                if (offset.x < -80 || velocity.x < -500) paginate(1);
                else if (offset.x > 80 || velocity.x > 500) paginate(-1);
              }}
              data-cursor="Drag"
            >
              <span className="testimonial__quote" aria-hidden="true">
                “
              </span>
              <div className="testimonial__stars" aria-label="5 stars">
                {[0, 1, 2, 3, 4].map((s) => (
                  <Icon key={s} name="star" size={18} />
                ))}
              </div>
              <blockquote className="testimonial__text">{t.quote}</blockquote>
              <figcaption className="testimonial__author">
                <span className="testimonial__avatar">{initials(t.name)}</span>
                <span>
                  <strong>{t.name}</strong>
                  <span>{t.title}</span>
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </Reveal>

        <div className="testimonial-controls">
          <button className="icon-btn" onClick={() => paginate(-1)} aria-label="Previous testimonial">
            <Icon name="arrow-left" size={18} />
          </button>
          <div className="testimonial-dots">
            {testimonials.map((item, i) => (
              <button
                key={item.name}
                className={`testimonial-dot ${i === index ? "is-active" : ""}`}
                onClick={() => setState([i, i > index ? 1 : -1])}
                aria-label={`Show testimonial ${i + 1}`}
              >
                {i === index && <span key={`${index}-${paused}`} className={paused ? "is-paused" : ""} />}
              </button>
            ))}
          </div>
          <button className="icon-btn" onClick={() => paginate(1)} aria-label="Next testimonial">
            <Icon name="arrow-right" size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
