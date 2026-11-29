import React from "react";
import "../stylesheets/basics.css";
import "../stylesheets/experience.css";
import { experience } from "../data/experience";

function Experience() {
  return (
    <section className="container experience-section" id="experience">
      <h1>EXPERIENCE</h1>
      <p>From insurance operations to full-stack engineering.</p>
      <div className="timeline">
        {experience.map((job) => (
          <article
            className="timeline-item"
            key={`${job.company}-${job.period}`}
          >
            <span className="timeline-dot" aria-hidden="true" />
            <div className="timeline-content">
              <div className="timeline-header">
                <h2>{job.role}</h2>
                <span className="timeline-period">{job.period}</span>
              </div>
              <h3>{job.company}</h3>
              <p className="timeline-summary">{job.summary}</p>
              <ul className="timeline-bullets">
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <div className="tag-list">
                {job.stack.map((item) => (
                  <span className="tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Experience;
