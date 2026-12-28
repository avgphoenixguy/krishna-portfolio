
import type { ReactNode } from "react";
import {
  credentials,
  education,
  experience,
  profile,
  projects,
  skills,
} from "@/data/portfolio";

function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children} <span aria-hidden="true">↗</span>
    </a>
  );
}

export default function Home() {
  return (
    <main>
      {/* Navigation */}
      <header className="site-header">
        <div className="container header-inner">
          <a className="wordmark" href="#top">
            KL.
          </a>

          <nav aria-label="Main navigation">
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      {/* Introduction */}
      <section className="container intro" id="top">
        <p className="eyebrow">KRISHNA LAHOTI</p>

        <h1>
          Finance, risk
          <br />
          &amp; data analysis.
        </h1>

        <p className="intro-copy">{profile.introduction}</p>

        <div className="intro-links">
          <a className="primary-link" href="#projects">
            View projects ↓
          </a>

          <ExternalLink href={profile.linkedin}>
            LinkedIn
          </ExternalLink>

          <ExternalLink href={profile.github}>
            GitHub
          </ExternalLink>

          <a href={`mailto:${profile.email}`}>
            Email ↗
          </a>
        </div>
      </section>

      {/* Experience */}
      <section
        className="container content-section"
        id="experience"
      >
        <div className="section-heading">
          <p className="eyebrow">01 / EXPERIENCE</p>
          <h2>Experience</h2>
        </div>

        <div className="experience-list">
          {experience.map((item) => (
            <article
              className="experience-item"
              key={item.company}
            >
              <div className="experience-meta">
                <h3>{item.company}</h3>
                <p>{item.period}</p>
              </div>

              <div className="experience-detail">
                <p className="role">
                  {item.role}
                  {item.location ? ` · ${item.location}` : ""}
                </p>

                <ul>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="projects-section" id="projects">
        <div className="container content-section">
          <div className="section-heading">
            <p className="eyebrow">02 / SELECTED WORK</p>
            <h2>Projects</h2>
          </div>

          <div className="project-list">
            {projects.map((project, index) => (
              <article
                className="project-item"
                key={project.title}
              >
                <span className="project-index">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="project-body">
                  <p className="project-category">
                    {project.category}
                  </p>

                  <h3>{project.title}</h3>

                  <p className="project-description">
                    {project.description}
                  </p>

                  <p className="project-stack">
                    {project.stack}
                  </p>

                  {project.links.length > 0 && (
                    <div className="project-links">
                      {project.links.map((link) => (
                        <ExternalLink
                          key={link.href}
                          href={link.href}
                        >
                          {link.label}
                        </ExternalLink>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Education and skills */}
      <section
        className="container content-section lower-section"
        id="education"
      >
        <div className="section-heading">
          <p className="eyebrow">03 / EDUCATION</p>
          <h2>Education</h2>
        </div>

        <div className="education-row">
          <div>
            <h3>{education.institution}</h3>
            <p>{education.qualification}</p>
            <p className="cgpa">
              CGPA: {education.cgpa}
            </p>
          </div>

          <span className="muted">
            {education.period}
          </span>
        </div>

        <div className="education-extras">
          <div>
            <h3>Credentials</h3>

            <ul className="plain-list">
              {credentials.map((item) => (
                <li key={item.label}>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="credential-link"
                    >
                      {item.label} ↗
                    </a>
                  ) : (
                    <span>{item.label}</span>
                  )}
                  <span className="credential-status"> · {item.status}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3>Skills &amp; Tools</h3>

            <p className="skill-list">
              {skills.join(" · ")}
            </p>
          </div>
        </div>

        <p className="coursework">
          <strong>Relevant coursework:</strong>{" "}
          {education.coursework.join(" · ")}
        </p>
      </section>

      {/* Contact */}
      <section className="contact-section" id="contact">
        <div className="container contact-inner">
          <div>
            <p className="eyebrow">04 / CONTACT</p>
            <h2>Get in touch.</h2>
          </div>

          <div className="contact-links">
            <a href={`mailto:${profile.email}`}>
              {profile.email} ↗
            </a>

            <ExternalLink href={profile.linkedin}>
              LinkedIn
            </ExternalLink>

            <ExternalLink href={profile.github}>
              GitHub
            </ExternalLink>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container footer-inner">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>

          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
