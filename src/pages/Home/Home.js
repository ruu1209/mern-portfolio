import React from "react";
import "./home.css";
import {
  FaGithub,
  FaLinkedin,
  FaFileDownload,
} from "react-icons/fa";

const Home = () => {
  return (
    <div className="home-container">

      <div className="hero">

        <span className="welcome">
          👋 Welcome To My Portfolio
        </span>

        <h1>
          Hi, I'm <span>Runjan Bawa</span>
        </h1>

        <h2>
          Data Analyst • Power BI Developer • Full Stack Developer
        </h2>

        <p>
          Computer Science student at VIT Vellore passionate about
          Data Analytics, Business Intelligence, Power BI, SQL,
          Machine Learning and Full Stack Development.
        </p>

        <div className="hero-buttons">

          <a
            href="https://drive.google.com/file/d/14idEG_9P9Tlix3eqIFTLJYbOLqULPVmp/view?usp=drivesdk"
            target="_blank"
            rel="noreferrer"
          >
            <FaFileDownload /> Resume
          </a>

          <a
            href="https://github.com/runjan12"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub /> GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/runjan-bawa-6bb20a244/"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin /> LinkedIn
          </a>

        </div>

      </div>

      <div className="stats">

        <div className="card">
          <h3>4+</h3>
          <p>Projects</p>
        </div>

        <div className="card">
          <h3>10+</h3>
          <p>Technologies</p>
        </div>

        <div className="card">
          <h3>1+</h3>
          <p>Internships</p>
        </div>

        

      </div>

    </div>
  );
};

export default Home;