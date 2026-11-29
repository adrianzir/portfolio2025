import "../stylesheets/basics.css";
import "../stylesheets/navbar.css";
import { useState } from "react";
import React from "react";
import { FaMoon, FaSun } from "react-icons/fa";

function Navbar() {

  const [theme, setTheme] = useState("dark");

  function toggleTheme() {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  }
  
    return (
      <div className="navbar">
        <ul>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#experience">Experience</a>
          </li>
          <li>
            <a href="#/projects">Projects</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
        <button
          onClick={toggleTheme}
          className="btn"
          id="theme_btn"
          type="button"
          aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
        >
          {theme === "dark" ? <FaSun /> : <FaMoon />}
        </button>
      </div>
    );
}

export default Navbar;