import React from "react";
import "../stylesheets/basics.css";
import "../stylesheets/projects.css";
import { useState, useEffect, useRef } from "react";

function Rectangle(props) {
  const [mostrarPopup, setMostrarPopup] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const textRef = useRef(null);
  const skills =
    props.skills ??
    [props.skill1, props.skill2, props.skill3, props.skill4, props.skill5].filter(
      Boolean,
    );

  useEffect(() => {
    const element = textRef.current;

    if (!element) return;

    setShowButton(element.scrollHeight > element.clientHeight);
  }, [props.body]);

  function expandParagraph() {
    setExpanded(!expanded);
  }

  return (
    <div className="card">
      <div className="upper-block">
        <h3>{props.title}</h3>
        <img
          className="rectangle_img"
          src={`${process.env.PUBLIC_URL}/images${props.img}`}
          alt={props.altImg}
        />
        <div
          className={`center rectangle_div_p ${expanded ? "expanded" : ""}`}
          ref={textRef}
        >
          <p className="rectangle_body_p">{props.body}</p>
        </div>
        {showButton && (
          <button
            type="button"
            className="rectangle_btn_expand_p"
            onClick={expandParagraph}
          >
            {expanded ? "See less" : "See more"}
          </button>
        )}
      </div>
      <div className="lower-block">
        <div className="center skills">
          <div className="center skills-div">
            {skills.map((skill, index) => (
              <span className="skill_span" key={`${skill}-${index}`}>
                {skill}
              </span>
            ))}
          </div>
        </div>

        <a
          className="btn"
          href={props.link || "#"}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => {
            if (!props.link) {
              e.preventDefault();
              setMostrarPopup(true);
              setTimeout(() => {
                setMostrarPopup(false);
              }, 3000);
            }
          }}
        >
          Open
        </a>

        {mostrarPopup && (
          <p className="popup">Currently this link is not available.</p>
        )}
      </div>
    </div>
  );
}

export default Rectangle;
