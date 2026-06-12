import React from "react";
import "./Menus.css";
import profile from "../../assets/profile.jpeg";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

import { Link } from "react-router-dom";

const Menus = ({ toggle }) => {
  return (
    <>
      {toggle && (
        <div className="navbar-profile-pic">
          <img src={profile} alt="profile" />
        </div>
      )}

      <div className="navbar-profile-info">
        <h2>Runjan Bawa</h2>

        <p>
          Data Analyst <br />
          Power BI Developer <br />
          Full Stack Developer
        </p>

        <div className="social-icons">

          <a
            href="https://github.com/runjan12"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/runjan-bawa-6bb20a244/"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin />
          </a>

          <a href="mailto:runjanbawa5@gmail.com">
            <FaEnvelope />
          </a>

        </div>
      </div>

      <div className="menu-items">

        <Link to="/">
          <p>🏠 Home</p>
        </Link>

        <Link to="/about">
          <p>👨 About</p>
        </Link>

        <Link to="/education">
          <p>🎓 Education</p>
        </Link>

        <Link to="/skills">
          <p>📊 Skills</p>
        </Link>

        <Link to="/projects">
          <p>🚀 Projects</p>
        </Link>

        <a
          href="https://drive.google.com/file/d/14idEG_9P9Tlix3eqIFTLJYbOLqULPVmp/view?usp=drivesdk"
          target="_blank"
          rel="noreferrer"
        >
          <p>📄 Resume</p>
        </a>

        <Link to="/contact">
          <p>📞 Contact</p>
        </Link>

      </div>
    </>
  );
};

export default Menus;