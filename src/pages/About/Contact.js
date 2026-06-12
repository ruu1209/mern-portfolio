import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <div className="contact-container">

      <div className="contact-header">
        <h1>📞 Contact Me</h1>
        <p>
          Let's connect and discuss opportunities,
          projects, or collaborations.
        </p>
      </div>

      <div className="contact-grid">

        <div className="contact-card">
          <h2>📧 Email</h2>
          <p>runjanbawa5@gmail.com</p>
        </div>

        <div className="contact-card">
          <h2>📱 Phone</h2>
          <p>+91 7725092261</p>
        </div>

        <div className="contact-card">
          <h2>💼 LinkedIn</h2>

          <a
            href="https://www.linkedin.com/in/runjan-bawa-6bb20a244/"
            target="_blank"
            rel="noreferrer"
          >
            View Profile
          </a>
        </div>

        <div className="contact-card">
          <h2>💻 GitHub</h2>

          <a
            href="https://github.com/runjan12"
            target="_blank"
            rel="noreferrer"
          >
            View GitHub
          </a>
        </div>

      </div>

      <div className="contact-footer">
        <p>
          © 2026 Runjan Bawa | Data Analyst & Full Stack Developer
        </p>
      </div>

    </div>
  );
};

export default Contact;