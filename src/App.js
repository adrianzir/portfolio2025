import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import ProjectsPage from "./components/ProjectsPage";
import Contact from "./components/Contact";
import Landing from "./components/Landing";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import { useHashRoute } from "./hooks/useHashRoute";

function App() {
  const hash = useHashRoute();
  const isProjectsPage = hash === "#/projects";

  useEffect(() => {
    document.title = isProjectsPage
      ? "Projects | Adrian Zambrano"
      : "Adrian Zambrano | Full Stack Developer";
  }, [isProjectsPage]);

  useEffect(() => {
    if (isProjectsPage || hash === "#/" || hash === "") {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    const id = hash.replace(/^#/, "");
    const element = document.getElementById(id);

    if (!element) return;

    requestAnimationFrame(() => {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, [hash, isProjectsPage]);

  return (
    <div className="App">
      <Navbar />
      {isProjectsPage ? (
        <ProjectsPage />
      ) : (
        <>
          <Landing />
          <Experience />
          <Projects />
          <Contact />
        </>
      )}
      <Footer />
    </div>
  );
}

export default App;
