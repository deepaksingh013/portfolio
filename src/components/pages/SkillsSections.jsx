"use client";

import Link from "next/link";
import { profile, projects, skillGroups, techStack } from "@/data/portfolio";
import { Marquee, Stagger, StaggerItem } from "@/components/motion";
import { PageHero, SectionHead, tagClass } from "@/components/shared";
import Icon from "@/components/Icon";

/* Planet-style orbit of technologies */
function Orbit() {
  const rings = [techStack.slice(0, 4), techStack.slice(4, 9), techStack.slice(9, 15)];
  return (
    <div className="orbit" aria-label="Technologies I use">
      <div className="orbit__core">
        <span>{profile.initials}</span>
      </div>
      {rings.map((items, r) => (
        <div key={r} className={`orbit__ring orbit__ring--${r + 1}`}>
          {items.map((t, i) => (
            <span key={t} className="orbit__item" style={{ "--angle": `${(360 / items.length) * i}deg` }}>
              <span className="orbit__chip">
                <span>{t}</span>
              </span>
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export function SkillsHero() {
  return (
    <PageHero
      eyebrow="Skills & toolbox"
      title="The tools I use to bring ideas to life"
      accent={["life"]}
      text="Every technology on this page comes from real client work. Each group links to the projects where I used it."
      visual={<Orbit />}
    />
  );
}

export function SkillGroups() {
  return (
    <section className="section skills">
      <div className="container">
        <SectionHead eyebrow="Expertise" title="What I build with" accent={["build"]} />
        <Stagger className="skill-groups" stagger={0.15}>
          {skillGroups.map((g) => {
            const usedIn = projects.filter((p) => p.tech.some((t) => g.skills.includes(t)));
            return (
              <StaggerItem key={g.title} className="skill-group" style={{ "--c": g.color }}>
                <div className="skill-group__head">
                  <span className="skill-group__emoji">
                    <Icon name={g.icon} size={20} />
                  </span>
                  <h3>{g.title}</h3>
                </div>
                {g.text && <p className="skill-group__text">{g.text}</p>}
                <div className="tags skill-group__tags">
                  {g.skills.map((s) => (
                    <span key={s} className={tagClass(s, "tag tag--lg")}>
                      {s}
                    </span>
                  ))}
                </div>
                {usedIn.length > 0 && (
                  <div className="skill-group__proof">
                    <span className="skill-group__proof-label">Used in</span>
                    <ul>
                      {usedIn.map((p) => (
                        <li key={p.slug}>
                          <Link href={`/projects/${p.slug}/`} className="link-underline">
                            {p.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

export function TechRibbon() {
  return (
    <section className="ribbon ribbon--single" aria-label="Technologies">
      <Marquee items={techStack} className="ribbon__a" speed={40} />
    </section>
  );
}
