import "../stylesheets/basics.css";
import "../stylesheets/buttons.css";
import "../stylesheets/landing.css";

function Landing() {
  return (
    <div className="landing container" id="about">
      <p className="landing-kicker">Santiago, Chile · English C1</p>
      <h1 className="landing-h1">ADRIAN ZAMBRANO</h1>
      <h2 className="landing-role">Software Developer</h2>
      <p className="landing-specialty">
        Automation &amp; Generative AI on Google Cloud Platform
      </p>
      <p className="landing-copy">
        Full Stack Developer specialized in process automation and generative
        AI on Google Cloud Platform. I come from operations and customer
        service in the insurance industry, which lets me understand the business
        before writing code: today I turn manual tasks in Excel, Apps Script,
        and AppSheet into products built with Next.js, BigQuery, and Firestore.
        I look to contribute to teams where technology solves real operational
        problems.
      </p>
      <div className="landing-actions">
        <button
          type="button"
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
        <a className="btn btn-outline" href="#/projects">
          Explore Projects
        </a>
      </div>
    </div>
  );
}

export default Landing;
