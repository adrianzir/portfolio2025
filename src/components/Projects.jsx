import "../stylesheets/basics.css";
import "../stylesheets/projects.css";
import "../stylesheets/buttons.css";
import Rectangle from "./Rectangle";
import { projects } from "../data/projects";

function Projects() {
  return (
    <div className="container" id="projects">
      <h1>PROJECTS</h1>
      <p>Selected work across full-stack apps, automation, and data.</p>
      <div className="center projects-section">
        <div className="projects-carousel">
          {projects.map((project) => (
            <Rectangle
              key={project.id}
              title={project.title}
              body={project.summary}
              img={project.image}
              altImg={project.alt}
              link={project.demo || project.repo || ""}
              skills={project.stack.slice(0, 5)}
            />
          ))}
        </div>
      </div>
      <a className="btn projects-page-link" href="#/projects">
        View all project details
      </a>
    </div>
  );
}

export default Projects;
