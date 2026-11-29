import React, { useState } from "react";
import "../stylesheets/basics.css";
import "../stylesheets/buttons.css";
import "../stylesheets/projectsPage.css";
import { projects } from "../data/projects";

function ProjectsPage() {
  const [expandedId, setExpandedId] = useState(null);

  return (
    <main className="container projects-page">
      <a className="back-link" href="#/">
        ← Back to home
      </a>

      <header className="projects-page-header">
        <p className="eyebrow">PORTFOLIO</p>
        <h1>PROJECTS</h1>
        <p>
          Full-stack applications, automation experiments, and data-driven
          interfaces. Open a project to see the problem, the solution, and the
          stack behind it.
        </p>
      </header>

      <div className="projects-grid">
        {projects.map((project) => {
          const isExpanded = expandedId === project.id;
          const primaryLink = project.demo || project.repo;

          return (
            <article
              className={`project-card ${isExpanded ? "is-expanded" : ""}`}
              key={project.id}
            >
              <img
                className="project-card-image"
                src={`${process.env.PUBLIC_URL}/images${project.image}`}
                alt={project.alt}
              />
              <div className="project-card-body">
                <span className="project-category">{project.category}</span>
                <h2>{project.title}</h2>
                <p>{project.summary}</p>

                <div className="tag-list">
                  {project.stack.map((item) => (
                    <span className="tag" key={item}>
                      {item}
                    </span>
                  ))}
                </div>

                <div className="project-card-actions">
                  <button
                    type="button"
                    className="btn"
                    onClick={() =>
                      setExpandedId(isExpanded ? null : project.id)
                    }
                    aria-expanded={isExpanded}
                    aria-controls={`details-${project.id}`}
                  >
                    {isExpanded ? "Hide details" : "View details"}
                  </button>

                  {primaryLink ? (
                    <a
                      className="btn btn-outline"
                      href={primaryLink}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Open project
                    </a>
                  ) : (
                    <span className="project-link-disabled">
                      Demo not available
                    </span>
                  )}
                </div>

                {isExpanded && (
                  <div className="project-details" id={`details-${project.id}`}>
                    <div className="project-detail-block">
                      <h3>Problem</h3>
                      <p>{project.problem}</p>
                    </div>

                    <div className="project-detail-block">
                      <h3>Solution</h3>
                      <p>{project.solution}</p>
                    </div>

                    <div className="project-detail-block">
                      <h3>Highlights</h3>
                      <ul>
                        {project.highlights.map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="project-detail-block">
                      <h3>Stack</h3>
                      <div className="tag-list">
                        {project.stack.map((item) => (
                          <span className="tag" key={item}>
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    {(project.repo || project.demo) && (
                      <div className="project-detail-links">
                        {project.repo && (
                          <a
                            href={project.repo}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Repository →
                          </a>
                        )}
                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Live demo →
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <section className="projects-page-cta">
        <h2>Want to see more?</h2>
        <p>
          I'm open to full-stack, automation, and AI engineering roles where
          technology solves real operational problems.
        </p>
        <a className="btn" href="#contact">
          Get in touch
        </a>
      </section>
    </main>
  );
}

export default ProjectsPage;
