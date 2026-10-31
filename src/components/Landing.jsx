import "../stylesheets/basics.css";
import "../stylesheets/buttons.css";
import "../stylesheets/landing.css";

function Landing() {
    return (
      <div className="landing container" id="about">
        <h1 className="landing-h1">ADRIAN ZAMBRANO</h1>
        <h1>Software Developer</h1>
        <p className="continer">
          Higher-Level Technician in Computer Analysis and Programming,
          passionate about software development and continuous learning in the
          field. Analytical, responsible, and persistent, I adapt easily to new
          challenges and collaborative work. I am looking to join a company
          where I can apply my technical knowledge, keep growing professionally,
          and contribute to the development of innovative solutions and
          automation.
        </p>
        <button
          className="btn"
          onClick={() =>
            window.open(
              `${process.env.PUBLIC_URL}/documents/CV-Adrian-Zambrano(1).pdf`,
              "_blank",
            )
          }
        >
          View Resume
        </button>
      </div>
    );
}

export default Landing;
