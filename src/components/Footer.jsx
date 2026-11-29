import React from "react";
import "../stylesheets/basics.css";
import "../stylesheets/footer.css";

function Footer() {
  return (
    <div className="container footer">
      <p>
        © {new Date().getFullYear()} Adrian Zambrano · Built with React
      </p>
    </div>
  );
}

export default Footer;
