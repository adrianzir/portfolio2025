import { useEffect, useRef, useState } from "react";
import "../stylesheets/buttons.css";
import "../stylesheets/basics.css";
import "../stylesheets/contact.css";
//import styles ^ -- import components v
import Button from "./Button";
//import icons
import { VscGithubInverted } from "react-icons/vsc";
import { FaArrowUp, FaEnvelope, FaPhone } from "react-icons/fa";
import { FiCheck, FiCopy } from "react-icons/fi";
import { ImLinkedin } from "react-icons/im";

const EMAIL = "adrianzamstrong@gmail.com";

function Contact() {
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef(null);

  useEffect(() => () => clearTimeout(copyTimer.current), []);

  const copyEmail = () => {
    try {
      if (navigator.clipboard)
        navigator.clipboard.writeText(EMAIL).catch(() => {});
    } catch (e) {
      /* clipboard no disponible */
    }
    setCopied(true);
    clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="container" id="contact">
      <div className="contact-inner">
        <header className="contact-header">
          <h1>CONTACT</h1>
          <p>If you would like to get in touch:</p>
        </header>

        <div className="contact-grid">
          <article className="contact-card">
            <div className="contact-card-head">
              <div className="contact-icon">
                <FaEnvelope />
              </div>
              <div className="contact-card-text">
                <span className="contact-label">Email</span>
                <span className="contact-value">{EMAIL}</span>
              </div>
            </div>
            <div className="contact-actions">
              <a
                className="contact-btn contact-btn-primary"
                href={`mailto:${EMAIL}`}
              >
                Send email
              </a>
              <button
                className="contact-btn contact-btn-ghost"
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
              >
                {copied ? <FiCheck /> : <FiCopy />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>
          </article>

          <article className="contact-card">
            <div className="contact-card-head">
              <div className="contact-icon">
                <FaPhone />
              </div>
              <div className="contact-card-text">
                <span className="contact-label">Cellphone</span>
                <span className="contact-value">(+56) 950106573</span>
              </div>
            </div>
            <div className="contact-actions">
              <a
                className="contact-btn contact-btn-primary"
                href="https://wa.me/56950106573"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>
              <a
                className="contact-btn contact-btn-ghost"
                href="tel:+56950106573"
              >
                Call
              </a>
            </div>
          </article>
        </div>

        <p className="contact-location">
          Santiago, Chile · Open to full-stack, automation, and AI roles
        </p>

        <div className="social-icons">
          <a
            className="icon social"
            href="https://www.linkedin.com/in/adrian-zambrano-robles/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <ImLinkedin />
          </a>
          <a
            className="icon social"
            href="https://github.com/adrianzir"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <VscGithubInverted />
          </a>
        </div>

        <Button
          classNameBtn="scroll-top"
          text={<FaArrowUp />}
          btnFunction={() =>
            window.scrollTo({ top: 0, behavior: "smooth" })
          }
        ></Button>
      </div>
    </div>
  );
}

export default Contact;
