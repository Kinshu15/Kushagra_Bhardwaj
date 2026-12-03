"use client";

import { useState } from "react";
import { portfolioData, Project } from "../data/portfolioData";

export default function Home() {
  const { personal, socialLinks, skillCategories, projects, experiences } = portfolioData;
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [viewMode, setViewMode] = useState<"cards" | "list">("cards");

  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="container">
      {/* Header & Minimalist Navigation */}
      <header className="header">
        <span className="nav-brand">{personal.name}</span>
        <nav className="nav-links">
          <a href="#about" className="nav-link">About</a>
          <a href="#projects" className="nav-link">Projects</a>
          <a href="#skills" className="nav-link">Skills</a>
          <a href="#experience" className="nav-link">Experience</a>
          <a href="#contact" className="nav-link">Contact</a>
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section id="about" className="hero">
          {personal.availability && (
            <div className="status-badge">
              <span className="status-dot"></span>
              <span>{personal.status}</span>
            </div>
          )}

          <h1 className="hero-title">{personal.name}</h1>
          <p className="hero-subtitle">{personal.role}</p>

          <div className="hero-bio">
            {personal.bio.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="hero-actions">
            <a href="mailto:kushagra@example.com" className="btn-primary">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2"/>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
              Get in Touch
            </a>

            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                {link.label}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
              </a>
            ))}
          </div>
        </section>

        {/* Featured Projects Section */}
        <section id="projects" className="section">
          <div className="section-header">
            <h2 className="section-title">
              Featured Projects
            </h2>
            <div className="view-toggle">
              <button
                className={`view-btn ${viewMode === "cards" ? "active" : ""}`}
                onClick={() => setViewMode("cards")}
                title="Cards view"
              >
                Cards
              </button>
              <button
                className={`view-btn ${viewMode === "list" ? "active" : ""}`}
                onClick={() => setViewMode("list")}
                title="Compact list view"
              >
                List
              </button>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="category-tabs">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`category-tab ${activeCategory === cat ? "active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
                {cat === "All" ? ` (${projects.length})` : ` (${projects.filter(p => p.category === cat).length})`}
              </button>
            ))}
          </div>

          {viewMode === "cards" ? (
            <div className="projects-grid">
              {filteredProjects.map((project: Project) => (
                <article key={project.id} className="project-card">
                  <div className="project-top">
                    <h3 className="project-title">{project.title}</h3>
                    <span className="project-meta">{project.category} • {project.year}</span>
                  </div>

                  <p className="project-description">{project.description}</p>

                  {project.metrics && (
                    <div className="project-metrics">
                      {project.metrics}
                    </div>
                  )}

                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>

                  <div className="project-links">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                          <path d="M9 18c-4.51 2-5-2-7-2" />
                        </svg>
                        Code
                      </a>
                    )}

                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                      >
                        Live Demo ↗
                      </a>
                    )}

                    {project.articleUrl && (
                      <a
                        href={project.articleUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                      >
                        Writeup ↗
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="projects-list">
              {filteredProjects.map((project: Project) => (
                <div key={project.id} className="project-list-row">
                  <span className="project-list-year">{project.year}</span>
                  <div className="project-list-content">
                    <div className="project-list-header">
                      <span className="project-list-title">{project.title}</span>
                      <span className="project-list-category">{project.category}</span>
                    </div>
                    {project.metrics && (
                      <span className="project-list-metrics">{project.metrics}</span>
                    )}
                    <div className="project-list-tags">
                      {project.tags.map((t) => (
                        <span key={t} className="tag">{t}</span>
                      ))}
                    </div>
                  </div>
                  <div className="project-list-actions">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                      >
                        Code
                      </a>
                    )}
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                      >
                        Live ↗
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Skills Matrix */}
        <section id="skills" className="section">
          <div className="section-header">
            <h2 className="section-title">Technical Expertise</h2>
          </div>

          <div className="skills-container">
            {skillCategories.map((group) => (
              <div key={group.category} className="skill-group">
                <span className="skill-category-label">{group.category}</span>
                <div className="skill-pill-list">
                  {group.skills.map((skill) => (
                    <span key={skill} className="skill-pill">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="section">
          <div className="section-header">
            <h2 className="section-title">Experience & Background</h2>
          </div>

          <div className="experience-list">
            {experiences.map((exp, index) => (
              <div key={index} className="experience-item">
                <div className="experience-header">
                  <span className="experience-role">
                    {exp.role} · <span className="experience-company">{exp.company}</span>
                  </span>
                  <span className="experience-period">{exp.period}</span>
                </div>
                <p className="experience-desc">{exp.description}</p>
                {exp.highlights && exp.highlights.length > 0 && (
                  <ul className="experience-highlights">
                    {exp.highlights.map((hl, i) => (
                      <li key={i}>{hl}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Minimal Footer */}
      <footer id="contact" className="footer">
        <div className="footer-top">
          <p className="footer-copy">
            © {new Date().getFullYear()} {personal.name} • Built with Next.js & TypeScript
          </p>

          <div className="footer-links">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
