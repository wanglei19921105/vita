import Image from "next/image";
import type { ReactNode } from "react";
import {
  education,
  experiences,
  highlights,
  profile,
  projects,
  skillGroups,
} from "../data/resume";

export function ResumeHome() {
  return (
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__visual" aria-hidden="true">
          <Image
            src="/images/ai-engineering-hero.png"
            alt=""
            fill
            priority
            sizes="(max-width: 900px) 100vw, 58vw"
          />
        </div>
        <div className="hero__inner">
          <p className="eyebrow">{profile.location} · 求职展示</p>
          <h1 id="hero-title">{profile.name}</h1>
          <p className="hero__role">{profile.role}</p>
          <p className="hero__summary">{profile.summary}</p>
          <div className="focus-list" aria-label="核心方向">
            {profile.focus.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <div className="hero__actions">
            <a className="button button--primary" href={`mailto:${profile.email}`}>
              邮件联系
            </a>
            <a
              className="button button--secondary"
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
            >
              下载完整简历
            </a>
          </div>
          <div className="hero__links" aria-label="公开联系方式">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              {profile.githubLabel}
            </a>
          </div>
        </div>
      </section>

      <section className="metric-band" aria-label="关键数字">
        <div className="metric-band__inner">
          {profile.metrics.map((metric) => (
            <div className="metric" key={metric.label}>
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </div>
          ))}
        </div>
      </section>

      <Section
        eyebrow="Strengths"
        title="把复杂业务流程落成可靠产品"
        description="核心能力横跨架构设计、AI 工具链、跨端交付和团队效能，适合承担前端负责人、前端架构或全栈工程角色。"
      >
        <div className="highlight-grid">
          {highlights.map((highlight) => (
            <article className="highlight-card" key={highlight.title}>
              <h3>{highlight.title}</h3>
              <p>{highlight.description}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Skills"
        title="技术栈与工程化能力"
        description="围绕真实业务交付整理能力，而不是只列工具名称。"
      >
        <div className="skill-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.title}>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
              <div className="tag-list">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Experience"
        title="工作经历"
        description="从前端开发到架构与全栈交付，持续负责工程体系和业务系统建设。"
      >
        <div className="timeline">
          {experiences.map((item) => (
            <article className="timeline-item" key={`${item.company}-${item.period}`}>
              <div className="timeline-item__meta">
                <span>{item.period}</span>
                <strong>{item.role}</strong>
              </div>
              <div className="timeline-item__body">
                <h3>{item.company}</h3>
                <p>{item.summary}</p>
                <ul>
                  {item.achievements.map((achievement) => (
                    <li key={achievement}>{achievement}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Projects"
        title="精选项目"
        description="选择最能体现业务价值、AI 工程化和架构能力的项目。"
      >
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.name}>
              <div className="project-card__topline">
                <span>{project.period}</span>
                <strong>{project.role}</strong>
              </div>
              <h3>{project.name}</h3>
              <p>{project.summary}</p>
              <div className="tag-list">
                {project.stack.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <p className="project-card__impact">{project.impact}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="Education" title="教育经历">
        <div className="education-list">
          {education.map((item) => (
            <article className="education-item" key={item.school}>
              <div>
                <h3>{item.school}</h3>
                <p>
                  {item.degree} · {item.major}
                </p>
              </div>
              <span>{item.period}</span>
            </article>
          ))}
        </div>
      </Section>

      <section className="contact-band" aria-labelledby="contact-title">
        <div className="contact-band__inner">
          <div>
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title">期待承担更复杂的工程与 AI 产品落地</h2>
            <p>
              适合前端架构、前端负责人、全栈工程师、AI 工程化方向岗位。页面正文不公开手机号，完整信息可在 PDF 简历中查看。
            </p>
          </div>
          <div className="contact-actions">
            <a className="button button--primary" href={`mailto:${profile.email}`}>
              发邮件
            </a>
            <a className="button button--secondary" href={profile.github} target="_blank" rel="noreferrer">
              查看开源项目
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

type SectionProps = {
  eyebrow: string;
  title: string;
  description?: string;
  children: ReactNode;
};

function Section({ eyebrow, title, description, children }: SectionProps) {
  return (
    <section className="section" aria-labelledby={`${eyebrow}-title`}>
      <div className="section__header">
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={`${eyebrow}-title`}>{title}</h2>
        {description ? <p>{description}</p> : null}
      </div>
      {children}
    </section>
  );
}
